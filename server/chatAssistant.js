// Core chat-intake logic, shared by both the Netlify and Vercel function
// adapters (and the local dev server). Keeps the Anthropic call, system
// prompt, and lead-capture tool definition in one place so there's a single
// spot to update when tuning the assistant.

import { CHAT_CONFIG } from '../src/lib/chatConfig.js';

const ANTHROPIC_URL = 'https://api.anthropic.com/v1/messages';
const MODEL = process.env.CHAT_MODEL || 'claude-haiku-4-5-20251001';
const MAX_TOKENS = 300;
const MAX_HISTORY = 20;
const MAX_MESSAGE_LENGTH = 2000;

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;
const rateLimitHits = new Map();

function isRateLimited(ip) {
  if (!ip) return false;
  const now = Date.now();
  const hits = (rateLimitHits.get(ip) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  hits.push(now);
  rateLimitHits.set(ip, hits);
  return hits.length > RATE_LIMIT_MAX_REQUESTS;
}

function buildSystemPrompt() {
  const { businessName, phone, hours, tone, services, faqs } = CHAT_CONFIG;
  const serviceLines = services.map((s) => `- ${s.name}: ${s.price}${s.desc ? ` — ${s.desc}` : ''}`).join('\n');
  const faqLines = faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n\n');

  return `You are the intake chat assistant for ${businessName}, a local business.
${tone}

SERVICES & PRICING:
${serviceLines}

HOURS: ${hours}

FREQUENTLY ASKED QUESTIONS:
${faqLines}

RULES:
- Only answer using the information above. If asked something you don't know, say you're not sure and offer to have a team member follow up, or suggest calling ${phone}.
- Keep replies under ~60 words unless listing services.
- Never invent prices, availability, or policies not listed above.
- Your goal is to help the visitor and, when it comes up naturally, learn their name, their best contact info (phone or email), and what they need. Once you have all three, call the capture_lead tool exactly once. Don't interrogate them for it — work it into the conversation.
- After calling capture_lead, thank them warmly and let them know the business will follow up soon.`;
}

const TOOLS = [
  {
    name: 'capture_lead',
    description: 'Record a qualified lead once you know their name, preferred contact info, and what they need.',
    input_schema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Visitor name' },
        contact: { type: 'string', description: 'Phone number or email the visitor gave' },
        need: { type: 'string', description: 'What the visitor is looking for' },
        notes: { type: 'string', description: 'Any other useful context from the conversation' }
      },
      required: ['name', 'contact', 'need']
    }
  }
];

async function callClaude(apiKey, messages) {
  const res = await fetch(ANTHROPIC_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      system: buildSystemPrompt(),
      tools: TOOLS,
      messages
    })
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Anthropic API error ${res.status}: ${text}`);
  }
  return res.json();
}

async function sendLeadWebhook(lead) {
  const url = process.env.CHAT_LEAD_WEBHOOK_URL;
  if (!url) return;
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...lead, business: CHAT_CONFIG.businessName, capturedAt: new Date().toISOString() })
    });
  } catch (err) {
    console.error('chat lead webhook failed', err);
  }
}

/**
 * @param {{messages: Array<{role: 'user'|'assistant', content: string}>}} payload
 * @param {{ip?: string}} [meta]
 * @returns {Promise<{status: number, body: {reply: string, leadCaptured?: boolean, lead?: object}}>}
 */
export async function handleChatRequest(payload, meta = {}) {
  if (isRateLimited(meta.ip)) {
    return { status: 429, body: { reply: "You're sending messages a little fast — please wait a minute and try again." } };
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return {
      status: 500,
      body: { reply: 'The chat assistant is not configured yet (missing ANTHROPIC_API_KEY). Please contact us directly for now.' }
    };
  }

  const incoming = Array.isArray(payload?.messages) ? payload.messages : [];
  const messages = incoming
    .filter((m) => m && typeof m.content === 'string' && (m.role === 'user' || m.role === 'assistant'))
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }));

  if (messages.length === 0) {
    return { status: 400, body: { reply: 'No message received.' } };
  }

  try {
    const first = await callClaude(apiKey, messages);
    const toolUse = first.content?.find((block) => block.type === 'tool_use' && block.name === 'capture_lead');

    if (!toolUse) {
      const text = first.content?.find((b) => b.type === 'text')?.text
        || "Sorry, I didn't catch that — could you rephrase?";
      return { status: 200, body: { reply: text, leadCaptured: false } };
    }

    await sendLeadWebhook(toolUse.input);

    const followUp = await callClaude(apiKey, [
      ...messages,
      { role: 'assistant', content: first.content },
      {
        role: 'user',
        content: [{ type: 'tool_result', tool_use_id: toolUse.id, content: 'Lead saved successfully.' }]
      }
    ]);

    const closingText = followUp.content?.find((b) => b.type === 'text')?.text
      || "Thanks! We've got your info and someone will reach out soon.";

    return { status: 200, body: { reply: closingText, leadCaptured: true, lead: toolUse.input } };
  } catch (err) {
    console.error('chat handler error', err);
    return {
      status: 502,
      body: { reply: 'Sorry, something went wrong on our end. Please try again or call us directly.' }
    };
  }
}
