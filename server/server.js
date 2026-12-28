// Node 18+. Keeps the API key off the phone. Run: ANTHROPIC_API_KEY=... node server.js
const http = require('http');
const tasks = {
  diagnose: 'Diagnose the smartphone problem. Give likely causes and numbered steps for this OS. Say when unsure; never invent device readings.',
  ocr: 'Return only the text found in the image.',
  translate: 'Translate the text in the message or image into the target language.',
};
const hits = new Map();
setInterval(() => hits.clear(), 3600000);

http.createServer((req, res) => {
  const reply = (code, data) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(JSON.stringify(data)); };
  if (req.method !== 'POST') return reply(405, { error: 'POST only' });
  const ip = req.socket.remoteAddress;
  hits.set(ip, (hits.get(ip) || 0) + 1);
  if (hits.get(ip) > 30) return reply(429, { error: 'Too many requests' });
  let body = '';
  req.on('data', (d) => { body += d; if (body.length > 6e6) req.destroy(); });
  req.on('end', async () => {
    try {
      const { task, text = '', lang, image, device } = JSON.parse(body);
      if (!tasks[task]) return reply(400, { error: 'Bad task' });
      const content = [{ type: 'text', text: `Device: ${device}\nLanguage: ${lang}\n${text}` }];
      if (image) content.unshift({ type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: image } });
      const r = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
        body: JSON.stringify({ model: 'claude-sonnet-5-6', max_tokens: 4000, system: `${tasks[task]} Reply in language code "${lang}".`, messages: [{ role: 'user', content }] }),
      });
      if (!r.ok) return reply(502, { error: 'AI service error ' + r.status });
      const j = await r.json();
      reply(200, { answer: j.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n') });
    } catch { reply(400, { error: 'Invalid request' }); }
  });
}).listen(process.env.PORT || 3000);
