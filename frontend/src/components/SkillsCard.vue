<script setup lang="ts">
import { ref } from 'vue'

interface Skill {
  id: string
  name: string
  category: 'bundled' | 'managed' | 'workspace'
  status: 'active' | 'disabled'
  version: string
  description: string
}

const skills = ref<Skill[]>([
  { id: 'browser', name: 'Browser Control', category: 'bundled', status: 'active', version: '1.0.0', description: '浏览器控制和自动化' },
  { id: 'canvas', name: 'Canvas A2UI', category: 'bundled', status: 'active', version: '1.0.0', description: '可视化工作区' },
  { id: 'cron', name: 'Cron Jobs', category: 'bundled', status: 'active', version: '1.0.0', description: '定时任务调度' },
  { id: 'gmail', name: 'Gmail Hooks', category: 'managed', status: 'active', version: '2.1.0', description: 'Gmail 集成' },
  { id: 'custom-1', name: 'Custom Workflow', category: 'workspace', status: 'disabled', version: '0.1.0', description: '自定义工作流' },
])

const categoryMap = {
  bundled: { label: '内置', color: 'var(--primary)', tag: 'tag-blue' },
  managed: { label: '托管', color: 'var(--success)', tag: 'tag-green' },
  workspace: { label: '工作区', color: 'var(--warning)', tag: 'tag-orange' }
}
</script>

<template>
  <div class="card skills-card">
    <div class="card-header">
      <div class="flex items-center gap-2">
        <div class="icon-box icon-box-sm" style="background: rgba(245, 158, 11, 0.1); color: var(--warning);">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        </div>
        <div>
          <h3 class="font-semibold text-base">技能管理</h3>
          <p class="text-xs text-tertiary">{{ skills.filter(s => s.status === 'active').length }}/{{ skills.length }} 已启用</p>
        </div>
      </div>
      <button class="btn btn-ghost btn-sm text-xs">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        添加
      </button>
    </div>

    <div class="card-body">
      <div class="skills-list">
        <div
          v-for="skill in skills"
          :key="skill.id"
          class="skill-item"
          :class="{ disabled: skill.status === 'disabled' }"
        >
          <div class="skill-header">
            <div class="flex items-center gap-2">
              <div class="skill-icon" :style="{ background: `${categoryMap[skill.category].color}15`, color: categoryMap[skill.category].color }">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div class="skill-info">
                <div class="skill-name">{{ skill.name }}</div>
                <div class="skill-desc">{{ skill.description }}</div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="tag text-xs" :class="categoryMap[skill.category].tag">{{ categoryMap[skill.category].label }}</span>
              <label class="toggle-switch">
                <input type="checkbox" :checked="skill.status === 'active'" />
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skills-card {
  height: 100%;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.skill-item {
  padding: 8px;
  background: var(--bg-body);
  border-radius: 6px;
  border: 1px solid var(--border-light);
  transition: all 0.2s ease;
}

.skill-item:hover {
  border-color: var(--border-default);
}

.skill-item.disabled {
  opacity: 0.5;
}

.skill-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.skill-icon {
  width: 24px;
  height: 24px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.skill-info {
  flex: 1;
  min-width: 0;
}

.skill-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.skill-desc {
  font-size: 10px;
  color: var(--text-tertiary);
}

.toggle-switch {
  position: relative;
  display: inline-block;
  width: 32px;
  height: 18px;
}

.toggle-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.toggle-slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--border-default);
  transition: 0.3s;
  border-radius: 20px;
}

.toggle-slider:before {
  position: absolute;
  content: "";
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}

input:checked + .toggle-slider {
  background-color: var(--success);
}

input:checked + .toggle-slider:before {
  transform: translateX(16px);
}
</style>
