<script setup lang="ts">
import { computed } from 'vue'
import { useSystemStore, type Task } from '@/stores/system'
import StatCard from '../components/StatCard.vue'

const store = useSystemStore()

const completedCount = computed(() => store.tasks.filter((t: Task) => t.status === 'completed').length)
const failedCount = computed(() => store.tasks.filter((t: Task) => t.status === 'failed').length)
const avgProgress = computed(() => {
  if (!store.runningTasks.length) return 0
  return store.runningTasks.reduce((sum: number, t: Task) => sum + t.progress, 0) / store.runningTasks.length
})
</script>

<template>
  <div class="fade-in">
    <!-- 统计卡片 -->
    <div class="grid grid-cols-4 gap-5 mb-6">
      <StatCard
        title="活跃任务"
        :value="store.runningTasks.length"
        :subtitle="`总计 ${store.tasks.length} 个`"
        icon="M13 10V3L4 14h7v7l9-11h-7z"
        type="primary"
        trend="up"
        trendValue="+2"
      />
      <StatCard
        title="平均进度"
        :value="`${avgProgress.toFixed(0)}%`"
        icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        type="success"
        trend="up"
        trendValue="+5%"
      />
      <StatCard
        title="已完成"
        :value="completedCount"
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

    <!-- 战场网格 -->
    <div class="card">
      <div class="card-header">
        <div class="flex items-center gap-3">
          <div class="icon-box" style="background: rgba(236, 72, 153, 0.1); color: #ec4899;">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <div>
            <h3 class="font-semibold text-lg">活跃任务监控</h3>
            <p class="text-sm text-secondary">实时追踪所有运行中的任务</p>
          </div>
        </div>
        <span class="tag tag-blue">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          {{ store.runningTasks.length }} 个运行中
        </span>
      </div>

      <div class="card-body">
        <div v-if="store.runningTasks.length" class="grid grid-cols-3 gap-5">
          <div
            v-for="task in store.runningTasks"
            :key="task.id"
            class="card hover:border-primary cursor-pointer transition-colors"
          >
            <div class="card-header">
              <div class="flex items-center gap-3">
                <div class="avatar avatar-sm" style="background: linear-gradient(135deg, #ec4899, #8b5cf6);">
                  <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-medium text-sm">{{ task.name }}</h3>
                  <p class="text-xs text-tertiary font-mono">{{ task.id }}</p>
                </div>
              </div>
              <span class="tag tag-green text-xs">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span class="status-dot online"></span>
                运行中
              </span>
            </div>

            <div class="card-body-sm space-y-4">
              <div>
                <div class="flex items-center justify-between text-xs mb-2">
                  <span class="text-secondary">执行进度</span>
                  <span class="text-primary font-medium">{{ task.progress }}%</span>
                </div>
                <div class="progress">
                  <div class="progress-fill" style="background: linear-gradient(90deg, #ec4899, #8b5cf6);" :style="{ width: `${task.progress}%` }"></div>
                </div>
              </div>

              <div class="grid grid-cols-2 gap-4 pt-2 divider">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p class="text-xs text-secondary">开始时间</p>
                    <p class="text-xs text-primary font-medium">{{ new Date(task.createdAt).toLocaleTimeString('zh-CN') }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <p class="text-xs text-secondary">状态</p>
                    <p class="text-xs text-green font-medium">运行中</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-else class="py-12 text-center">
          <div class="inline-flex flex-col items-center">
            <div class="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style="background: rgba(236, 72, 153, 0.05);">
              <svg class="w-8 h-8 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="font-medium mb-2">暂无活跃任务</h3>
            <p class="text-sm text-tertiary">启动任务后可查看实时监控</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
