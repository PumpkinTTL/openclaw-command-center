<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps<{
  cpu: number
  memory: number
  uptime: number
  activeAgents: number
  totalAgents: number
  runningTasks: number
  totalTasks: number
}>()

// 服务器详细信息
const serverInfo = ref({
  cpuCores: 8,
  cpuModel: 'Intel Core i7-9700K',
  totalMemory: 16, // GB
  usedMemory: 0,
  networkIn: 0,
  networkOut: 0,
  diskUsage: 45.2,
  diskTotal: 512, // GB
  diskUsed: 231, // GB
  processes: 156,
  threads: 892
})

// 历史数据用于图表
const cpuHistory = ref<number[]>([])
const memHistory = ref<number[]>([])
const maxPoints = 30

let interval: number

onMounted(() => {
  // 初始化历史数据
  for (let i = 0; i < maxPoints; i++) {
    cpuHistory.value.push(20 + Math.random() * 30)
    memHistory.value.push(30 + Math.random() * 20)
  }

  interval = setInterval(() => {
    cpuHistory.value.push(props.cpu)
    memHistory.value.push(props.memory)
    
    if (cpuHistory.value.length > maxPoints) cpuHistory.value.shift()
    if (memHistory.value.length > maxPoints) memHistory.value.shift()

    // 更新服务器信息
    serverInfo.value.usedMemory = (props.memory / 100) * serverInfo.value.totalMemory
    serverInfo.value.networkIn = 50 + Math.random() * 100
    serverInfo.value.networkOut = 30 + Math.random() * 80
  }, 2000) as unknown as number
})

onUnmounted(() => clearInterval(interval))

const cpuPath = computed(() => {
  if (cpuHistory.value.length < 2) return ''
  const points = cpuHistory.value.map((val, i) => {
    const x = (i / (maxPoints - 1)) * 100
    const y = 100 - val
    return `${x},${y}`
  }).join(' ')
  return `M 0,100 L ${points} L 100,100 Z`
})

const memPath = computed(() => {
  if (memHistory.value.length < 2) return ''
  const points = memHistory.value.map((val, i) => {
    const x = (i / (maxPoints - 1)) * 100
    const y = 100 - val
    return `${x},${y}`
  }).join(' ')
  return `M 0,100 L ${points} L 100,100 Z`
})

const uptimeFormatted = computed(() => {
  const days = Math.floor(props.uptime / 86400)
  const hours = Math.floor((props.uptime % 86400) / 3600)
  const minutes = Math.floor((props.uptime % 3600) / 60)
  if (days > 0) return `${days}天 ${hours}小时`
  return `${hours}小时 ${minutes}分钟`
})

const agentPercentage = computed(() => {
  if (props.totalAgents === 0) return 0
  return (props.activeAgents / props.totalAgents) * 100
})

const taskPercentage = computed(() => {
  if (props.totalTasks === 0) return 0
  return (props.runningTasks / props.totalTasks) * 100
})
</script>

<template>
  <div class="server-stats-card">
    <div class="card-header">
      <div class="flex items-center gap-3">
        <div class="icon-box" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-lg">系统监控</h3>
          <p class="text-sm text-secondary">Gateway 实时状态 · 运行时间 {{ uptimeFormatted }}</p>
        </div>
      </div>
      <span class="tag tag-green">
        <span class="status-dot online"></span>
        运行中
      </span>
    </div>

    <div class="card-body">
      <!-- 顶部快速统计 -->
      <div class="quick-stats">
        <div class="quick-stat-item">
          <div class="flex items-center gap-2 mb-2">
            <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span class="text-xs text-secondary font-medium">活跃代理</span>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold text-primary">{{ activeAgents }}</span>
            <span class="text-sm text-tertiary">/ {{ totalAgents }}</span>
          </div>
          <div class="mini-progress mt-2">
            <div class="mini-progress-fill" :style="{ width: `${agentPercentage}%` }"></div>
          </div>
        </div>

        <div class="quick-stat-item">
          <div class="flex items-center gap-2 mb-2">
            <svg class="w-4 h-4 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
            <span class="text-xs text-secondary font-medium">运行任务</span>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold text-green">{{ runningTasks }}</span>
            <span class="text-sm text-tertiary">/ {{ totalTasks }}</span>
          </div>
          <div class="mini-progress mt-2">
            <div class="mini-progress-fill green" :style="{ width: `${taskPercentage}%` }"></div>
          </div>
        </div>

        <div class="quick-stat-item">
          <div class="flex items-center gap-2 mb-2">
            <svg class="w-4 h-4 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="text-xs text-secondary font-medium">平均 CPU</span>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold text-orange">{{ cpu.toFixed(1) }}</span>
            <span class="text-sm text-tertiary">%</span>
          </div>
          <div class="mini-progress mt-2">
            <div class="mini-progress-fill orange" :style="{ width: `${cpu}%` }"></div>
          </div>
        </div>

        <div class="quick-stat-item">
          <div class="flex items-center gap-2 mb-2">
            <svg class="w-4 h-4 text-red" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span class="text-xs text-secondary font-medium">平均内存</span>
          </div>
          <div class="flex items-baseline gap-2">
            <span class="text-3xl font-bold text-red">{{ memory.toFixed(1) }}</span>
            <span class="text-sm text-tertiary">%</span>
          </div>
          <div class="mini-progress mt-2">
            <div class="mini-progress-fill red" :style="{ width: `${memory}%` }"></div>
          </div>
        </div>
      </div>

      <!-- 详细监控 -->
      <div class="detailed-stats">
        <!-- CPU 监控 -->
        <div class="metric-card">
          <div class="metric-header">
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
                <span class="text-sm font-medium text-secondary">CPU 使用率</span>
              </div>
              <span class="text-2xl font-bold text-primary">{{ cpu.toFixed(1) }}%</span>
            </div>
            <div class="text-xs text-tertiary mb-3">
              {{ serverInfo.cpuCores }} 核心 · {{ serverInfo.cpuModel }}
            </div>
          </div>
          <div class="chart-wrapper">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cpuGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style="stop-color: var(--primary); stop-opacity: 0.3" />
                  <stop offset="100%" style="stop-color: var(--primary); stop-opacity: 0.05" />
                </linearGradient>
              </defs>
              <path :d="cpuPath" fill="url(#cpuGradient)" />
              <polyline
                v-if="cpuHistory.length > 1"
                :points="cpuHistory.map((val, i) => `${(i / (maxPoints - 1)) * 100},${100 - val}`).join(' ')"
                fill="none"
                stroke="var(--primary)"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        <!-- 内存监控 -->
        <div class="metric-card">
          <div class="metric-header">
            <div class="flex items-center justify-between mb-2">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span class="text-sm font-medium text-secondary">内存使用率</span>
              </div>
              <span class="text-2xl font-bold text-green">{{ memory.toFixed(1) }}%</span>
            </div>
            <div class="text-xs text-tertiary mb-3">
              {{ serverInfo.usedMemory.toFixed(1) }} GB / {{ serverInfo.totalMemory }} GB
            </div>
          </div>
          <div class="chart-wrapper">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="memGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style="stop-color: var(--success); stop-opacity: 0.3" />
                  <stop offset="100%" style="stop-color: var(--success); stop-opacity: 0.05" />
                </linearGradient>
              </defs>
              <path :d="memPath" fill="url(#memGradient)" />
              <polyline
                v-if="memHistory.length > 1"
                :points="memHistory.map((val, i) => `${(i / (maxPoints - 1)) * 100},${100 - val}`).join(' ')"
                fill="none"
                stroke="var(--success)"
                stroke-width="2"
                vector-effect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        <!-- 网络与系统 -->
        <div class="metric-card">
          <div class="metric-header">
            <div class="flex items-center gap-2 mb-3">
              <svg class="w-4 h-4 text-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span class="text-sm font-medium text-secondary">网络 & 系统</span>
            </div>
          </div>
          <div class="network-system-stats">
            <!-- 网络 -->
            <div class="stat-group">
              <div class="stat-label">网络流量</div>
              <div class="network-item">
                <div class="flex items-center gap-2">
                  <svg class="w-3.5 h-3.5 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                  <span class="text-xs text-tertiary">入站</span>
                </div>
                <div class="flex items-baseline gap-1">
                  <span class="text-lg font-bold text-green">{{ serverInfo.networkIn.toFixed(1) }}</span>
                  <span class="text-xs text-tertiary">MB/s</span>
                </div>
              </div>
              <div class="network-item">
                <div class="flex items-center gap-2">
                  <svg class="w-3.5 h-3.5 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  <span class="text-xs text-tertiary">出站</span>
                </div>
                <div class="flex items-baseline gap-1">
                  <span class="text-lg font-bold text-orange">{{ serverInfo.networkOut.toFixed(1) }}</span>
                  <span class="text-xs text-tertiary">MB/s</span>
                </div>
              </div>
            </div>

            <!-- 系统 -->
            <div class="stat-group">
              <div class="stat-label">系统资源</div>
              <div class="system-item">
                <div class="flex items-center justify-between mb-1">
                  <span class="text-xs text-tertiary">磁盘使用</span>
                  <span class="text-xs font-semibold text-primary">{{ serverInfo.diskUsage }}%</span>
                </div>
                <div class="mini-progress">
                  <div class="mini-progress-fill" :style="{ width: `${serverInfo.diskUsage}%` }"></div>
                </div>
                <div class="text-xs text-tertiary mt-1">{{ serverInfo.diskUsed }} GB / {{ serverInfo.diskTotal }} GB</div>
              </div>
              <div class="system-item">
                <div class="flex items-center justify-between">
                  <span class="text-xs text-tertiary">进程</span>
                  <span class="text-sm font-bold text-primary">{{ serverInfo.processes }}</span>
                </div>
                <div class="flex items-center justify-between mt-1">
                  <span class="text-xs text-tertiary">线程</span>
                  <span class="text-sm font-bold text-primary">{{ serverInfo.threads }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.server-stats-card {
  background: var(--bg-card);
  border: 1px solid var(--border-light);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
}

.quick-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.quick-stat-item {
  background: var(--bg-body);
  border-radius: 12px;
  padding: 16px;
  border: 1px solid var(--border-light);
}

.detailed-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.metric-card {
  background: var(--bg-body);
  border-radius: 12px;
  padding: 16px;
  border: 1px solid var(--border-light);
  display: flex;
  flex-direction: column;
}

.metric-header {
  flex-shrink: 0;
}

.chart-wrapper {
  height: 80px;
  width: 100%;
  margin-top: auto;
}

.chart-wrapper svg {
  width: 100%;
  height: 100%;
}

.network-system-stats {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: auto;
}

.stat-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-label {
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--text-tertiary);
  letter-spacing: 0.5px;
}

.network-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.system-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.mini-progress {
  height: 6px;
  background: var(--bg-card);
  border-radius: 3px;
  overflow: hidden;
}

.mini-progress-fill {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: 3px;
  transition: width 0.3s ease;
}

.mini-progress-fill.green {
  background: var(--gradient-success);
}

.mini-progress-fill.orange {
  background: var(--gradient-warning);
}

.mini-progress-fill.red {
  background: var(--gradient-danger);
}
</style>
