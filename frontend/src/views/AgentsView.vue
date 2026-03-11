<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useSystemStore } from '@/stores/system'
import type { Agent } from '@/stores/system'
import StatCard from '../components/StatCard.vue'

const store = useSystemStore()

onMounted(() => store.fetchAgents())

const avgCpu = computed(() => {
  if (!store.agents.length) return 0
  return store.agents.reduce((s: number, a: Agent) => s + a.cpu, 0) / store.agents.length
})

const avgMem = computed(() => {
  if (!store.agents.length) return 0
  return store.agents.reduce((s: number, a: Agent) => s + a.memory, 0) / store.agents.length
})

const statusMap: Record<string, { tag: string; label: string; icon: string }> = {
  active: { tag: 'tag-green', label: '活跃', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  idle: { tag: 'tag-gray', label: '空闲', icon: 'M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  error: { tag: 'tag-red', label: '错误', icon: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
}
</script>

<template>
  <div class="fade-in">
    <!-- 统计卡片 -->
    <div class="grid grid-cols-4 gap-6 mb-8">
      <StatCard
        title="代理总数"
        :value="store.agents.length"
        icon="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        type="primary"
        trend="up"
        trendValue="+3"
      />
      <StatCard
        title="活跃代理"
        :value="store.activeAgents.length"
        :subtitle="`占比 ${store.agents.length ? ((store.activeAgents.length / store.agents.length) * 100).toFixed(0) : 0}%`"
        icon="M13 10V3L4 14h7v7l9-11h-7z"
        type="success"
        trend="up"
        trendValue="+2"
      />
      <StatCard
        title="平均 CPU"
        :value="`${avgCpu.toFixed(1)}%`"
        icon="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6h12a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        type="warning"
        trend="down"
        trendValue="-1.2%"
      />
      <StatCard
        title="平均内存"
        :value="`${avgMem.toFixed(1)}%`"
        icon="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 01-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        type="danger"
        trend="down"
        trendValue="-0.8%"
      />
    </div>

    <!-- 代理列表 -->
    <div class="card">
      <div class="card-header">
        <div class="flex items-center gap-3">
          <div class="icon-box" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-lg">代理列表</h3>
            <p class="text-sm text-secondary">实时监控所有 AI 代理状态</p>
          </div>
        </div>
        <span class="tag tag-gray">{{ store.agents.length }} 个</span>
      </div>

      <div class="card-body">
        <div v-if="store.agents.length" class="grid grid-cols-3 gap-5">
          <div
            v-for="agent in store.agents"
            :key="agent.id"
            class="card hover:border-primary cursor-pointer transition-colors"
          >
            <div class="card-header">
              <div class="flex items-center gap-3">
                <div class="avatar avatar-lg avatar-gradient">
                  <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-medium text-sm">{{ agent.name }}</h3>
                  <p class="text-xs text-tertiary font-mono">{{ agent.id }}</p>
                </div>
              </div>
              <span class="tag text-xs" :class="statusMap[agent.status].tag">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" :d="statusMap[agent.status].icon" />
                </svg>
                <span v-if="agent.status === 'active'" class="status-dot online"></span>
                {{ statusMap[agent.status].label }}
              </span>
            </div>

            <div class="card-body-sm space-y-4">
              <div>
                <div class="flex items-center justify-between text-xs mb-2">
                  <span class="text-secondary">CPU 使用率</span>
                  <span class="text-primary font-medium">{{ agent.cpu.toFixed(1) }}%</span>
                </div>
                <div class="progress">
                  <div class="progress-fill" :style="{ width: `${agent.cpu}%` }"></div>
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between text-xs mb-2">
                  <span class="text-secondary">内存使用率</span>
                  <span class="text-green font-medium">{{ agent.memory.toFixed(1) }}%</span>
                </div>
                <div class="progress">
                  <div class="progress-fill green" :style="{ width: `${agent.memory}%` }"></div>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4 pt-3" style="border-top: 1px solid var(--border-light);">
                <div>
                  <p class="text-xs text-secondary mb-1">运行时间</p>
                  <p class="text-sm text-primary font-medium">{{ Math.floor(Math.random() * 24) }} 小时</p>
                </div>
                <div>
                  <p class="text-xs text-secondary mb-1">任务数</p>
                  <p class="text-sm text-primary font-medium">{{ Math.floor(Math.random() * 10) + 1 }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else class="py-12 text-center">
          <div class="inline-flex flex-col items-center">
            <div class="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style="background: rgba(99, 102, 241, 0.05);">
              <svg class="w-8 h-8 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 class="font-medium mb-2">暂无代理连接</h3>
            <p class="text-sm text-tertiary">代理连接后会显示在这里</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
