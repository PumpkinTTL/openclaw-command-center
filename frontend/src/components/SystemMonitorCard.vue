<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

const props = defineProps<{
  cpu: number
  memory: number
  uptime: number
}>()

const serverInfo = ref({
  cpuCores: 16,
  cpuModel: 'Intel Core i7-12800HX',
  cpuFreq: '2.0-4.8GHz',
  totalMemory: 32,
  usedMemory: 0,
  memorySpeed: 'DDR5 4800MHz',
  networkIn: 0,
  networkOut: 0,
  networkInterface: 'eth0',
  diskUsage: 28.5,
  diskTotal: 2000,
  diskUsed: 570,
  diskType: 'NVMe SSD',
  diskRead: 125,
  diskWrite: 89,
  processes: 156,
  threads: 892,
  zombies: 0,
  location: '广东',
  region: 'cn-south-1',
  datacenter: 'BGP-A',
  os: 'Windows 11 Pro',
  kernel: '10.0.22631',
  arch: 'x86_64',
  loadAvg: [1.2, 1.5, 1.8],
  temperature: 52,
  fans: 3200
})

const gatewayInfo = ref({
  status: 'online',
  port: 18789,
  protocol: 'ws',
  connections: 12,
  version: 'v2026.3.5'
})

const formatUptime = (seconds: number) => {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  return `${days}d ${hours}h`
}

const cpuHistory = ref<number[]>([])
const memHistory = ref<number[]>([])
const maxPoints = 20

let interval: number

onMounted(() => {
  for (let i = 0; i < maxPoints; i++) {
    cpuHistory.value.push(20 + Math.random() * 30)
    memHistory.value.push(30 + Math.random() * 20)
  }

  interval = setInterval(() => {
    cpuHistory.value.push(props.cpu)
    memHistory.value.push(props.memory)
    
    if (cpuHistory.value.length > maxPoints) cpuHistory.value.shift()
    if (memHistory.value.length > maxPoints) memHistory.value.shift()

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
  const hours = Math.floor(props.uptime / 3600)
  const minutes = Math.floor((props.uptime % 3600) / 60)
  return `${hours}h ${minutes}m`
})
</script>

<template>
  <div class="card system-monitor">
    <div class="card-header">
      <div class="flex items-center gap-2">
        <div class="icon-box icon-box-sm" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-base">系统监控</h3>
          <div class="flex items-center gap-2 text-xs text-tertiary">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{{ serverInfo.location }}</span>
            <span class="text-quaternary">·</span>
            <span>{{ uptimeFormatted }}</span>
          </div>
        </div>
      </div>
      <span class="tag tag-green text-xs">
        <span class="status-dot online"></span>
        在线
      </span>
    </div>

    <div class="card-body">
      <div class="monitor-grid">
        <!-- CPU -->
        <div class="metric-item">
          <div class="flex items-center justify-between mb-2">
            <div class="metric-label">
              <svg class="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
              <span>CPU</span>
            </div>
            <div class="metric-value">{{ cpu.toFixed(1) }}%</div>
          </div>
          <div class="metric-info-row">
            <span>{{ serverInfo.cpuModel }}</span>
          </div>
          <div class="metric-info-row">
            <span>16核24线程 @ {{ serverInfo.cpuFreq }}</span>
          </div>
          <div class="metric-info-row">
            <span>负载: {{ serverInfo.loadAvg.join(' / ') }}</span>
            <span class="text-quaternary">·</span>
            <span>{{ serverInfo.temperature }}°C</span>
          </div>
          <div class="mini-chart">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="cpuGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style="stop-color: var(--primary); stop-opacity: 0.2" />
                  <stop offset="100%" style="stop-color: var(--primary); stop-opacity: 0.05" />
                </linearGradient>
              </defs>
              <path :d="cpuPath" fill="url(#cpuGrad)" />
              <polyline
                v-if="cpuHistory.length > 1"
                :points="cpuHistory.map((val, i) => `${(i / (maxPoints - 1)) * 100},${100 - val}`).join(' ')"
                fill="none"
                stroke="var(--primary)"
                stroke-width="2"
              />
            </svg>
          </div>
        </div>

        <!-- Memory -->
        <div class="metric-item">
          <div class="flex items-center justify-between mb-2">
            <div class="metric-label">
              <svg class="w-3.5 h-3.5 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span>内存</span>
            </div>
            <div class="metric-value text-green">{{ memory.toFixed(1) }}%</div>
          </div>
          <div class="metric-info-row">
            <span>{{ serverInfo.usedMemory.toFixed(1) }}/{{ serverInfo.totalMemory }}GB</span>
            <span class="text-quaternary">·</span>
            <span>{{ serverInfo.memorySpeed }}</span>
          </div>
          <div class="metric-info-row">
            <span>双通道 16GB×2</span>
          </div>
          <div class="metric-info-row">
            <span>进程: {{ serverInfo.processes }}</span>
            <span class="text-quaternary">·</span>
            <span>线程: {{ serverInfo.threads }}</span>
          </div>
          <div class="mini-chart">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="memGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style="stop-color: var(--success); stop-opacity: 0.2" />
                  <stop offset="100%" style="stop-color: var(--success); stop-opacity: 0.05" />
                </linearGradient>
              </defs>
              <path :d="memPath" fill="url(#memGrad)" />
              <polyline
                v-if="memHistory.length > 1"
                :points="memHistory.map((val, i) => `${(i / (maxPoints - 1)) * 100},${100 - val}`).join(' ')"
                fill="none"
                stroke="var(--success)"
                stroke-width="2"
              />
            </svg>
          </div>
        </div>

        <!-- Disk -->
        <div class="metric-item">
          <div class="flex items-center justify-between mb-2">
            <div class="metric-label">
              <svg class="w-3.5 h-3.5 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
              </svg>
              <span>磁盘</span>
            </div>
            <div class="metric-value text-purple">{{ serverInfo.diskUsage }}%</div>
          </div>
          <div class="metric-info-row">
            <span>{{ serverInfo.diskUsed }}GB/{{ serverInfo.diskTotal }}GB</span>
            <span class="text-quaternary">·</span>
            <span>{{ serverInfo.diskType }}</span>
          </div>
          <div class="metric-info-row">
            <span class="text-green">↓ {{ serverInfo.diskRead }}MB/s</span>
            <span class="text-quaternary">·</span>
            <span class="text-orange">↑ {{ serverInfo.diskWrite }}MB/s</span>
          </div>
          <div class="mini-progress">
            <div class="mini-progress-fill purple" :style="{ width: `${serverInfo.diskUsage}%` }"></div>
          </div>
        </div>

        <!-- Network -->
        <div class="metric-item">
          <div class="metric-label mb-2">
            <svg class="w-3.5 h-3.5 text-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <span>网络</span>
          </div>
          <div class="network-stats">
            <div class="network-row">
              <svg class="w-3 h-3 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
              <span class="text-xs text-green font-semibold">{{ serverInfo.networkIn.toFixed(0) }}</span>
              <span class="text-xs text-tertiary">MB/s</span>
            </div>
            <div class="network-row">
              <svg class="w-3 h-3 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              <span class="text-xs text-orange font-semibold">{{ serverInfo.networkOut.toFixed(0) }}</span>
              <span class="text-xs text-tertiary">MB/s</span>
            </div>
          </div>
          <div class="metric-info-row mt-2">
            <span>{{ serverInfo.networkInterface }}</span>
            <span class="text-quaternary">·</span>
            <span>{{ serverInfo.datacenter }}</span>
          </div>
        </div>
      </div>
      
      <!-- 系统信息 - 独立区域 -->
      <div class="system-info-section">
        <div class="system-info-box">
          <div class="info-badge primary">
            <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>{{ serverInfo.os }}</span>
          </div>
          <div class="info-badge secondary">
            <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <span>{{ serverInfo.kernel }}</span>
          </div>
          <div class="info-badge secondary">
            <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
            <span>{{ serverInfo.arch }}</span>
          </div>
          <div class="info-badge success">
            <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
            </svg>
            <span>网关 {{ gatewayInfo.protocol }}://{{ gatewayInfo.port }}</span>
          </div>
          <div class="info-badge info">
            <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <span>{{ gatewayInfo.connections }} 连接</span>
          </div>
          <div class="info-badge warning">
            <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{{ formatUptime(uptime) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.system-monitor {
  height: 100%;
}

.monitor-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.metric-item {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.metric-label {
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 9px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.metric-value {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
  line-height: 1;
}

.metric-info {
  font-size: 9px;
  color: var(--text-tertiary);
}

.metric-info-row {
  font-size: 9px;
  color: var(--text-tertiary);
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 3px;
  flex-wrap: wrap;
}

.mini-chart {
  height: 28px;
  width: 100%;
  margin-top: 2px;
}

.mini-chart svg {
  width: 100%;
  height: 100%;
}

.network-stats {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 2px;
}

.network-row {
  display: flex;
  align-items: center;
  gap: 4px;
}

.mini-progress {
  height: 3px;
  background: var(--bg-body);
  border-radius: 2px;
  overflow: hidden;
  margin-top: 2px;
}

.mini-progress-fill {
  height: 100%;
  background: var(--gradient-primary);
  border-radius: 2px;
  transition: width 0.3s ease;
}

.mini-progress-fill.purple {
  background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
}

.system-info-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid var(--border-light);
}

.system-info-box {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.info-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 3px 6px;
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.15);
  border-radius: 4px;
  font-size: 8px;
  font-weight: 600;
  color: var(--info);
  transition: all 0.2s ease;
}

.info-badge:hover {
  background: rgba(59, 130, 246, 0.12);
  border-color: rgba(59, 130, 246, 0.25);
  transform: translateY(-1px);
}

.info-badge.primary {
  background: rgba(99, 102, 241, 0.08);
  border-color: rgba(99, 102, 241, 0.15);
  color: var(--primary);
}

.info-badge.primary:hover {
  background: rgba(99, 102, 241, 0.12);
  border-color: rgba(99, 102, 241, 0.25);
}

.info-badge.secondary {
  background: rgba(139, 92, 246, 0.08);
  border-color: rgba(139, 92, 246, 0.15);
  color: #8b5cf6;
}

.info-badge.secondary:hover {
  background: rgba(139, 92, 246, 0.12);
  border-color: rgba(139, 92, 246, 0.25);
}

.info-badge.success {
  background: rgba(16, 185, 129, 0.08);
  border-color: rgba(16, 185, 129, 0.15);
  color: var(--success);
}

.info-badge.success:hover {
  background: rgba(16, 185, 129, 0.12);
  border-color: rgba(16, 185, 129, 0.25);
}

.info-badge.info {
  background: rgba(59, 130, 246, 0.08);
  border-color: rgba(59, 130, 246, 0.15);
  color: var(--info);
}

.info-badge.info:hover {
  background: rgba(59, 130, 246, 0.12);
  border-color: rgba(59, 130, 246, 0.25);
}

.info-badge.warning {
  background: rgba(245, 158, 11, 0.08);
  border-color: rgba(245, 158, 11, 0.15);
  color: var(--warning);
}

.info-badge.warning:hover {
  background: rgba(245, 158, 11, 0.12);
  border-color: rgba(245, 158, 11, 0.25);
}

.info-badge svg {
  flex-shrink: 0;
}
</style>
