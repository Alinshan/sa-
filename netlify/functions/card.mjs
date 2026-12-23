import { getStore } from '@netlify/blobs';

const STORE_NAME = 'health-cards';
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateCode(length = 10) {
  let code = '';
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  for (let i = 0; i < length; i++) {
    code += CODE_CHARS[bytes[i] % CODE_CHARS.length];
  }
  return code;
}

function isValidCode(code) {
  return typeof code === 'string' && /^[A-Za-z0-9]{6,16}$/.test(code);
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store'
    }
  });
}

export default async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      }
    });
  }

  const url = new URL(req.url);
  const store = getStore(STORE_NAME);

  if (req.method === 'GET') {
    const code = (url.searchParams.get('code') || '').trim().toUpperCase();
    if (!isValidCode(code)) {
      return jsonResponse({ error: 'Invalid code' }, 400);
    }

    const record = await store.get(code, { type: 'json' });
    if (!record) {
      return jsonResponse({ error: 'Card not found' }, 404);
    }

    return jsonResponse(record, 200);
  }

  if (req.method === 'POST') {
    let body;
    try {
      body = await req.json();
    } catch {
      return jsonResponse({ error: 'Invalid JSON body' }, 400);
    }

    const requestedCode = typeof body.code === 'string' ? body.code.trim().toUpperCase() : '';
    const code = isValidCode(requestedCode) ? requestedCode : generateCode(10);

    const record = {
      code,
      id: String(body.id || ''),
      c: String(body.c || ''),
      i: String(body.i || ''),
      e: String(body.e || ''),
      n: String(body.n || ''),
      d: String(body.d || ''),
      g: String(body.g || ''),
      t: String(body.t || ''),
      p: String(body.p || ''),
      l: 'ar',
      ph: String(body.ph || ''),
      updatedAt: new Date().toISOString()
    };

    await store.setJSON(code, record);

    return jsonResponse({ code, ok: true }, 200);
  }

  return jsonResponse({ error: 'Method not allowed' }, 405);
};

export const config = {
  path: '/api/card'
};
