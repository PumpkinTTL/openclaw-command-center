<script setup lang="ts">
import { ref } from 'vue'

const showPrimarySelector = ref(false)
const showFallbackSelector = ref(false)

const availableModels = [
  { provider: 'anthropic', model: 'claude-opus-4-6', displayName: 'Claude Opus 4-6' },
  { provider: 'anthropic', model: 'claude-sonnet-4.5', displayName: 'Claude Sonnet 4.5' },
  { provider: 'google', model: 'gemini-3.1-pro', displayName: 'Gemini 3.1 Pro' },
  { provider: 'google', model: 'gemini-2.0-flash', displayName: 'Gemini 2.0 Flash' },
  { provider: 'openai', model: 'gpt-4-turbo', displayName: 'GPT-4 Turbo' },
  { provider: 'openai', model: 'gpt-4o', displayName: 'GPT-4o' }
]

const modelConfig = ref({
  primary: {
    provider: 'anthropic',
    model: 'claude-opus-4-6',
    displayName: 'Claude Opus 4-6',
    status: 'active',
    tokensUsed: 1247893,
    cost: 24.56
  },
  fallback: {
    provider: 'google',
    model: 'gemini-3.1-pro',
    displayName: 'Gemini 3.1 Pro',
    status: 'standby'
  },
  stats: {
    totalRequests: 3421,
    avgLatency: 1.2,
    successRate: 99.8
  }
})

const formatTokens = (tokens: number) => {
  if (tokens >= 1000000) return `${(tokens / 1000000).toFixed(1)}M`
  if (tokens >= 1000) return `${(tokens / 1000).toFixed(1)}K`
  return tokens.toString()
}

const togglePrimarySelector = () => {
  showPrimarySelector.value = !showPrimarySelector.value
  showFallbackSelector.value = false
}

const toggleFallbackSelector = () => {
  showFallbackSelector.value = !showFallbackSelector.value
  showPrimarySelector.value = false
}

const selectPrimaryModel = (model: any) => {
  modelConfig.value.primary = {
    ...model,
    status: 'active',
    tokensUsed: modelConfig.value.primary.tokensUsed,
    cost: modelConfig.value.primary.cost
  }
  showPrimarySelector.value = false
}

const selectFallbackModel = (model: any) => {
  modelConfig.value.fallback = {
    ...model,
    status: 'standby'
  }
  showFallbackSelector.value = false
}
</script>

<template>
  <div class="card model-card">
    <div class="card-header">
      <div class="flex items-center gap-2">
        <div class="icon-box icon-box-sm" style="background: rgba(236, 72, 153, 0.1); color: #ec4899;">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-base">AI 模型配置</h3>
          <p class="text-xs text-tertiary">主模型 + 回退策略</p>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm text-xs">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        配置
      </button>
    </div>

    <div class="card-body">
      <!-- 主模型 -->
      <div class="model-section clickable" style="position: relative;">
        <div class="model-header">
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4 text-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
            <span class="text-xs font-semibold text-secondary">主模型</span>
          </div>
          <div class="flex items-center gap-2" style="position: relative;">
            <span class="tag tag-green text-xs">
              <span class="status-dot online"></span>
              活跃
            </span>
            <button @click="togglePrimarySelector" class="model-select-btn" :class="{ 'active': showPrimarySelector }" title="选择主模型">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
              </svg>
            </button>
            
            <!-- 主模型选择器 - 从按钮弹出 -->
            <div v-if="showPrimarySelector" class="model-selector-popup">
              <div
                v-for="model in availableModels"
                :key="`${model.provider}-${model.model}`"
                @click="selectPrimaryModel(model)"
                class="selector-item"
                :class="{ 'selected': model.model === modelConfig.primary.model }"
              >
                <div class="selector-name">{{ model.displayName }}</div>
                <div class="selector-id">{{ model.provider }}/{{ model.model }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="model-info">
          <div class="model-name">{{ modelConfig.primary.displayName }}</div>
          <div class="model-id">{{ modelConfig.primary.provider }}/{{ modelConfig.primary.model }}</div>
        </div>
        
        <div class="model-stats">
          <div class="stat-item-sm">
            <span class="stat-label-sm">Token 消耗</span>
            <span class="stat-value-sm text-primary">{{ formatTokens(modelConfig.primary.tokensUsed) }}</span>
          </div>
          <div class="stat-item-sm">
            <span class="stat-label-sm">成本</span>
            <span class="stat-value-sm text-orange">${{ modelConfig.primary.cost.toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- 回退模型 -->
      <div class="model-section fallback clickable" style="position: relative;">
        <div class="model-header">
          <div class="flex items-center gap-2">
            <svg class="w-4 h-4 text-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span class="text-xs font-semibold text-secondary">回退模型</span>
          </div>
          <div class="flex items-center gap-2" style="position: relative;">
            <span class="tag tag-gray text-xs">待命</span>
            <button @click="toggleFallbackSelector" class="model-select-btn" :class="{ 'active': showFallbackSelector }" title="选择回退模型">
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
              </svg>
            </button>
            
            <!-- 回退模型选择器 - 从按钮弹出 -->
            <div v-if="showFallbackSelector" class="model-selector-popup">
              <div
                v-for="model in availableModels"
                :key="`${model.provider}-${model.model}`"
                @click="selectFallbackModel(model)"
                class="selector-item"
                :class="{ 'selected': model.model === modelConfig.fallback.model }"
              >
                <div class="selector-name">{{ model.displayName }}</div>
                <div class="selector-id">{{ model.provider }}/{{ model.model }}</div>
              </div>
            </div>
          </div>
        </div>
        <div class="model-info">
          <div class="model-name">{{ modelConfig.fallback.displayName }}</div>
          <div class="model-id">{{ modelConfig.fallback.provider }}/{{ modelConfig.fallback.model }}</div>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
.model-card {
  height: 100%;
}

.model-section {
  padding: 8px;
  background: transparent;
  border-radius: 6px;
  border: 1px solid transparent;
  margin-bottom: 8px;
  transition: all 0.2s ease;
}

.model-section.clickable {
  cursor: pointer;
}

.model-section:hover {
  background: var(--bg-body);
  border-color: var(--border-light);
}

.model-section.fallback {
  opacity: 0.8;
}

.model-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 6px;
}

.model-info {
  margin-bottom: 6px;
}

.model-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.model-id {
  font-size: 9px;
  color: var(--text-tertiary);
  font-family: 'Monaco', 'Menlo', monospace;
}

.model-stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  padding-top: 6px;
  border-top: 1px solid var(--border-light);
}

.stat-item-sm {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.stat-label-sm {
  font-size: 8px;
  color: var(--text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.3px;
  font-weight: 600;
}

.stat-value-sm {
  font-size: 13px;
  font-weight: 700;
}

.model-select-btn {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background: var(--bg-body);
  border: 1px solid var(--border-light);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-tertiary);
  transition: all 0.2s ease;
  cursor: pointer;
}

.model-select-btn:hover {
  background: var(--bg-card);
  border-color: var(--border-default);
  color: var(--text-secondary);
}

.model-select-btn.active {
  background: var(--primary);
  border-color: var(--primary);
  color: white;
}

.model-selector-popup {
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 200px;
  z-index: 1000;
  background: white;
  border: 1px solid #e2e8f0;
  max-height: 260px;
  overflow-y: auto;
}

.selector-item {
  padding: 8px 12px;
  background: transparent;
  cursor: pointer;
  transition: background 0.15s ease;
}

.selector-item:hover {
  background: #f8fafc;
}

.selector-item.selected {
  background: #eff6ff;
}

.selector-item.selected .selector-name {
  color: #3b82f6;
}

.selector-name {
  font-size: 12px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 2px;
}

.selector-id {
  font-size: 9px;
  color: #94a3b8;
  font-family: 'Monaco', 'Menlo', monospace;
}
</style>
