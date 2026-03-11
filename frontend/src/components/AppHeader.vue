<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useSystemStore } from '@/stores/system'

const route = useRoute()
const store = useSystemStore()
const time = ref('')
const currentHour = ref(new Date().getHours())

const username = ref('又是一年冬')

const greeting = computed(() => {
  const hour = currentHour.value
  if (hour >= 5 && hour < 12) return '早上好'
  if (hour >= 12 && hour < 14) return '中午好'
  if (hour >= 14 && hour < 18) return '下午好'
  if (hour >= 18 && hour < 22) return '晚上好'
  return '夜深了'
})

const tick = () => {
  const now = new Date()
  time.value = now.toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  })
  currentHour.value = now.getHours()
}

let timer: number

onMounted(() => {
  tick()
  timer = setInterval(tick, 1000) as unknown as number
})

onUnmounted(() => clearInterval(timer))

const title = computed(() => {
  const map: Record<string, string> = {
    '/': '指挥中枢',
    '/battlefield': '战场',
    '/tasks': '任务',
    '/agents': '代理',
    '/logs': '日志',
  }
  return map[route.path] || '指挥中枢'
})
</script>

<template>
  <header class="topbar">
    <div class="flex items-center gap-6 flex-1">
      <div class="command-icon">
        <svg class="logo-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lobster-gradient-header" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff4d4d"/>
              <stop offset="100%" stop-color="#991b1b"/>
            </linearGradient>
          </defs>
          <path d="M60 10 C30 10 15 35 15 55 C15 75 30 95 45 100 L45 110 L55 110 L55 100 C55 100 60 102 65 100 L65 110 L75 110 L75 100 C90 95 105 75 105 55 C105 35 90 10 60 10Z" fill="url(#lobster-gradient-header)"/>
          <path d="M20 45 C5 40 0 50 5 60 C10 70 20 65 25 55 C28 48 25 45 20 45Z" fill="url(#lobster-gradient-header)"/>
          <path d="M100 45 C115 40 120 50 115 60 C110 70 100 65 95 55 C92 48 95 45 100 45Z" fill="url(#lobster-gradient-header)"/>
          <path d="M45 15 Q35 5 30 8" stroke="#ff4d4d" stroke-width="3" stroke-linecap="round"/>
          <path d="M75 15 Q85 5 90 8" stroke="#ff4d4d" stroke-width="3" stroke-linecap="round"/>
          <circle cx="45" cy="35" r="6" fill="#050810"/>
          <circle cx="75" cy="35" r="6" fill="#050810"/>
          <circle cx="46" cy="34" r="2.5" fill="#00e5cc"/>
          <circle cx="76" cy="34" r="2.5" fill="#00e5cc"/>
        </svg>
      </div>
      
      <div class="header-content">
        <div class="title-row">
          <h1 class="page-title">{{ title }}</h1>
          <span class="divider">·</span>
          <span class="subtitle">OpenClaw 作战中心</span>
        </div>
        <div class="greeting-row">
          <div class="user-info">
            <svg class="user-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span class="username">{{ username }}</span>
          </div>
          <span class="greeting-separator">·</span>
          <span class="greeting">{{ greeting }}，指挥官</span>
        </div>
      </div>
    </div>

    <div class="flex items-center gap-4">
      <div class="stat-item">
        <div class="stat-icon-wrapper agent-wrapper">
          <svg class="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <span class="stat-value">{{ store.activeAgents.length }}/{{ store.agents.length }}</span>
      </div>
      
      <div class="stat-item">
        <div class="stat-icon-wrapper task-wrapper">
          <svg class="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <span class="stat-value">{{ store.runningTasks.length }}/{{ store.tasks.length }}</span>
      </div>
      
      <div class="stat-item">
        <div class="stat-icon-wrapper message-wrapper">
          <svg class="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
        <span class="stat-value">1.2K</span>
      </div>
      
      <div class="time-display">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span class="font-mono">{{ time }}</span>
      </div>

      <div class="gateway-status" :class="{ connected: store.connected }">
        <span class="status-dot"></span>
        <span>Gateway 在线</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.command-icon {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  padding: 4px;
}

.logo-svg {
  width: 100%;
  height: 100%;
}

.header-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.title-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.page-title {
  font-size: 21px;
  font-weight: 800;
  background: linear-gradient(135deg, #1e293b 0%, #6366f1 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 0.5px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.divider {
  font-size: 16px;
  color: #d1d5db;
  font-weight: 300;
}

.subtitle {
  font-size: 14px;
  font-weight: 600;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: 0.3px;
}

.greeting-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
}

.greeting-separator {
  color: #d1d5db;
  font-weight: 300;
}

.greeting {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 5px;
}

.user-icon {
  width: 15px;
  height: 15px;
  color: #6366f1;
}

.username {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 700;
  font-size: 13px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-icon-wrapper {
  width: 28px;
  height: 28px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.agent-wrapper {
  background: rgba(99, 102, 241, 0.08);
}

.agent-wrapper .stat-icon {
  color: #6366f1;
}

.task-wrapper {
  background: rgba(16, 185, 129, 0.08);
}

.task-wrapper .stat-icon {
  color: #10b981;
}

.message-wrapper {
  background: rgba(59, 130, 246, 0.08);
}

.message-wrapper .stat-icon {
  color: #3b82f6;
}

.stat-icon {
  width: 15px;
  height: 15px;
}

.stat-value {
  font-size: 13px;
  font-weight: 600;
  color: #1a1d2e;
}

.time-display {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(107, 114, 128, 0.06);
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #6b7280;
}

.gateway-status {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(16, 185, 129, 0.08);
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #10b981;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #10b981;
}
</style>
