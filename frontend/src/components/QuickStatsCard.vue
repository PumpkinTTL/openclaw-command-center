<script setup lang="ts">
import { computed } from 'vue'
import type { ChannelStat } from '@/stores/system'

const props = defineProps<{
  activeAgents: number
  totalAgents: number
  runningTasks: number
  totalTasks: number
  channels?: ChannelStat[]
  gatewayOnline?: boolean
}>()

interface ChannelVisualMeta {
  icon: string
  color: string
}

const channelMeta: Record<string, ChannelVisualMeta> = {
  whatsapp: {
    icon: 'M12 2C6.48 2 2 6.48 2 12c0 1.85.51 3.58 1.39 5.06L2 22l5.06-1.39C8.54 21.49 10.27 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z',
    color: '#25D366'
  },
  telegram: {
    icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z',
    color: '#0088CC'
  },
  discord: {
    icon: 'M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03z',
    color: '#5865F2'
  },
  qq: {
    icon: 'M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.49.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.75c0 .26.18.58.69.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z',
    color: '#12B7F5'
  },
  feishu: {
    icon: 'M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5zm0 2.18l7 3.5v7.32c0 4.34-2.94 8.4-7 9.43-4.06-1.03-7-5.09-7-9.43V7.68l7-3.5zM12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 2c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4z',
    color: '#00D6B9'
  },
  slack: {
    icon: 'M6 15a2 2 0 01-2 2 2 2 0 01-2-2 2 2 0 012-2h2v2zm1 0a2 2 0 012-2 2 2 0 012 2v5a2 2 0 01-2 2 2 2 0 01-2-2v-5zM9 6a2 2 0 01-2-2 2 2 0 012-2 2 2 0 012 2v2H9zm0 1a2 2 0 012 2 2 2 0 01-2 2H4a2 2 0 01-2-2 2 2 0 012-2h5zm9 2a2 2 0 012-2 2 2 0 012 2 2 2 0 01-2 2h-2V9zm-1 0a2 2 0 01-2 2 2 2 0 01-2-2V4a2 2 0 012-2 2 2 0 012 2v5zm-2 9a2 2 0 012 2 2 2 0 01-2 2 2 2 0 01-2-2v-2h2zm0-1a2 2 0 01-2-2 2 2 0 012-2h5a2 2 0 012 2 2 2 0 01-2 2h-5z',
    color: '#E01E5A'
  }
}

const channels = computed(() => {
  return [...(props.channels ?? [])]
    .sort((a, b) => b.messages - a.messages)
    .map((channel) => {
      const key = channel.id.toLowerCase()
      const visual = channelMeta[key] ?? {
        icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
        color: '#64748B'
      }
      return { ...channel, ...visual }
    })
})

const onlineCount = computed(() => channels.value.filter(c => c.status === 'online').length)

const agentUtilization = computed(() => {
  return props.totalAgents > 0 ? Math.round((props.activeAgents / props.totalAgents) * 100) : 0
})

const taskCompletion = computed(() => {
  return props.totalTasks > 0 ? Math.round((props.runningTasks / props.totalTasks) * 100) : 0
})
</script>

<template>
  <div class="card quick-stats">
    <div class="card-header">
      <div class="flex items-center gap-2">
        <div class="icon-box icon-box-sm" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-base">快速统计</h3>
          <p class="text-xs text-tertiary">实时概览</p>
        </div>
      </div>
    </div>

    <div class="card-body">
      <!-- 统计数据 -->
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-icon" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-label">活跃专家</div>
            <div class="stat-value">
              <span class="text-primary">{{ activeAgents }}</span>
              <span class="text-tertiary text-xs">/ {{ totalAgents }}</span>
            </div>
            <div class="stat-progress">
              <div class="progress-bar" :style="{ width: agentUtilization + '%', background: 'var(--primary)' }"></div>
            </div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <div class="stat-content">
            <div class="stat-label">运行任务</div>
            <div class="stat-value">
              <span class="text-green">{{ runningTasks }}</span>
              <span class="text-tertiary text-xs">/ {{ totalTasks }}</span>
            </div>
            <div class="stat-progress">
              <div class="progress-bar" :style="{ width: taskCompletion + '%', background: 'var(--success)' }"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- 消息通道 -->
      <div class="channels-section">
        <div class="flex items-center justify-between mb-3">
          <div class="section-title">消息通道</div>
          <div class="badges-wrap">
            <div class="info-badge-sm success">
              <span class="status-dot online"></span>
              <span>{{ onlineCount }}/{{ channels.length }}</span>
            </div>
            <div class="info-badge-sm" :class="gatewayOnline ? 'success' : 'danger'">
              <span class="status-dot" :class="gatewayOnline ? 'online' : 'offline'"></span>
              <span>{{ gatewayOnline ? '网关在线' : '网关离线' }}</span>
            </div>
          </div>
        </div>
        <div v-if="channels.length" class="channels-list">
          <div
            v-for="channel in channels"
            :key="channel.id"
            class="channel-item"
          >
            <div class="channel-icon" :style="{ background: `${channel.color}15`, color: channel.color }">
              <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path :d="channel.icon" />
              </svg>
            </div>
            <div class="channel-info">
              <span class="channel-name">{{ channel.name }}</span>
              <span
                :class="[
                  'status-dot-xs',
                  channel.status === 'online'
                    ? 'online'
                    : channel.status === 'degraded'
                    ? 'degraded'
                    : 'offline'
                ]"
              ></span>
            </div>
            <div class="channel-stats">
              <div class="channel-count">{{ channel.messages }}</div>
              <div v-if="channel.trend !== undefined" class="channel-trend" :class="channel.trend >= 0 ? 'trend-up' : 'trend-down'">
                <svg class="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3">
                  <path v-if="channel.trend >= 0" stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  <path v-else stroke-linecap="round" stroke-linejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
                <span>{{ Math.abs(channel.trend) }}</span>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          暂无通道数据
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quick-stats {
  height: 100%;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border-light);
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  background: transparent;
  border-radius: 8px;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.stat-item:hover {
  background: var(--bg-body);
  border-color: var(--border-light);
  transform: translateY(-1px);
}

.stat-icon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-content {
  flex: 1;
  min-width: 0;
}

.stat-label {
  font-size: 10px;
  color: var(--text-secondary);
  font-weight: 500;
  margin-bottom: 2px;
}

.stat-value {
  font-size: 18px;
  font-weight: 700;
  line-height: 1;
  display: flex;
  align-items: baseline;
  gap: 4px;
  margin-bottom: 6px;
}

.stat-progress {
  width: 100%;
  height: 3px;
  background: var(--bg-body);
  border-radius: 2px;
  overflow: hidden;
}

.progress-bar {
  height: 100%;
  border-radius: 2px;
  transition: width 0.3s ease;
}

.channels-section {
  display: flex;
  flex-direction: column;
}

.section-title {
  font-size: 10px;
  font-weight: 600;
  text-transform: uppercase;
  color: var(--text-tertiary);
  letter-spacing: 0.5px;
}

.badges-wrap {
  display: flex;
  align-items: center;
  gap: 6px;
}

.channels-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 6px;
}

.channel-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px;
  background: var(--bg-body);
  border-radius: 6px;
  border: 1px solid var(--border-light);
  transition: all 0.2s ease;
  cursor: pointer;
}

.channel-item:hover {
  border-color: var(--border-default);
  transform: translateY(-1px);
}

.channel-icon {
  width: 24px;
  height: 24px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.channel-info {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
  min-width: 0;
}

.channel-name {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.channel-count {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-primary);
  flex-shrink: 0;
}

.channel-stats {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}

.channel-trend {
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 8px;
  font-weight: 700;
  padding: 2px 4px;
  border-radius: 3px;
}

.channel-trend.trend-up {
  color: #34d399;
  background: rgba(16, 185, 129, 0.08);
}

.channel-trend.trend-down {
  color: #f87171;
  background: rgba(239, 68, 68, 0.08);
}

.status-dot-xs {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}

.status-dot-xs.online {
  background: var(--success);
}

.status-dot-xs.offline {
  background: var(--text-quaternary);
}

.status-dot-xs.degraded {
  background: var(--warning);
}

.info-badge-sm {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px 5px;
  border: 1px solid transparent;
  border-radius: 3px;
  font-size: 8px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.info-badge-sm.success {
  background: rgba(16, 185, 129, 0.08);
  border-color: rgba(16, 185, 129, 0.15);
  color: var(--success);
}

.info-badge-sm.danger {
  background: rgba(239, 68, 68, 0.08);
  border-color: rgba(239, 68, 68, 0.15);
  color: var(--danger);
}

.empty-state {
  padding: 8px;
  text-align: center;
  font-size: 11px;
  color: var(--text-tertiary);
  border: 1px dashed var(--border-default);
  border-radius: 8px;
  background: var(--bg-body);
}
</style>
