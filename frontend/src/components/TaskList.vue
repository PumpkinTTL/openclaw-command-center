<script setup lang="ts">
import type { Task } from '@/stores/system'

defineProps<{
  tasks: Task[]
}>()

const statusMap: Record<string, { tag: string; dot: string; label: string }> = {
  running: { tag: 'tag-green', dot: 'var(--color-success)', label: '运行中' },
  pending: { tag: 'tag-orange', dot: 'var(--color-warning)', label: '等待' },
  completed: { tag: 'tag-blue', dot: 'var(--color-primary)', label: '完成' },
  failed: { tag: 'tag-red', dot: 'var(--color-danger)', label: '失败' }
}
</script>

<template>
  <div class="card">
    <div class="card-header">
      <div class="flex items-center gap-3">
        <div class="icon-box" style="background: rgba(99, 102, 241, 0.1); color: var(--primary);">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-lg">任务</h3>
          <p class="text-sm text-secondary">最近执行的任务</p>
        </div>
      </div>
      <router-link to="/tasks" class="text-sm text-blue hover:underline font-medium">查看全部</router-link>
    </div>

    <div class="card-body" style="padding: 0;">
      <div
        v-for="(task, index) in tasks.slice(0, 5)"
        :key="task.id"
        class="list-item"
        :style="{ borderTop: index > 0 ? '1px solid var(--border-light)' : 'none' }"
      >
        <div class="flex items-center gap-3 flex-1 min-w-0">
          <span class="w-2 h-2 rounded-full flex-shrink-0" :style="{ background: statusMap[task.status].dot }"></span>
          <span class="text-sm font-medium truncate">{{ task.name }}</span>
        </div>

        <div class="flex items-center gap-3 flex-shrink-0">
          <div class="w-24">
            <div class="progress">
              <div class="progress-fill" :style="{ width: `${task.progress}%` }"></div>
            </div>
          </div>
          <span class="tag text-xs" :class="statusMap[task.status].tag">
            {{ statusMap[task.status].label }}
          </span>
        </div>
      </div>

      <div v-if="!tasks.length" class="empty-state" style="padding: 48px 24px;">
        <div class="empty-icon">
          <svg class="w-8 h-8 text-tertiary" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="1.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
          </svg>
        </div>
        <p class="text-tertiary mt-3">暂无任务</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.empty-state {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-icon {
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: rgba(99, 102, 241, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
