// server.js
import express from 'express';
import { createServer } from 'http';
import { handler } from '../build/handler.js';
import { userWss } from './ws_user.js';
import { roomWss } from './ws_room.js';
import url from 'url';

const app = express();
const server = createServer(app);

// REST API
/*
app.get('/api/data', (req, res) => {
  res.json({ message: 'API response' });
});
*/
app.use(handler); // SvelteKit (HTTP маршруты)

// Роутинг upgrade по path
server.on('upgrade', (request, socket, head) => {
  const { pathname } = url.parse(request.url);

  if (pathname === '/user') {
    userWss.handleUpgrade(request, socket, head, (ws) => {
      userWss.emit('connection', ws, request);
    });
  } else if (pathname === '/room') {
    roomWss.handleUpgrade(request, socket, head, (ws) => {
      roomWss.emit('connection', ws, request);
    });
  } else {
    socket.destroy();
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server (HTTP + WS) running on port ${PORT}`);
});
