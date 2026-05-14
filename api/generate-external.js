import { setCors } from './_helpers.js';

export default async function handler(req, res) {
  setCors(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { session, country = 'ID' } = req.body || {};
  if (!session) return res.status(400).json({ error: 'session required' });

  try {
    const { default: nodeFetch } = await import('node-fetch');
    const deviceId = `dev_${Date.now()}_${Math.random().toString(16).slice(2)}`;
    const r = await nodeFetch('https://gpt-plus-gen.vercel.app/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session, country, device_id: deviceId }),
    });
    const data = await r.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
