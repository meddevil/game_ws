// ws.js
import { WebSocketServer } from 'ws';
import { ROUNDS, msgParse, SEND, broadcastStatus, broadcastRound } from './ws_rooms_func.js';
let ROOM_STATUS = 'load';

function createRoomWs() {
  const wss = new WebSocketServer({ noServer: true });

  wss.on('connection', (ws) => {
    console.log('WS: new Client connected');

    ws.on('message', (raw) => {
      let msg = msgParse(ws, raw);
      const TYPE = msg.type;
      if (TYPE === 'ERROR') return

      else if (TYPE === 'status') {
        if (msg.act === 'get') {
          SEND(ws, 'status', 'get_res', ROOM_STATUS );
        }

        else if (msg.act === 'set') {
          console.log('New Room Status:', msg.data);
          ROOM_STATUS = msg.data;
          broadcastStatus(wss, ROOM_STATUS); // рассылаем всем
        }

        if (ROOM_STATUS === 'round') {
          broadcastRound(wss, ROUNDS);
        }
      }
    });

    ws.on('close', () => {
      console.log('WS disconnected');
    });
  });

  return wss;
}

export const roomWss = createRoomWs();