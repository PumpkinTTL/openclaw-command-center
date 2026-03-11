<script setup lang="ts">
import { ref } from 'vue'

interface Expert {
  id: string
  name: string
  role: string
  status: 'online' | 'offline' | 'busy'
  model: string
  capabilities: string[]
  tasksCompleted: number
  avgResponseTime: string
  specialty: string
  color: string
}

const experts = ref<Expert[]>([
  {
    id: '1',
    name: 'Code',
    role: '代码专家',
    status: 'online',
    model: 'Claude Opus 4-6',
    capabilities: ['代码审查', '重构建议', '性能优化', 'Bug修复'],
    tasksCompleted: 89,
    avgResponseTime: '1.2s',
    specialty: 'coding',
    color: '#6366f1'
  },
  {
    id: '2',
    name: 'Research',
    role: '研究专家',
    status: 'online',
    model: 'Gemini 3.1 Pro',
    capabilities: ['文献检索', '数据分析', '趋势研究', '报告生成'],
    tasksCompleted: 67,
    avgResponseTime: '2.8s',
    specialty: 'research',
    color: '#10b981'
  },
  {
    id: '3',
    name: 'Creative',
    role: '创意专家',
    status: 'busy',
    model: 'GPT-4o',
    capabilities: ['内容创作', '文案撰写', '创意策划', '品牌设计'],
    tasksCompleted: 54,
    avgResponseTime: '1.8s',
    specialty: 'creative',
    color: '#8b5cf6'
  },
  {
    id: '4',
    name: 'Data',
    role: '数据专家',
    status: 'online',
    model: 'Claude Sonnet 4.5',
    capabilities: ['数据清洗', 'SQL查询', '可视化', '统计分析'],
    tasksCompleted: 112,
    avgResponseTime: '0.9s',
    specialty: 'data',
    color: '#3b82f6'
  },
  {
    id: '5',
    name: 'Security',
    role: '安全专家',
    status: 'online',
    model: 'Claude Opus 4-6',
    capabilities: ['漏洞扫描', '安全审计', '渗透测试', '加密方案'],
    tasksCompleted: 43,
    avgResponseTime: '1.5s',
    specialty: 'security',
    color: '#ef4444'
  },
  {
    id: '6',
    name: 'DevOps',
    role: '运维专家',
    status: 'online',
    model: 'Kimi 2.5',
    capabilities: ['CI/CD', '容器编排', '监控告警', '自动化部署'],
    tasksCompleted: 78,
    avgResponseTime: '1.1s',
    specialty: 'devops',
    color: '#f59e0b'
  },
  {
    id: '7',
    name: 'Translation',
    role: '翻译专家',
    status: 'online',
    model: 'GLM-4.7-Flash',
    capabilities: ['多语言翻译', '本地化', '术语管理', '文档翻译'],
    tasksCompleted: 134,
    avgResponseTime: '0.7s',
    specialty: 'translation',
    color: '#06b6d4'
  },
  {
    id: '8',
    name: 'QA',
    role: '测试专家',
    status: 'offline',
    model: 'Claude Sonnet 4.5',
    capabilities: ['测试用例', '自动化测试', '性能测试', '质量保证'],
    tasksCompleted: 61,
    avgResponseTime: '1.3s',
    specialty: 'qa',
    color: '#84cc16'
  }
])

const onlineCount = ref(experts.value.filter(e => e.status === 'online').length)
const totalExperts = ref(experts.value.length)
</script>

<template>
  <div class="card experts-panel">
    <div class="card-header">
      <div class="flex items-center gap-3">
        <div class="icon-box icon-box-sm" style="background: rgba(99, 102, 241, 0.1); color: #6366f1;">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 class="font-semibold text-base" style="color: #1a1d2e;">专家团队</h3>
        <span class="text-xs font-medium" style="color: #9ca3af;">{{ totalExperts }} 位专家</span>
        <span class="text-xs font-medium" style="color: #9ca3af;">·</span>
        <span class="text-xs font-medium" style="color: #9ca3af;">{{ onlineCount }} 位在线</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="tag tag-green text-xs">
          <span class="status-dot online"></span>
          多专家协作
        </span>
        <button class="btn btn-ghost btn-sm">
          <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          新建
        </button>
      </div>
    </div>

    <div class="card-body">
      <div class="experts-grid">
        <div
          v-for="expert in experts"
          :key="expert.id"
          class="expert-card"
          :class="{ 'expert-offline': expert.status === 'offline', 'expert-busy': expert.status === 'busy' }"
        >
          <div class="expert-header">
            <div class="expert-avatar" :style="{ background: `${expert.color}15`, color: expert.color }">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div class="expert-info">
              <div class="expert-name">{{ expert.name }}</div>
              <div class="expert-role">{{ expert.role }}</div>
            </div>
            <div class="expert-status-badge">
              <span v-if="expert.status === 'online'" class="status-indicator online">在线</span>
              <span v-else-if="expert.status === 'busy'" class="status-indicator busy">忙碌</span>
              <span v-else class="status-indicator offline">离线</span>
            </div>
          </div>

          <div class="expert-model">
            <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            <span>{{ expert.model }}</span>
          </div>

          <div class="expert-capabilities">
            <span
              v-for="(cap, index) in expert.capabilities"
              :key="index"
              class="capability-tag"
            >
              {{ cap }}
            </span>
          </div>

          <div class="expert-stats">
            <div class="stat-item-mini">
              <span class="stat-label-mini">完成任务</span>
              <span class="stat-value-mini">{{ expert.tasksCompleted }}</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item-mini">
              <span class="stat-label-mini">响应时间</span>
              <span class="stat-value-mini">{{ expert.avgResponseTime }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.experts-panel {
  height: 100%;
}

.experts-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

@media (max-width: 1400px) {
  .experts-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .experts-grid {
    grid-template-columns: 1fr;
  }
}

.expert-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 10px;
  background: var(--bg-card);
  border-radius: 8px;
  border: 1px solid var(--border-light);
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.expert-card:hover {
  border-color: var(--border-default);
}

.expert-card.expert-offline {
  opacity: 0.45;
}

.expert-card.expert-busy {
  background: rgba(245, 158, 11, 0.02);
  border-color: rgba(245, 158, 11, 0.2);
}

.expert-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--border-light);
}

.expert-avatar {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.expert-info {
  flex: 1;
  min-width: 0;
}

.expert-name {
  font-size: 12px;
  font-weight: 700;
  color: #1a1d2e;
  margin-bottom: 2px;
}

.expert-role {
  font-size: 10px;
  color: #9ca3af;
  font-weight: 500;
}

.expert-status-badge {
  flex-shrink: 0;
}

.status-indicator {
  font-size: 9px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 4px;
}

.status-indicator.online {
  color: #34d399;
}

.status-indicator.busy {
  color: #fbbf24;
}

.status-indicator.offline {
  color: #9ca3af;
}

.expert-model {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 8px;
  background: var(--bg-body);
  border-radius: 5px;
  border: 1px solid var(--border-light);
  font-size: 9px;
  color: #64748b;
  font-weight: 600;
}

.expert-capabilities {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  min-height: 44px;
}

.capability-tag {
  font-size: 9px;
  font-weight: 600;
  color: #64748b;
  padding: 3px 6px;
  background: transparent;
  border: 1px solid var(--border-light);
  border-radius: 4px;
  white-space: nowrap;
}

.expert-stats {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--border-light);
}

.stat-item-mini {
  display: flex;
  flex-direction: column;
  gap: 1px;
  flex: 1;
}

.stat-label-mini {
  font-size: 8px;
  color: #9ca3af;
  font-weight: 500;
}

.stat-value-mini {
  font-size: 11px;
  font-weight: 700;
  color: #1a1d2e;
}

.stat-divider {
  width: 1px;
  height: 18px;
  background: var(--border-light);
}
</style>
