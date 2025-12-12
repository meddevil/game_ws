// ws.js
import { WebSocketServer } from 'ws';
import { TEAMS, msgParse, sendTEAMS, broadcast } from './ws_rooms_func.js';
let ROOM_STATUS = 'load';

function createRoomWs() {
  const wss = new WebSocketServer({ noServer: true });

  wss.on('connection', (ws) => {
    console.log('WS: new connection');

    ws.on('message', (raw) => {
      let msg = msgParse(ws, raw);
      let TYPE = msg.type;
      if (TYPE === 'ERROR') return
      /// status
      else if (TYPE === 'status') {
        if (msg.act === 'get') {
          ws.send(JSON.stringify({
            type: 'status',
            act: 'get',
            data: ROOM_STATUS
          }));
        }
        else if (msg.act === 'set') {
          ROOM_STATUS = msg.data;
          broadcast(wss, ROOM_STATUS); // рассылаем всем
        }
      }
      //////////

      ///
      else if (TYPE === 'users') {
        console.log('TYPE users');
        if (msg.act === 'add') {
          TEAMS[msg.team][msg.uuid] = {
            name: msg.name,
            perm: msg.perm
          };
        }
        sendTEAMS(wss);
        broadcast
      }
      //////////
    });

    ws.on('close', () => {
      console.log('WS disconnected');
    });
  });

  return wss;
}

export const roomWss = createRoomWs();