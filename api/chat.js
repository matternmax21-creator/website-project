// Vercel serverless function adapter — thin wrapper around the shared
// handler. Vercel auto-parses JSON bodies into req.body and serves this
// file at /api/chat with no extra config needed.

import { handleChatRequest } from '../server/chatAssistant.js';

export default async function handler(req, res) {
  res.setHeader('access-control-allow-origin', '*');
  res.setHeader('access-control-allow-methods', 'POST, OPTIONS');
  res.setHeader('access-control-allow-headers', 'content-type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'method_not_allowed' });
    return;
  }

  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket?.remoteAddress;
  const result = await handleChatRequest(req.body, { ip });
  res.status(result.status).json(result.body);
}
