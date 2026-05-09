import { io } from 'socket.io-client';
let socket = null;
export const connectSocket = (userId, role) => {
  if (socket?.connected) return socket;
  socket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000', { withCredentials: true });
  socket.on('connect', () => socket.emit('join', { userId, role }));
  return socket;
};
export const disconnectSocket = () => { if (socket) { socket.disconnect(); socket = null; } };
export const getSocket = () => socket;
