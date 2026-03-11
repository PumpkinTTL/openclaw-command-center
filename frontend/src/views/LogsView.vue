<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSystemStore, type LogEntry } from '@/stores/system'
import StatCard from '../components/StatCard.vue'

const store = useSystemStore()
const filter = ref('all')
const search = ref('')

const filteredLogs = computed(() => {
  let logs = store.logs

  if (filter.value !== 'all') {
    logs = logs.filter((l: LogEntry) => l.level === filter.value)
  }

  if (search.value) {
    const q = search.value.toLowerCase()
    logs = logs.filter((l: LogEntry) => l.message.toLowerCase().includes(q) || l.level.toLowerCase().includes(q))
  }

  return logs
})

const counts = computed(() => ({
  all: store.logs.length,
  info: store.logs.filter((l: LogEntry) => l.level === 'info').length,
  warn: store.logs.filter((l: LogEntry) => l.level === 'warn').length,
  error: store.logs.filter((l: LogEntry) => l.level === 'error').length,
}))

const levelMap: Record<string, { tag: string; label: string; icon: string }> = {
  info: { tag: 'tag-blue', label: '信息', icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  warn: { tag: 'tag-orange', label: '警告', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
  error: { tag: 'tag-red', label: '错误', icon: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
}
</script>

<template>
  <div class="fade-in">
    <!-- 统计卡片 -->
    <div class="grid grid-cols-4 gap-5 mb-6">
      <StatCard
        title="总日志"
        :value="store.logs.length"
        icon="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        type="primary"
      />
      <StatCard
        title="信息"
        :value="counts.info"
        icon="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        type="warning"
      />
      <StatCard
        title="警告"
        :value="counts.warn"
        icon="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
        type="warning"
        trend="down"
        trendValue="-2"
      />
      <StatCard
        title="错误"
        :value="counts.error"
        icon="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        type="danger"
        trend="down"
        trendValue="-1"
      />
    </div>

    <!-- 过滤器和日志列表 -->
    <div class="grid grid-cols-4 gap-5">
      <!-- 过滤器列 -->
      <div class="space-y-4">
        <div class="card">
          <div class="card-header">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <h4 class="font-medium text-sm">筛选级别</h4>
            </div>
          </div>
          <div class="card-body-sm space-y-2">
            <button
              v-for="level in ['all', 'info', 'warn', 'error']"
              :key="level"
              @click="filter = level"
              class="w-full p-3 rounded-lg text-left transition-all"
              :class="filter === level ? 'bg-primary/10 border-2 border-primary' : 'hover:bg-body border-2 border-transparent'"
              :style="filter === level ? 'border-color: var(--primary);' : ''"
            >
              <div class="flex items-center justify-between">
                <span class="text-sm font-medium">{{ level === 'all' ? '全部' : level === 'info' ? '信息' : level === 'warn' ? '警告' : '错误' }}</span>
                <span class="tag text-xs" :class="level === 'all' ? 'tag-gray' : level === 'info' ? 'tag-blue' : level === 'warn' ? 'tag-orange' : 'tag-red'">
                  {{ counts[level] }}
                </span>
              </div>
            </button>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div class="flex items-center gap-2">
              <svg class="w-4 h-4 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h4 class="font-medium text-sm">搜索</h4>
            </div>
          </div>
          <div class="card-body-sm">
            <div class="relative">
              <svg class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                v-model="search"
                type="text"
                placeholder="搜索日志..."
                class="input pl-9"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- 日志列表 -->
      <div class="col-span-3 card">
        <div class="card-header">
          <div class="flex items-center gap-3">
            <div class="icon-box" style="background: rgba(59, 130, 246, 0.1); color: var(--info);">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h3 class="font-semibold">日志记录</h3>
              <p class="text-sm text-secondary">{{ filteredLogs.length }} 条显示</p>
            </div>
          </div>
          <button class="btn btn-ghost">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            导出
          </button>
        </div>

        <div class="divide-y max-h-[500px] overflow-y-auto">
          <div
            v-for="log in filteredLogs"
            :key="log.id"
            class="list-item hover:bg-body cursor-pointer px-5 py-3"
          >
            <span class="text-xs text-tertiary font-mono shrink-0 min-w-[110px]">
              {{ new Date(log.timestamp).toLocaleString('zh-CN', {
                month: 'short',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              }) }}
            </span>
            <span class="tag shrink-0 text-xs" :class="levelMap[log.level].tag">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" :d="levelMap[log.level].icon" />
              </svg>
              {{ levelMap[log.level].label }}
            </span>
            <p class="text-sm text-secondary font-mono flex-1 break-all">{{ log.message }}</p>
          </div>

          <!-- 空状态 -->
          <div v-if="!filteredLogs.length" class="p-12 text-center">
            <div class="inline-flex flex-col items-center">
              <div class="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style="background: rgba(59, 130, 246, 0.05);">
                <svg class="w-8 h-8 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 class="font-medium mb-2">未找到日志</h3>
              <p class="text-sm text-tertiary">尝试调整过滤条件</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
