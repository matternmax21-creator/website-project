import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
const model = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

// Returns { title, description, tags } as parsed JSON.
export async function generateListingCopy({ productType, colorPalette, style, occasion, coupleNames, weddingDate }) {
  const prompt = `You write Etsy listing copy for a small print-on-demand shop.

Product details:
- Product type: ${productType}
- Occasion: ${occasion}
- Style: ${style}
- Color palette: background ${colorPalette.background}, text ${colorPalette.text}, accent ${colorPalette.accent}
- Personalization on the design: couple names "${coupleNames}", wedding date "${weddingDate}"

Write Etsy-ready listing copy and return ONLY a JSON object (no markdown fences, no commentary) with this exact shape:
{
  "title": "string, under 140 characters, keyword-front-loaded, using ' | ' to separate keyword phrases the way strong Etsy titles do",
  "description": "string, 2-4 short paragraphs: what it is, customization details, materials/use, and a friendly call to action",
  "tags": ["array of up to 13 strings, each 20 characters or fewer, matching real Etsy shopper search terms, no duplicate words across tags"]
}`;

  const response = await client.messages.create({
    model,
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const text = response.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("");

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : text);

  if (parsed.title && parsed.title.length > 140) {
    parsed.title = parsed.title.slice(0, 140);
  }

  return parsed;
}
