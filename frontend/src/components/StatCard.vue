<script setup lang="ts">
interface Props {
  title: string
  value: string | number
  subtitle?: string
  icon?: string
  trend?: 'up' | 'down'
  trendValue?: string
  type?: 'primary' | 'success' | 'warning' | 'danger'
}

const props = withDefaults(defineProps<Props>(), {
  type: 'primary'
})

const typeConfig = {
  primary: { icon: 'stat-icon-primary', trend: 'text-blue' },
  success: { icon: 'stat-icon-success', trend: 'text-green' },
  warning: { icon: 'stat-icon-warning', trend: 'text-orange' },
  danger: { icon: 'stat-icon-danger', trend: 'text-red' }
}
</script>

<template>
  <div class="stat-card">
    <div class="flex items-start justify-between gap-4">
      <div class="flex-1 min-w-0">
        <p class="text-sm text-secondary font-medium mb-2">{{ title }}</p>
        <p class="text-3xl font-bold text-primary mb-2">{{ value }}</p>
        <div class="flex items-center gap-2 flex-wrap">
          <span v-if="subtitle" class="text-xs text-tertiary">{{ subtitle }}</span>
          <span v-if="trend && trendValue" class="stat-trend" :class="trend">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" :d="trend === 'up' ? 'M5 10l7-7m0 0l7 7m-7-7v18' : 'M19 14l-7 7m0 0l-7-7m7 7V6'" />
            </svg>
            {{ trendValue }}
          </span>
        </div>
      </div>

      <div v-if="icon" class="stat-icon-wrap" :class="typeConfig[props.type].icon">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" :d="icon" />
        </svg>
      </div>
    </div>
  </div>
</template>
