import { Router } from 'express';

const router = Router();

// Mock logs
const logs = [
  { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'System initialized' },
  { id: '2', timestamp: new Date().toISOString(), level: 'info', message: 'Agent connected: agent-1' }
];

router.get('/', (req, res) => {
  const { level, limit = 50 } = req.query;
  let filtered = logs;
  if (level) {
    filtered = logs.filter(l => l.level === level);
  }
  res.json(filtered.slice(-Number(limit)));
});

router.post('/', (req, res) => {
  const newLog = {
    id: String(Date.now()),
    timestamp: new Date().toISOString(),
    ...req.body
  };
  logs.push(newLog);
  res.status(201).json(newLog);
});

export default router;
