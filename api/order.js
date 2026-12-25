// Vercel serverless funksiyasi: buyurtmani Telegram’ga yuboradi.
// Sozlamalarda TELEGRAM_BOT_TOKEN va TELEGRAM_CHAT_ID qo‘shing.
export default async function handler(req, res) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = process.env;
  const text = req.body?.text;
  if (req.method !== 'POST' || typeof text !== 'string' || !text || text.length > 3500) return res.status(400).json({ ok: false });
  if (!token || !chat) return res.status(500).json({ ok: false });
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text }),
  });
  res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
