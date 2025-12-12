import { WebSocketServer } from 'ws';
import { randomUUID } from 'node:crypto';

function createUserWs() {
  const userWss = new WebSocketServer({ noServer: true });
  const users = new Map(); // userId -> ws

  userWss.on('connection', (ws) => {
    console.log('User WS: new connection');

    ws.on('message', (raw) => {
      let data;
      try {
        data = JSON.parse(raw.toString());
        console.log('User WS received:', data);

        if (data.user === 'new') {
          ws.send(JSON.stringify({ status: 'uuid', data: randomUUID() }));
          console.log('Sent new UUID to user');
        }
      } catch {
        ws.send(JSON.stringify({ type: 'error' }));
        return;
      }

      const { type, payload } = data;

      if (type === 'register') {
        const { userId } = payload;
        if (!userId) return;
        users.set(userId, ws);
        ws.userId = userId;
        ws.send(JSON.stringify({ type: 'registered', userId }));
      }

      if (type === 'user') {
        const { toUserId, message } = payload;
        const target = users.get(toUserId);
        if (target && target.readyState === target.OPEN) {
          target.send(JSON.stringify({
            type: 'user',
            fromUserId: ws.userId,
            message
          }));
        } else {
          ws.send(JSON.stringify({
            type: 'error',
            message: 'User offline or not found'
          }));
        }
      }
    });

    ws.on('close', () => {
      if (ws.userId && users.get(ws.userId) === ws) {
        users.delete(ws.userId);
      }
      console.log('User WS disconnected');
    });
  });

  return userWss;
}


export const userWss = createUserWs();