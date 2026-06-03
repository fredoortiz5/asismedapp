export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    });
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'API key not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!body.messages || !Array.isArray(body.messages)) {
    return new Response(JSON.stringify({ error: 'Invalid request format' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  if (body.messages.length > 40) {
    return new Response(JSON.stringify({ error: 'Too many messages' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  // Groq usa formato OpenAI — el primer mensaje es el system prompt
  // Extraemos el system prompt del primer mensaje si es role:user con instrucciones largas
  const messages = body.messages;

  const groqBody = {
    model: 'llama-3.3-70b-versatile',
    max_tokens: 1000,
    temperature: 0.85,
    messages: messages,
  };

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify(groqBody),
  });

  const data = await response.json();

  // Groq devuelve formato OpenAI — convertimos al formato Anthropic que espera el frontend
  let converted;
  if (data.choices && data.choices[0]) {
    converted = {
      content: [{ type: 'text', text: data.choices[0].message.content }],
    };
  } else {
    converted = { content: [{ type: 'text', text: 'Error al obtener respuesta.' }] };
  }

  return new Response(JSON.stringify(converted), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
  });
}
