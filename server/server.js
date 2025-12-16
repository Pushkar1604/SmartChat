import express from 'express';
import { WebSocketServer } from 'ws';
const app = express();
const PORT = process.env.PORT || 8080;

const server = app.listen(PORT, ()=>console.log(`HTTP+WS server on http://localhost:${PORT}`));
// optional: serve static frontend from server/public if you want; not required.

const wss = new WebSocketServer({ server });

wss.on('connection', function connection(ws, req) {
  console.log('client connected');
  ws.send('Welcome to local chat server!');
  ws.on('message', function message(msg) {
    // broadcast to all clients
    for (const client of wss.clients) {
      if (client.readyState === 1) client.send(String(msg));
    }
  });
  ws.on('close', ()=>console.log('client disconnected'));
});
