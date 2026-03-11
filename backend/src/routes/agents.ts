import { Router } from 'express';

const router = Router();

// Mock agents - 8位专家（6位在线active，1位忙碌busy，1位离线idle）
const agents = [
  { id: '1', name: 'Code Expert', status: 'active', cpu: 45, memory: 62 },
  { id: '2', name: 'Research Expert', status: 'active', cpu: 38, memory: 55 },
  { id: '3', name: 'Creative Expert', status: 'busy', cpu: 52, memory: 68 },
  { id: '4', name: 'Data Expert', status: 'active', cpu: 41, memory: 58 },
  { id: '5', name: 'Security Expert', status: 'active', cpu: 35, memory: 51 },
  { id: '6', name: 'DevOps Expert', status: 'active', cpu: 48, memory: 64 },
  { id: '7', name: 'Translation Expert', status: 'active', cpu: 33, memory: 49 },
  { id: '8', name: 'QA Expert', status: 'idle', cpu: 12, memory: 28 }
];

router.get('/', (req, res) => {
  res.json(agents);
});

router.get('/:id', (req, res) => {
  const agent = agents.find(a => a.id === req.params.id);
  if (!agent) return res.status(404).json({ error: 'Agent not found' });
  res.json(agent);
});

export default router;
