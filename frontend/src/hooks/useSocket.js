import { io } from 'socket.io-client';
import { API_BASE_URL } from '../api/client.js';

// One shared connection for the whole app (created lazily, reused after).
let socket;
export function useSocket() {
  socket ??= io(API_BASE_URL, { transports: ['websocket', 'polling'] });
  return socket;
}