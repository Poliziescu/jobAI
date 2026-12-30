const express = require('express');
const path = require('path');
const app = express();
app.disable('x-powered-by');
const allowed = new Set([
  'www.themuse.com', 'himalayas.app', 'www.arbeitnow.com',
  'remotive.com', 'api.ashbyhq.com', 'api.smartrecruiters.com',
  'boards-api.greenhouse.io', 'api.lever.co', 'api.eu.lever.co'
]);
app.get('/api/jobs-proxy', async (req, res) => {
  let target;
  try {
    target = new URL(String(req.query.url || ''));
    if (target.protocol !== 'https:' || target.port || target.username ||
        target.password || !allowed.has(target.hostname)) {
      return res.status(400).json({error: 'Sorgente non consentita'});
    }
  } catch {
    return res.status(400).json({error: 'URL non valido'});
  }
  try {
    const upstream = await fetch(target.href, {
      headers: {Accept: 'application/json'},
      redirect: 'error',
      signal: AbortSignal.timeout(12000)
    });
    const body = await upstream.text();
    res.status(upstream.status).type(upstream.headers.get('content-type') || 'application/json').send(body);
  } catch (err) {
    console.error('Errore sorgente:', target.hostname, err.message);
    res.status(502).json({error: 'Sorgente non raggiungibile'});
  }
});
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.listen(process.env.PORT || 3000, '0.0.0.0');
