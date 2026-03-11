<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useSystemStore, type Task } from '@/stores/system'
import StatCard from '../components/StatCard.vue'

const store = useSystemStore()

onMounted(() => store.fetchTasks())

const statusMap: Record<string, { tag: string; dot: string; label: string; icon: string }> = {
  running: { tag: 'tag-green', dot: 'var(--success)', label: '运行中', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
  pending: { tag: 'tag-orange', dot: 'var(--warning)', label: '等待中', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
  completed: { tag: 'tag-blue', dot: 'var(--primary)', label: '已完成', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  failed: { tag: 'tag-red', dot: 'var(--danger)', label: '已失败', icon: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' }
}

const completedCount = computed(() => store.tasks.filter((t: Task) => t.status === 'completed').length)
const failedCount = computed(() => store.tasks.filter((t: Task) => t.status === 'failed').length)
const successRate = computed(() => {
  if (!store.tasks.length) return 0
  return (completedCount.value / store.tasks.length * 100).toFixed(0)
})
</script>

<template>
  <div class="fade-in">
    <!-- 统计卡片 -->
    <div class="grid grid-cols-4 gap-5 mb-6">
      <StatCard
        title="任务总数"
        :value="store.tasks.length"
        icon="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        type="primary"
        trend="up"
        trendValue="+5"
      />
      <StatCard
        title="运行中"
        :value="store.runningTasks.length"
        icon="M13 10V3L4 14h7v7l9-11h-7z"
        type="success"
        trend="up"
        trendValue="+2"
      />
      <StatCard
        title="已完成"
        :value="completedCount"
        :subtitle="`成功率 ${successRate}%`"
        icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        type="warning"
      />
      <StatCard
        title="失败"
        :value="failedCount"
        icon="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        type="danger"
        trend="down"
        trendValue="-1"
      />
    </div>

    <!-- 任务列表 -->
    <div class="card">
      <div class="card-header">
        <div class="flex items-center gap-3">
          <div class="icon-box" style="background: rgba(16, 185, 129, 0.1); color: var(--success);">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-lg">任务列表</h3>
            <p class="text-sm text-secondary">管理和监控所有任务</p>
          </div>
        </div>
        <button class="btn btn-primary">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          新建任务
        </button>
      </div>

      <div class="divide-y">
        <div
          v-for="task in store.tasks"
          :key="task.id"
          class="list-item justify-between hover:bg-body cursor-pointer px-5 py-4"
        >
          <div class="flex items-center gap-4">
            <div class="avatar avatar-sm" :style="{ background: statusMap[task.status].dot }">
              <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h4 class="font-medium text-sm">{{ task.name }}</h4>
              <p class="text-xs text-tertiary font-mono">{{ task.id }}</p>
            </div>
          </div>

          <div class="flex items-center gap-5">
            <div class="w-32">
              <div class="flex items-center justify-between text-xs mb-2">
                <span class="text-secondary">进度</span>
                <span class="text-primary font-medium">{{ task.progress }}%</span>
              </div>
              <div class="progress">
                <div
                  class="progress-fill"
                  :class="{ green: task.status === 'completed', blue: task.status === 'running', orange: task.status === 'pending' }"
                  :style="{ width: `${task.progress}%` }"
                ></div>
              </div>
            </div>

            <span class="tag text-xs" :class="statusMap[task.status].tag">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" :d="statusMap[task.status].icon" />
              </svg>
              <span v-if="task.status === 'running'" class="status-dot online"></span>
              {{ statusMap[task.status].label }}
            </span>

            <div class="flex items-center gap-1">
              <button class="btn btn-ghost btn-icon">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
              <button class="btn btn-ghost btn-icon">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button class="btn btn-ghost btn-icon text-red hover:text-red">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-if="!store.tasks.length" class="p-12 text-center">
          <div class="inline-flex flex-col items-center">
            <div class="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style="background: rgba(16, 185, 129, 0.05);">
              <svg class="w-8 h-8 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 class="font-medium mb-2">暂无任务</h3>
            <p class="text-sm text-tertiary">创建您的第一个任务开始工作</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
