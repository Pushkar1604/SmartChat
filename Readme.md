Realtime Chat (local)
- Optional Node server: run server/server.js (requires npm install).
- Frontend: serve frontend/ files (http-server or python server).
- Frontend connects to ws://localhost:8080 by default.

Install & Run (recommended local setup)

Run the server (optional but recommended):
cd chat-app/server
npm install
node server.js
# server listens on ws://localhost:8080

Serve the frontend:

cd chat-app/frontend
# serve static files:
npx http-server . -c-1    # or: python -m http.server 8000
# open http://localhost:8080 (if you also hosted frontend on same port) or the port http-server shows


In frontend/index.html the window.CHAT_WS_URL default points to ws://localhost:8080. Open two browser tabs and send messages — they’ll be broadcast to all clients.