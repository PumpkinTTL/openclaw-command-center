<script setup lang="ts">
import { ref } from 'vue'

interface Session {
  id: string
  name: string
  type: 'main' | 'group' | 'channel'
  status: 'active' | 'idle'
  messages: number
  lastActive: number
  channel: string
}

const sessions = ref<Session[]>([
  { id: 'main-001', name: '主会话', type: 'main', status: 'active', messages: 234, lastActive: Date.now() - 120000, channel: 'WhatsApp' },
  { id: 'grp-002', name: '开发团队', type: 'group', status: 'active', messages: 89, lastActive: Date.now() - 300000, channel: 'Telegram' },
  { id: 'ch-003', name: 'Discord #general', type: 'channel', status: 'idle', messages: 156, lastActive: Date.now() - 1800000, channel: 'Discord' },
  { id: 'grp-004', name: '项目讨论', type: 'group', status: 'active', messages: 67, lastActive: Date.now() - 600000, channel: 'Slack' },
])

const typeMap = {
  main: { icon: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z', color: 'var(--primary)', label: '主会话' },
  group: { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', color: 'var(--success)', label: '群组' },
  channel: { icon: 'M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z', color: 'var(--info)', label: '频道' }
}

const formatTime = (timestamp: number) => {
  const diff = Date.now() - timestamp
  const mins = Math.floor(diff / 60000)
  if (mins < 60) return `${mins}分钟前`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}小时前`
  return `${Math.floor(hours / 24)}天前`
}
</script>

<template>
  <div class="card sessions-card">
    <div class="card-header">
      <div class="flex items-center gap-2">
        <div class="icon-box icon-box-sm" style="background: rgba(59, 130, 246, 0.1); color: var(--info);">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-base">活跃会话</h3>
          <p class="text-xs text-tertiary">{{ sessions.filter(s => s.status === 'active').length }} 个活跃</p>
        </div>
      </div>
      <span class="tag tag-blue text-xs">{{ sessions.length }}</span>
    </div>

    <div class="card-body">
      <div class="sessions-list">
        <div
          v-for="session in sessions"
          :key="session.id"
          class="session-item"
          :class="{ active: session.status === 'active' }"
        >
          <div class="session-icon" :style="{ background: `${typeMap[session.type].color}15`, color: typeMap[session.type].color }">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" :d="typeMap[session.type].icon" />
            </svg>
          </div>
          <div class="session-info">
            <div class="session-name">{{ session.name }}</div>
            <div class="session-meta">
              <span class="session-channel">{{ session.channel }}</span>
              <span class="text-quaternary">·</span>
              <span>{{ session.messages }} 消息</span>
            </div>
          </div>
          <div class="session-status">
            <span v-if="session.status === 'active'" class="status-dot online"></span>
            <span class="session-time">{{ formatTime(session.lastActive) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sessions-card {
  height: 100%;
}

.sessions-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.session-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px;
  background: var(--bg-body);
  border-radius: 6px;
  border: 1px solid var(--border-light);
  transition: all 0.2s ease;
  cursor: pointer;
}

.session-item:hover {
  border-color: var(--border-default);
  transform: translateX(2px);
}

.session-item.active {
  background: rgba(99, 102, 241, 0.03);
}

.session-icon {
  width: 28px;
  height: 28px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.session-info {
  flex: 1;
  min-width: 0;
}

.session-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.session-meta {
  font-size: 10px;
  color: var(--text-tertiary);
  display: flex;
  align-items: center;
  gap: 4px;
}

.session-channel {
  font-weight: 600;
}

.session-status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 3px;
}

.session-time {
  font-size: 9px;
  color: var(--text-tertiary);
  white-space: nowrap;
}
</style>
