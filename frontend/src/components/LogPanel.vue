<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

interface LogEntry {
  id: string
  timestamp: number
  level: 'info' | 'success' | 'warn' | 'error'
  message: string
  source?: string
}

const container = ref<HTMLElement>()
const isPaused = ref(false)
const selectedLevel = ref<string>('all')

// 虚拟日志数据
const logs = ref<LogEntry[]>([
  {
    id: '1',
    timestamp: Date.now() - 2 * 60 * 1000,
    level: 'success',
    message: '定时任务 "AI新闻早报" 执行成功，耗时 3分28秒',
    source: 'Research'
  },
  {
    id: '2',
    timestamp: Date.now() - 5 * 60 * 1000,
    level: 'info',
    message: '专家 Code 已连接到系统，使用模型 Claude Opus 4-6',
    source: 'Code'
  },
  {
    id: '3',
    timestamp: Date.now() - 8 * 60 * 1000,
    level: 'success',
    message: '定时任务 "GitHub趋势监控" 执行成功，发现 12 个热门项目',
    source: 'Code'
  },
  {
    id: '4',
    timestamp: Date.now() - 12 * 60 * 1000,
    level: 'warn',
    message: 'WhatsApp 通道响应延迟 2.3s，建议检查网络连接',
    source: 'Gateway'
  },
  {
    id: '5',
    timestamp: Date.now() - 15 * 60 * 1000,
    level: 'info',
    message: '系统启动完成，加载 8 个专家，4 个定时任务',
    source: 'System'
  },
  {
    id: '6',
    timestamp: Date.now() - 18 * 60 * 1000,
    level: 'success',
    message: '专家 Data 完成 BTC/ETH 链上数据分析',
    source: 'Data'
  },
  {
    id: '7',
    timestamp: Date.now() - 22 * 60 * 1000,
    level: 'error',
    message: '定时任务 "小红书AI笔记总结" 执行失败，API 限流',
    source: 'Creative'
  },
  {
    id: '8',
    timestamp: Date.now() - 25 * 60 * 1000,
    level: 'info',
    message: 'Telegram 通道收到新消息，来自用户 @developer',
    source: 'Gateway'
  },
  {
    id: '9',
    timestamp: Date.now() - 30 * 60 * 1000,
    level: 'info',
    message: '内存使用率检查：12.8GB / 32GB (40%)',
    source: 'System'
  },
  {
    id: '10',
    timestamp: Date.now() - 35 * 60 * 1000,
    level: 'success',
    message: '安全扫描完成，未发现安全威胁',
    source: 'Security'
  }
])

// 统计数据
const stats = computed(() => {
  const total = logs.value.length
  const success = logs.value.filter(l => l.level === 'success').length
  const errors = logs.value.filter(l => l.level === 'error').length
  const warnings = logs.value.filter(l => l.level === 'warn').length
  return { total, success, errors, warnings }
})

// 过滤日志
const filteredLogs = computed(() => {
  if (selectedLevel.value === 'all') return logs.value
  return logs.value.filter(log => log.level === selectedLevel.value)
})

// 模拟实时日志
let logInterval: number
onMounted(() => {
  logInterval = setInterval(() => {
    if (isPaused.value) return
    
    const messages = [
      { level: 'info', message: '系统健康检查通过', source: 'System' },
      { level: 'success', message: '专家响应正常', source: 'Gateway' },
      { level: 'info', message: '网络连接稳定', source: 'Gateway' },
      { level: 'info', message: '任务队列处理中', source: 'System' }
    ]
    const msg = messages[Math.floor(Math.random() * messages.length)]
    const newLog: LogEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      level: msg.level as any,
      message: msg.message,
      source: msg.source
    }
    logs.value.unshift(newLog)
    if (logs.value.length > 100) {
      logs.value.pop()
    }
  }, 15000)
})

onUnmounted(() => {
  clearInterval(logInterval)
})

const clearLogs = () => {
  logs.value = []
}

const togglePause = () => {
  isPaused.value = !isPaused.value
}

const levelLabels = {
  info: 'INFO',
  success: 'SUCCESS',
  warn: 'WARN',
  error: 'ERROR'
}

const formatTime = (timestamp: number) => {
  return new Date(timestamp).toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit', 
    second: '2-digit' 
  })
}
</script>

<template>
  <div class="card log-panel">
    <div class="card-header console-header">
      <div class="flex items-center gap-3">
        <div class="console-indicator">
          <span class="indicator-dot red"></span>
          <span class="indicator-dot yellow"></span>
          <span class="indicator-dot green"></span>
        </div>
        <div class="console-title">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>OpenClaw Console</span>
        </div>
      </div>
      
      <div class="console-stats">
        <div class="stat-item">
          <span class="stat-label">总计</span>
          <span class="stat-value">{{ stats.total }}</span>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item success">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          <span class="stat-value">{{ stats.success }}</span>
        </div>
        <div class="stat-item error" v-if="stats.errors > 0">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
          <span class="stat-value">{{ stats.errors }}</span>
        </div>
        <div class="stat-item warning" v-if="stats.warnings > 0">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
          </svg>
          <span class="stat-value">{{ stats.warnings }}</span>
        </div>
      </div>

      <div class="console-actions">
        <div class="filter-group">
          <button 
            class="filter-btn" 
            :class="{ active: selectedLevel === 'all' }"
            @click="selectedLevel = 'all'"
          >
            全部
          </button>
          <button 
            class="filter-btn" 
            :class="{ active: selectedLevel === 'error' }"
            @click="selectedLevel = 'error'"
          >
            错误
          </button>
          <button 
            class="filter-btn" 
            :class="{ active: selectedLevel === 'warn' }"
            @click="selectedLevel = 'warn'"
          >
            警告
          </button>
        </div>
        <div class="action-divider"></div>
        <button class="console-btn" :class="{ active: isPaused }" @click="togglePause" :title="isPaused ? '继续' : '暂停'">
          <svg v-if="!isPaused" class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <svg v-else class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <button class="console-btn" @click="clearLogs" title="清空日志">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>

    <div ref="container" class="log-content">
      <div
        v-for="log in filteredLogs.slice(0, 100)"
        :key="log.id"
        class="log-line"
        :class="`log-${log.level}`"
      >
        <span class="log-time">{{ formatTime(log.timestamp) }}</span>
        <span class="log-level">{{ levelLabels[log.level] }}</span>
        <span v-if="log.source" class="log-source">{{ log.source }}</span>
        <span class="log-separator">›</span>
        <span class="log-message">{{ log.message }}</span>
      </div>

      <div v-if="!filteredLogs.length" class="empty-state">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p class="mt-3 text-sm">{{ selectedLevel === 'all' ? '等待日志输出...' : '暂无此类日志' }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.log-panel {
  display: flex;
  flex-direction: column;
  height: 380px;
  overflow: hidden;
}

.console-header {
  background: transparent;
  border-bottom: 1px solid var(--border-light);
  padding: 12px 16px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 16px;
}

.console-indicator {
  display: flex;
  gap: 6px;
}

.indicator-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.indicator-dot.red {
  background: #ef4444;
}

.indicator-dot.yellow {
  background: #f59e0b;
}

.indicator-dot.green {
  background: #10b981;
  animation: pulse-dot 2s ease-in-out infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(0.95); }
}

.console-title {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 500;
  font-family: 'SF Mono', 'Monaco', monospace;
  letter-spacing: 0.3px;
}

.console-stats {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--text-tertiary);
  padding: 4px 8px;
  border-radius: 5px;
  background: var(--bg-body);
  border: 1px solid var(--border-light);
}

.stat-item.success {
  color: #10b981;
  background: rgba(16, 185, 129, 0.06);
  border-color: rgba(16, 185, 129, 0.12);
}

.stat-item.error {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.06);
  border-color: rgba(239, 68, 68, 0.12);
}

.stat-item.warning {
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.06);
  border-color: rgba(245, 158, 11, 0.12);
}

.stat-label {
  font-size: 10px;
  opacity: 0.7;
}

.stat-value {
  font-weight: 600;
  font-size: 11px;
}

.stat-divider {
  width: 1px;
  height: 14px;
  background: var(--border-light);
}

.console-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-group {
  display: flex;
  gap: 4px;
  padding: 2px;
  background: var(--bg-body);
  border-radius: 6px;
  border: 1px solid var(--border-light);
}

.filter-btn {
  padding: 4px 10px;
  font-size: 11px;
  font-weight: 500;
  color: var(--text-tertiary);
  background: transparent;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover {
  color: var(--text-secondary);
  background: rgba(0, 0, 0, 0.03);
}

.filter-btn.active {
  color: var(--primary);
  background: var(--bg-card);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}

.action-divider {
  width: 1px;
  height: 20px;
  background: var(--border-light);
}

.console-btn {
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-body);
  border: 1px solid var(--border-light);
  border-radius: 6px;
  color: var(--text-tertiary);
  cursor: pointer;
  transition: all 0.2s ease;
}

.console-btn:hover {
  background: var(--bg-card);
  border-color: var(--border-default);
  color: var(--text-secondary);
}

.console-btn.active {
  background: rgba(99, 102, 241, 0.1);
  border-color: rgba(99, 102, 241, 0.2);
  color: var(--primary);
}

.log-content {
  flex: 1;
  overflow-y: auto;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  min-height: 0;
  background: var(--bg-card);
  font-family: 'SF Mono', 'Monaco', 'Consolas', 'Courier New', monospace;
  font-size: 12px;
  line-height: 1.5;
}

.log-line {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 8px 16px;
  border-bottom: 1px solid var(--border-light);
  transition: all 0.15s ease;
  position: relative;
}

.log-line::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: currentColor;
  opacity: 0;
  transition: opacity 0.15s ease;
}

.log-line:hover {
  background: var(--bg-body);
}

.log-line:hover::before {
  opacity: 0.3;
}

.log-line.log-info {
  color: #60a5fa;
}

.log-line.log-success {
  color: #34d399;
}

.log-line.log-warn {
  color: #fbbf24;
}

.log-line.log-error {
  color: #f87171;
}

.log-time {
  color: var(--text-tertiary);
  flex-shrink: 0;
  min-width: 75px;
  font-size: 11px;
  opacity: 0.6;
}

.log-level {
  flex-shrink: 0;
  min-width: 70px;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  opacity: 0.9;
}

.log-source {
  flex-shrink: 0;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid;
  opacity: 0.85;
}

.log-line.log-info .log-source {
  background: rgba(96, 165, 250, 0.08);
  border-color: rgba(96, 165, 250, 0.2);
}

.log-line.log-success .log-source {
  background: rgba(52, 211, 153, 0.08);
  border-color: rgba(52, 211, 153, 0.2);
}

.log-line.log-warn .log-source {
  background: rgba(251, 191, 36, 0.08);
  border-color: rgba(251, 191, 36, 0.2);
}

.log-line.log-error .log-source {
  background: rgba(248, 113, 113, 0.08);
  border-color: rgba(248, 113, 113, 0.2);
}

.log-separator {
  color: var(--text-quaternary);
  flex-shrink: 0;
  font-size: 14px;
  opacity: 0.4;
}

.log-message {
  flex: 1;
  word-break: break-word;
  font-size: 12px;
  opacity: 0.85;
}

.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: var(--text-tertiary);
  min-height: 0;
}

/* 滚动条样式 */
.log-content::-webkit-scrollbar {
  width: 6px;
}

.log-content::-webkit-scrollbar-track {
  background: transparent;
}

.log-content::-webkit-scrollbar-thumb {
  background: var(--border-default);
  border-radius: 3px;
}

.log-content::-webkit-scrollbar-thumb:hover {
  background: var(--border-strong);
}

/* 亮色模式适配 */
@media (prefers-color-scheme: light) {
  .log-line {
    border-bottom-color: rgba(15, 23, 42, 0.06);
  }
  
  .log-line:hover {
    background: rgba(15, 23, 42, 0.02);
  }
  
  .log-line.log-info {
    color: #3b82f6;
  }
  
  .log-line.log-success {
    color: #10b981;
  }
  
  .log-line.log-warn {
    color: #f59e0b;
  }
  
  .log-line.log-error {
    color: #ef4444;
  }
  
  .log-time {
    color: #64748b;
  }
  
  .log-line.log-info .log-source {
    color: #3b82f6;
    background: rgba(59, 130, 246, 0.08);
    border-color: rgba(59, 130, 246, 0.15);
  }
  
  .log-line.log-success .log-source {
    color: #10b981;
    background: rgba(16, 185, 129, 0.08);
    border-color: rgba(16, 185, 129, 0.15);
  }
  
  .log-line.log-warn .log-source {
    color: #f59e0b;
    background: rgba(245, 158, 11, 0.08);
    border-color: rgba(245, 158, 11, 0.15);
  }
  
  .log-line.log-error .log-source {
    color: #ef4444;
    background: rgba(239, 68, 68, 0.08);
    border-color: rgba(239, 68, 68, 0.15);
  }
  
  .log-separator {
    color: #cbd5e1;
  }
  
  .empty-state {
    color: #94a3b8;
  }
  
  .log-content::-webkit-scrollbar-thumb {
    background: #cbd5e1;
  }
  
  .log-content::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
  }
}
</style>
