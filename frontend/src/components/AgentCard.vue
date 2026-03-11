<script setup lang="ts">
import type { Agent } from "@/stores/system";

const props = defineProps<{
  agent: Agent;
}>();

const statusMap: Record<string, { tag: string; label: string }> = {
  active: { tag: "tag-green", label: "活跃" },
  idle: { tag: "tag-gray", label: "空闲" },
  error: { tag: "tag-red", label: "错误" },
};
</script>

<template>
  <div class="card agent-card">
    <div class="card-header">
      <div class="flex items-center gap-3 flex-1 min-w-0">
        <div class="avatar avatar-md">{{ props.agent.name.charAt(0) }}</div>
        <div class="flex-1 min-w-0">
          <h3 class="font-medium text-sm truncate">{{ props.agent.name }}</h3>
          <p class="text-xs text-tertiary font-mono truncate">
            {{ props.agent.id }}
          </p>
        </div>
      </div>
      <span
        class="tag flex-shrink-0"
        :class="statusMap[props.agent.status].tag"
      >
        {{ statusMap[props.agent.status].label }}
      </span>
    </div>

    <div class="card-body-sm">
      <div class="metric-group">
        <div class="metric-item">
          <div class="flex items-center justify-between text-xs mb-2">
            <span class="text-secondary">CPU</span>
            <span class="text-primary font-medium"
              >{{ props.agent.cpu.toFixed(1) }}%</span
            >
          </div>
          <div class="progress">
            <div
              class="progress-fill"
              :style="{ width: `${props.agent.cpu}%` }"
            ></div>
          </div>
        </div>

        <div class="metric-item">
          <div class="flex items-center justify-between text-xs mb-2">
            <span class="text-secondary">内存</span>
            <span class="text-green font-medium"
              >{{ props.agent.memory.toFixed(1) }}%</span
            >
          </div>
          <div class="progress">
            <div
              class="progress-fill green"
              :style="{ width: `${props.agent.memory}%` }"
            ></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.agent-card {
  transition: all 0.2s ease;
}

.agent-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.metric-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.metric-item {
  display: flex;
  flex-direction: column;
}
</style>
