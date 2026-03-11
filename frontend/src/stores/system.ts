import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { io, Socket } from 'socket.io-client'

export interface Agent {
  id: string
  name: string
  status: 'active' | 'idle' | 'error'
  cpu: number
  memory: number
}

export interface Task {
  id: string
  name: string
  status: 'running' | 'pending' | 'completed' | 'failed'
  progress: number
  createdAt: string
}

export interface LogEntry {
  id: string
  timestamp: string
  level: 'info' | 'warn' | 'error'
  message: string
}

export interface ChannelStat {
  id: string
  name: string
  status: 'online' | 'offline' | 'degraded'
  messages: number
  trend?: number
}

export const useSystemStore = defineStore('system', () => {
  const socket = ref<Socket | null>(null)
  const connected = ref(false)
  
  // 初始化8个代理（对应8位专家）- 全部active
  const agents = ref<Agent[]>([
    { id: '1', name: 'Code Expert', status: 'active', cpu: 45, memory: 62 },
    { id: '2', name: 'Research Expert', status: 'active', cpu: 38, memory: 55 },
    { id: '3', name: 'Creative Expert', status: 'active', cpu: 52, memory: 68 },
    { id: '4', name: 'Data Expert', status: 'active', cpu: 41, memory: 58 },
    { id: '5', name: 'Security Expert', status: 'active', cpu: 35, memory: 51 },
    { id: '6', name: 'DevOps Expert', status: 'active', cpu: 48, memory: 64 },
    { id: '7', name: 'Translation Expert', status: 'active', cpu: 33, memory: 49 },
    { id: '8', name: 'QA Expert', status: 'active', cpu: 28, memory: 42 }
  ])
  
  // 初始化4个任务（对应4个定时任务）- 全部running
  const tasks = ref<Task[]>([
    { id: '1', name: 'AI新闻早报', status: 'running', progress: 100, createdAt: '2024-03-08 07:00' },
    { id: '2', name: '小红书AI笔记总结', status: 'running', progress: 85, createdAt: '2024-03-08 14:00' },
    { id: '3', name: 'GitHub趋势监控', status: 'running', progress: 65, createdAt: '2024-03-08 12:00' },
    { id: '4', name: '加密货币链上数据追踪', status: 'running', progress: 92, createdAt: '2024-03-08 08:00' }
  ])
  
  const logs = ref<LogEntry[]>([])
  const channelStats = ref<ChannelStat[]>([
    { id: 'whatsapp', name: 'WhatsApp', status: 'online', messages: 142, trend: 12 },
    { id: 'telegram', name: 'Telegram', status: 'online', messages: 89, trend: 8 },
    { id: 'discord', name: 'Discord', status: 'degraded', messages: 234, trend: -2 },
    { id: 'slack', name: 'Slack', status: 'offline', messages: 56 },
    { id: 'qq', name: 'QQ', status: 'online', messages: 178, trend: 5 },
    { id: 'feishu', name: 'Feishu', status: 'online', messages: 95, trend: 3 }
  ])
  const serverStats = ref({
    cpu: 0,
    memory: 0,
    uptime: 0,
    activeTasks: 0
  })

  const activeAgents = computed(() => agents.value.filter(a => a.status === 'active'))
  const runningTasks = computed(() => tasks.value.filter(t => t.status === 'running'))

  function connect() {
    if (socket.value?.connected) return

    socket.value = io('http://localhost:3001', {
      transports: ['websocket', 'polling']
    })

    socket.value.on('connect', () => {
      connected.value = true
      console.log('🔌 Connected to server')
    })

    socket.value.on('disconnect', () => {
      connected.value = false
    })

    socket.value.on('status:update', (data: any) => {
      if (data.agents) {
        agents.value = data.agents.map((a: any, i: number) => ({
          id: a.id || `agent-${i}`,
          name: `Agent ${String.fromCharCode(65 + i)}`,
          status: a.status,
          cpu: a.cpu,
          memory: a.memory
        }))
      }
    })

    socket.value.on('task:started', (data: any) => {
      const task = tasks.value.find(t => t.id === data.taskId)
      if (task) task.status = 'running'
    })

    socket.value.on('task:stopped', (data: any) => {
      const task = tasks.value.find(t => t.id === data.taskId)
      if (task) task.status = 'pending'
    })

    socket.value.on('log:received', (data: any) => {
      logs.value.unshift({
        id: Date.now().toString(),
        timestamp: data.timestamp,
        level: data.level || 'info',
        message: data.message
      })
      if (logs.value.length > 100) logs.value.pop()
    })
  }

  function disconnect() {
    socket.value?.disconnect()
    socket.value = null
    connected.value = false
  }

  async function fetchTasks() {
    try {
      const res = await fetch('http://localhost:3001/api/tasks')
      if (res.ok) {
        tasks.value = await res.json()
      }
    } catch (e) {
      console.log('Using default tasks data (backend not available)')
      // 保持初始的4个任务数据
    }
  }

  async function fetchAgents() {
    try {
      const res = await fetch('http://localhost:3001/api/agents')
      if (res.ok) {
        const data = await res.json()
        agents.value = data
      }
    } catch (e) {
      console.log('Using default agents data (backend not available)')
      // 保持初始的8个代理数据
    }
  }

  return {
    socket,
    connected,
    agents,
    tasks,
    logs,
    channelStats,
    serverStats,
    activeAgents,
    runningTasks,
    connect,
    disconnect,
    fetchTasks,
    fetchAgents
  }
})
