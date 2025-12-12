export const ROUNDS = {
  status: 'menu',
  data: [
    { status: false, header: 'Раунд 1', img: 'img-1-min.jpg', time: 30, red: 2, yellow: 0, green: 0 },
    { status: false, header: 'Раунд 2', img: 'img-2-min.jpg', time: 30, red: 0, yellow: 4, green: 0 },
    { status: false, header: 'Раунд 3', img: 'img-3-min.png', time: 30, red: 0, yellow: 0, green: 1 },
    { status: false, header: 'Раунд 4', img: 'img-4-min.png', time: 30, red: 0, yellow: 0, green: 0 },
    { status: false, header: 'Раунд 5', img: 'img-5-min.jpg', time: 30, red: 0, yellow: 0, green: 5 },
    { status: false, header: 'Раунд 6', img: 'img-6-min.jpg', time: 30, red: 0, yellow: 0, green: 0 }
  ]
};


export const msgParse = (ws, raw) => {
  try {
    return JSON.parse(raw.toString());
  } catch {
    ws.send(JSON.stringify({ type: 'error', message: 'Invalid JSON' }));
    return { type: 'ERROR' }
  }
}

export const SEND = (ws, type, act, data) => {
  ws.send(JSON.stringify({ type: type, act: act, data: data }));
}

export const broadcastStatus = (wss, message) => {
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(JSON.stringify({ type: 'status', data: message }));
    }
  }
}

export const broadcastRound = (wss, message) => {
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(JSON.stringify({ type: 'round', data: message }));
    }
  }
}