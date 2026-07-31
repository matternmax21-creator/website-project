// Minimal local dev server for the chat API, no extra dependencies.
// Run alongside `npm run dev` (Vite proxies /api to this port) to test the
// chat widget end-to-end in the browser before deploying.

import { createServer } from 'node:http';
import { handleChatRequest } from './chatAssistant.js';

const PORT = process.env.PORT || 8787;

function corsHeaders() {
  return {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type'
  };
}

createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, corsHeaders());
    res.end();
    return;
  }

  if (req.url !== '/api/chat' || req.method !== 'POST') {
    res.writeHead(404, corsHeaders());
    res.end(JSON.stringify({ error: 'not_found' }));
    return;
  }

  let body = '';
  for await (const chunk of req) body += chunk;

  let payload;
  try {
    payload = JSON.parse(body || '{}');
  } catch {
    res.writeHead(400, { ...corsHeaders(), 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'invalid_json' }));
    return;
  }

  const result = await handleChatRequest(payload, { ip: req.socket?.remoteAddress });
  res.writeHead(result.status, { ...corsHeaders(), 'content-type': 'application/json' });
  res.end(JSON.stringify(result.body));
}).listen(PORT, () => {
  console.log(`Chat dev API listening on http://localhost:${PORT}`);
});
