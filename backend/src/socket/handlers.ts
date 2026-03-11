import { Server } from 'socket.io';

export function setupSocketHandlers(io: Server) {
  io.on('connection', (socket) => {
    console.log(`📡 Client connected: ${socket.id}`);

    // Join specific rooms
    socket.on('join:task', (taskId: string) => {
      socket.join(`task:${taskId}`);
      console.log(`Client ${socket.id} joined task:${taskId}`);
    });

    socket.on('leave:task', (taskId: string) => {
      socket.leave(`task:${taskId}`);
    });

    // Task events
    socket.on('task:start', (taskId: string) => {
      io.emit('task:started', { taskId, timestamp: new Date().toISOString() });
    });

    socket.on('task:stop', (taskId: string) => {
      io.emit('task:stopped', { taskId, timestamp: new Date().toISOString() });
    });

    // Real-time logs
    socket.on('log:stream', (data) => {
      io.emit('log:received', { ...data, timestamp: new Date().toISOString() });
    });

    socket.on('disconnect', () => {
      console.log(`📡 Client disconnected: ${socket.id}`);
    });
  });

  // Periodic status broadcast (for demo)
  setInterval(() => {
    io.emit('status:update', {
      agents: [
        { id: 'agent-1', status: 'active', cpu: Math.random() * 100, memory: Math.random() * 100 },
        { id: 'agent-2', status: 'idle', cpu: Math.random() * 20, memory: Math.random() * 50 }
      ],
      timestamp: new Date().toISOString()
    });
  }, 5000);
}
