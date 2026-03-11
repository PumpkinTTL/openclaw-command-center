<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useSystemStore } from '@/stores/system'
import LogPanel from '../components/LogPanel.vue'
import SystemMonitorCard from '../components/SystemMonitorCard.vue'
import QuickStatsCard from '../components/QuickStatsCard.vue'
import ModelConfigCard from '../components/ModelConfigCard.vue'
import ScheduledTasksCard from '../components/ScheduledTasksCard.vue'
import ExpertsPanel from '../components/ExpertsPanel.vue'

const store = useSystemStore()

let interval: number

onMounted(() => {
  // 设置初始运行时间为 456 小时（约19天）
  const initialUptime = 456 * 3600 // 456小时转换为秒
  const startTime = Math.floor(Date.now() / 1000) - initialUptime
  
  interval = setInterval(() => {
    store.serverStats = {
      cpu: 30 + Math.random() * 40,
      memory: 40 + Math.random() * 30,
      uptime: Math.floor(Date.now() / 1000) - startTime,
      activeTasks: store.runningTasks.length
    }
  }, 2000) as unknown as number
})

onUnmounted(() => clearInterval(interval))
</script>

<template>
  <div class="dashboard-container">
    <!-- 顶部监控行 - 3卡片 -->
    <div class="top-cards-grid">
      <SystemMonitorCard
        :cpu="store.serverStats.cpu"
        :memory="store.serverStats.memory"
        :uptime="store.serverStats.uptime"
      />
      <QuickStatsCard
        :active-agents="store.activeAgents.length"
        :total-agents="store.agents.length"
        :running-tasks="store.runningTasks.length"
        :total-tasks="store.tasks.length"
        :channels="store.channelStats"
        :gateway-online="store.connected"
      />
      <ModelConfigCard />
    </div>

    <!-- 定时任务和专家团队 -->
    <div class="middle-cards-grid">
      <ScheduledTasksCard />
      <ExpertsPanel />
    </div>

    <!-- 主内容区域 -->
    <div class="content-grid">
      <LogPanel />
    </div>
  </div>
</template>

<style scoped>
.dashboard-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  min-width: 0;
}

.top-cards-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1200px) {
  .top-cards-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .top-cards-grid {
    grid-template-columns: 1fr;
  }
}

.middle-cards-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1200px) {
  .middle-cards-grid {
    grid-template-columns: 1fr;
  }
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  width: 100%;
  min-width: 0;
}

@media (max-width: 1200px) {
  .content-grid {
    grid-template-columns: 1fr;
  }
}
</style>
