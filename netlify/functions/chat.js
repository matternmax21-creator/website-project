// Netlify Functions adapter — thin wrapper around the shared handler.
// Requires netlify.toml's /api/* redirect (already set up) so the frontend
// can call /api/chat regardless of which platform this site is deployed to.

import { handleChatRequest } from '../../server/chatAssistant.js';

function corsHeaders() {
  return {
    'access-control-allow-origin': '*',
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type'
  };
}

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders(), body: '' };
  }
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers: corsHeaders(), body: JSON.stringify({ error: 'method_not_allowed' }) };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch {
    return { statusCode: 400, headers: corsHeaders(), body: JSON.stringify({ error: 'invalid_json' }) };
  }

  const ip = event.headers?.['x-nf-client-connection-ip'] || event.headers?.['client-ip'];
  const result = await handleChatRequest(payload, { ip });

  return {
    statusCode: result.status,
    headers: { ...corsHeaders(), 'content-type': 'application/json' },
    body: JSON.stringify(result.body)
  };
};
