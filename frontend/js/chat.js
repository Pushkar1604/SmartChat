const wsUrl = window.CHAT_WS_URL || 'wss://echo.websocket.org';
const statusEl = document.getElementById('status');
const messagesEl = document.getElementById('messages');
const form = document.getElementById('form');
const input = document.getElementById('msg');

let ws;
function addMessage(text, who='remote'){
  const el = document.createElement('div');
  el.className = 'msg ' + (who==='me' ? 'me' : 'remote');
  el.textContent = text;
  messagesEl.appendChild(el);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function connect(){
  ws = new WebSocket(wsUrl);
  statusEl.textContent = 'connecting...';
  ws.addEventListener('open', ()=>{ statusEl.textContent = 'connected'; addMessage('Connected to server', 'remote'); });
  ws.addEventListener('message', (e)=>{ addMessage(e.data, 'remote'); });
  ws.addEventListener('close', ()=>{ statusEl.textContent = 'disconnected'; setTimeout(connect, 2000); });
  ws.addEventListener('error', (err)=>{ console.error('ws error', err); statusEl.textContent = 'error'; });
}

// optimistic UI send
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const v = input.value.trim();
  if (!v) return;
  addMessage(v, 'me');          // optimistic local append
  if (ws && ws.readyState === WebSocket.OPEN) ws.send(v);
  input.value = '';
});

connect();
