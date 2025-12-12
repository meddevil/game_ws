export const TEAMS = {
  red: { '7024b32e-d34a-4e8a-8184-256f39ab3f03': {name: 'Максим', perm: 'user'} },
  yellow: { '65411e99-2cfb-41e0-b43f-894a111bbbe8': {name: 'Игорь', perm: 'user'} },
  green: { '7115a3b1-f58e-476a-a292-096e053240da': {name: 'Павел', perm: 'cap'} }
}

export const msgParse = (ws, raw) => {
  try {
    return JSON.parse(raw.toString());
  } catch {
    ws.send(JSON.stringify({ type: 'error', message: 'Invalid JSON' }));
    return { type: 'ERROR' }
  }
}

export const sendTEAMS = (wss) => {
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(JSON.stringify({ 'res': '', type: 'users', act: 'get', data: TEAMS
      }));
    }
  }
}

export const broadcast = (wss, message) => {
  for (const client of wss.clients) {
    if (client.readyState === client.OPEN) {
      client.send(JSON.stringify({ type: 'status', act: 'set', data: message }));
    }
  }
}