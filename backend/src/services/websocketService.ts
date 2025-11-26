import { Server } from 'socket.io';

let io: Server;

export const initializeWebSocket = (socketIo: Server) => {
  io = socketIo;
};

export const broadcastVitalSigns = (data: any) => {
  if (io) {
    io.emit('vital-signs-update', data);
  }
};

export const broadcastAlert = (alert: any) => {
  if (io) {
    io.emit('alert-triggered', alert);
  }
};

export const broadcastDeviceStatus = (device: any) => {
  if (io) {
    io.emit('device-status-update', device);
  }
};