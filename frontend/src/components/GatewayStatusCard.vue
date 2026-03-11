<script setup lang="ts">
import { ref } from 'vue'

const gatewayInfo = ref({
  status: 'online',
  port: 18789,
  protocol: 'ws',
  uptime: 86400,
  connections: 12,
  version: 'v2026.3.5',
  host: '127.0.0.1',
  tailscale: {
    enabled: true,
    mode: 'serve',
    url: 'https://openclaw.tail1234.ts.net'
  }
})

const formatUptime = (seconds: number) => {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  return `${days}d ${hours}h ${mins}m`
}
</script>

<template>
  <div class="card gateway-card">
    <div class="card-header">
      <div class="flex items-center gap-2">
        <div class="icon-box icon-box-sm" style="background: rgba(139, 92, 246, 0.1); color: #8b5cf6;">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-base">网关状态</h3>
          <p class="text-xs text-tertiary">{{ gatewayInfo.version }}</p>
        </div>
      </div>
      <span class="tag tag-green text-xs">
        <span class="status-dot online"></span>
        运行中
      </span>
    </div>

    <div class="card-body">
      <div class="gateway-grid">
        <div class="gateway-item">
          <div class="gateway-label">
            <svg class="w-3.5 h-3.5 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <span>WebSocket</span>
          </div>
          <div class="gateway-value">{{ gatewayInfo.protocol }}://{{ gatewayInfo.host }}:{{ gatewayInfo.port }}</div>
        </div>

        <div class="gateway-item">
          <div class="gateway-label">
            <svg class="w-3.5 h-3.5 text-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>运行时间</span>
          </div>
          <div class="gateway-value">{{ formatUptime(gatewayInfo.uptime) }}</div>
        </div>

        <div class="gateway-item">
          <div class="gateway-label">
            <svg class="w-3.5 h-3.5 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <span>活跃连接</span>
          </div>
          <div class="gateway-value text-green">{{ gatewayInfo.connections }}</div>
        </div>

        <div class="gateway-item" v-if="gatewayInfo.tailscale.enabled">
          <div class="gateway-label">
            <svg class="w-3.5 h-3.5 text-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Tailscale</span>
          </div>
          <div class="gateway-value">
            <span class="tag tag-orange text-xs">{{ gatewayInfo.tailscale.mode }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.gateway-card {
  height: 100%;
}

.gateway-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}

.gateway-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px;
  background: var(--bg-body);
  border-radius: 6px;
  border: 1px solid var(--border-light);
  transition: all 0.2s ease;
}

.gateway-item:hover {
  border-color: var(--border-default);
  transform: translateY(-1px);
}

.gateway-label {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 9px;
  font-weight: 600;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.gateway-value {
  font-size: 11px;
  font-weight: 600;
  color: var(--text-primary);
  font-family: 'Monaco', 'Menlo', monospace;
}
</style>
