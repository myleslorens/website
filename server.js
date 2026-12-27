// Minimal Node server + secure ElevenLabs proxy for MYLES LORENS.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT || 3000);
const VOICE_ID = 'pNInz6obpgDQGcFmaJgB'; // ElevenLabs Adam
const MIME = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.txt':'text/plain; charset=utf-8'};

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/tts') {
    if (!process.env.ELEVENLABS_API_KEY) {
      res.writeHead(503, {'Content-Type':'application/json'});
      return res.end(JSON.stringify({error:'Set ELEVENLABS_API_KEY on the server.'}));
    }
    try {
      let body = '';
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 20000) throw new Error('Request too large');
      }
      const {text} = JSON.parse(body || '{}');
      if (typeof text !== 'string' || !text.trim() || text.length > 5000) {
        res.writeHead(400, {'Content-Type':'application/json'});
        return res.end(JSON.stringify({error:'Text must be between 1 and 5000 characters.'}));
      }
      const upstream = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method:'POST',
        headers:{'xi-api-key':process.env.ELEVENLABS_API_KEY,'Content-Type':'application/json','Accept':'audio/mpeg'},
        body:JSON.stringify({
          text,
          model_id:'eleven_multilingual_v2',
          voice_settings:{stability:0.5,similarity_boost:0.8,style:0.15,use_speaker_boost:true}
        })
      });
      if (!upstream.ok) {
        const detail = await upstream.text();
        res.writeHead(upstream.status, {'Content-Type':'application/json'});
        return res.end(JSON.stringify({error:'ElevenLabs request failed',detail:detail.slice(0,800)}));
      }
      res.writeHead(200, {'Content-Type':'audio/mpeg','Cache-Control':'no-store'});
      return res.end(Buffer.from(await upstream.arrayBuffer()));
    } catch (error) {
      res.writeHead(400, {'Content-Type':'application/json'});
      return res.end(JSON.stringify({error:error.message || 'TTS request failed'}));
    }
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405); return res.end('Method not allowed');
  }
  let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (pathname === '/') pathname = '/index.html';
  const target = path.resolve(ROOT, '.' + pathname);
  if (!target.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(target, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, {'Content-Type':MIME[path.extname(target)] || 'application/octet-stream'});
    if (req.method === 'HEAD') return res.end();
    res.end(data);
  });
});
server.listen(PORT, () => console.log(`MYLES LORENS running at http://localhost:${PORT}`));
