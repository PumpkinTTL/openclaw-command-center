import { Router } from 'express';

const router = Router();

// Mock tasks - 4个定时任务（都是pending待命中状态）
const tasks = [
  { id: '1', name: 'AI新闻早报', status: 'pending', progress: 0, createdAt: '2024-03-08 07:00' },
  { id: '2', name: '小红书AI笔记总结', status: 'pending', progress: 0, createdAt: '2024-03-08 14:00' },
  { id: '3', name: 'GitHub趋势监控', status: 'pending', progress: 0, createdAt: '2024-03-08 12:00' },
  { id: '4', name: '加密货币链上数据追踪', status: 'pending', progress: 0, createdAt: '2024-03-08 08:00' }
];

router.get('/', (req, res) => {
  res.json(tasks);
});

router.get('/:id', (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
});

router.post('/', (req, res) => {
  const newTask = {
    id: String(Date.now()),
    ...req.body,
    status: 'pending',
    progress: 0
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

router.delete('/:id', (req, res) => {
  const index = tasks.findIndex(t => t.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Task not found' });
  tasks.splice(index, 1);
  res.status(204).send();
});

export default router;
