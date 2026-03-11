<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

interface ScheduledTask {
  id: string;
  name: string;
  description: string;
  schedule: string;
  scheduleDesc: string;
  status: "active" | "paused" | "running" | "error";
  type:
    | "backup"
    | "sync"
    | "cleanup"
    | "report"
    | "monitor"
    | "deploy"
    | "alert"
    | "optimize";
  success: number;
  failed: number;
  avgDuration: string;
  executor: string;
  executorRole: string;
  priority: "high" | "medium" | "low";
  lastRunTimestamp?: number;
}

// 解析 cron 表达式并计算下次执行时间
const getNextRunTime = (cronExpression: string): Date => {
  const now = new Date();
  const [minute, hour, dayOfMonth, month, dayOfWeek] =
    cronExpression.split(" ");

  let nextRun = new Date(now);
  nextRun.setSeconds(0, 0);

  // 简化的 cron 解析（支持常见格式）
  if (minute === "0" && hour !== "*" && !hour.includes("*")) {
    // 每天固定时间：0 7 * * * (每天7点)
    const targetHour = parseInt(hour);
    nextRun.setHours(targetHour, 0, 0, 0);
    if (nextRun <= now) {
      nextRun.setDate(nextRun.getDate() + 1);
    }
  } else if (minute === "0" && hour.startsWith("*/")) {
    // 每N小时：0 */6 * * * (每6小时)
    const interval = parseInt(hour.replace("*/", ""));
    const currentHour = now.getHours();
    const currentMinute = now.getMinutes();

    // 计算下一个整点时间
    let nextHour = Math.floor(currentHour / interval) * interval;
    if (currentMinute > 0 || currentHour % interval !== 0) {
      nextHour += interval;
    }

    // 如果超过24小时，调整到第二天
    if (nextHour >= 24) {
      nextRun.setDate(nextRun.getDate() + 1);
      nextHour = nextHour % 24;
    }

    nextRun.setHours(nextHour, 0, 0, 0);
  } else if (minute.startsWith("*/")) {
    // 每N分钟：*/15 * * * * (每15分钟)
    const interval = parseInt(minute.replace("*/", ""));
    const currentMinute = now.getMinutes();
    let nextMinute = Math.ceil((currentMinute + 1) / interval) * interval;

    nextRun.setMinutes(nextMinute, 0, 0);
    if (nextMinute >= 60) {
      nextRun.setHours(nextRun.getHours() + 1);
      nextRun.setMinutes(0, 0, 0);
    }
  } else {
    // 默认：下一个小时
    nextRun.setHours(nextRun.getHours() + 1, 0, 0, 0);
  }

  return nextRun;
};

// 格式化时间显示
const formatNextRunTime = (
  cronExpression: string
): { date: string; time: string; relative: string } => {
  const nextRun = getNextRunTime(cronExpression);
  const now = new Date();
  const diff = nextRun.getTime() - now.getTime();

  // 日期部分
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  const nextRunDate = new Date(nextRun);
  nextRunDate.setHours(0, 0, 0, 0);

  let dateStr = "";
  if (nextRunDate.getTime() === today.getTime()) {
    dateStr = "今天";
  } else if (nextRunDate.getTime() === tomorrow.getTime()) {
    dateStr = "明天";
  } else {
    dateStr = `${nextRun.getMonth() + 1}月${nextRun.getDate()}日`;
  }

  // 时间部分
  const timeStr = `${String(nextRun.getHours()).padStart(2, "0")}:${String(
    nextRun.getMinutes()
  ).padStart(2, "0")}`;

  // 相对时间
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  let relativeStr = "";
  if (hours > 0) {
    relativeStr =
      minutes > 0 ? `${hours}小时${minutes}分钟后` : `${hours}小时后`;
  } else {
    relativeStr = `${minutes}分钟后`;
  }

  return { date: dateStr, time: timeStr, relative: relativeStr };
};

// 格式化上次执行时间
const formatLastRunTime = (
  timestamp?: number
): { date: string; time: string; relative: string } | null => {
  if (!timestamp) return null;

  const lastRun = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - lastRun.getTime();

  // 日期部分
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const lastRunDate = new Date(lastRun);
  lastRunDate.setHours(0, 0, 0, 0);

  let dateStr = "";
  if (lastRunDate.getTime() === today.getTime()) {
    dateStr = "今天";
  } else if (lastRunDate.getTime() === yesterday.getTime()) {
    dateStr = "昨天";
  } else {
    dateStr = `${lastRun.getMonth() + 1}月${lastRun.getDate()}日`;
  }

  // 时间部分
  const timeStr = `${String(lastRun.getHours()).padStart(2, "0")}:${String(
    lastRun.getMinutes()
  ).padStart(2, "0")}`;

  // 相对时间
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  let relativeStr = "";
  if (hours >= 24) {
    relativeStr = `${Math.floor(hours / 24)}天前`;
  } else if (hours > 0) {
    relativeStr = `${hours}小时前`;
  } else {
    relativeStr = `${minutes}分钟前`;
  }

  return { date: dateStr, time: timeStr, relative: relativeStr };
};

const tasks = ref<ScheduledTask[]>([
  {
    id: "1",
    name: "AI新闻早报",
    description: "从Google搜索AI相关新闻并生成早报",
    schedule: "0 7 * * *",
    scheduleDesc: "每天早上7点",
    status: "active",
    type: "report",
    success: 89,
    failed: 1,
    avgDuration: "3分15秒",
    executor: "Research",
    executorRole: "研究专家",
    priority: "high",
    lastRunTimestamp: Date.now() - 7 * 60 * 60 * 1000, // 7小时前
  },
  {
    id: "2",
    name: "小红书AI笔记总结",
    description: "搜索小红书AI笔记并生成每日总结",
    schedule: "0 20 * * *",
    scheduleDesc: "每天晚上8点",
    status: "active",
    type: "report",
    success: 67,
    failed: 2,
    avgDuration: "4分50秒",
    executor: "Creative",
    executorRole: "创意专家",
    priority: "high",
    lastRunTimestamp: Date.now() - 24 * 60 * 60 * 1000, // 1天前
  },
  {
    id: "3",
    name: "GitHub趋势监控",
    description: "监控GitHub热门AI项目并推送通知",
    schedule: "0 */6 * * *",
    scheduleDesc: "每6小时",
    status: "active",
    type: "monitor",
    success: 234,
    failed: 5,
    avgDuration: "1分30秒",
    executor: "Code",
    executorRole: "代码专家",
    priority: "medium",
    lastRunTimestamp: Date.now() - 2 * 60 * 60 * 1000, // 2小时前
  },
  {
    id: "4",
    name: "加密货币链上数据追踪",
    description: "追踪BTC/ETH链上数据并生成每日报告",
    schedule: "0 8 * * *",
    scheduleDesc: "每天早上8点",
    status: "active",
    type: "monitor",
    success: 112,
    failed: 3,
    avgDuration: "4分20秒",
    executor: "Data",
    executorRole: "数据专家",
    priority: "high",
    lastRunTimestamp: Date.now() - 6 * 60 * 60 * 1000, // 6小时前
  },
]);

// 定时更新时间显示
const currentTime = ref(Date.now());
let timeInterval: number;

onMounted(() => {
  timeInterval = setInterval(() => {
    currentTime.value = Date.now();
  }, 60000) as unknown as number; // 每分钟更新一次
});

onUnmounted(() => {
  clearInterval(timeInterval);
});

const getTypeIcon = (type: string) => {
  const icons: Record<string, string> = {
    report:
      "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    monitor:
      "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z",
    sync: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
    alert:
      "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
  };
  return icons[type] || icons.report;
};

const getTypeColor = (type: string) => {
  const colors: Record<string, { bg: string; color: string }> = {
    report: { bg: "rgba(139, 92, 246, 0.1)", color: "#8b5cf6" },
    monitor: { bg: "rgba(59, 130, 246, 0.1)", color: "var(--info)" },
    sync: { bg: "rgba(16, 185, 129, 0.1)", color: "var(--success)" },
    alert: { bg: "rgba(239, 68, 68, 0.1)", color: "var(--danger)" },
  };
  return colors[type] || colors.report;
};

const successRate = computed(() => {
  const total = tasks.value.reduce((sum, t) => sum + t.success + t.failed, 0);
  const success = tasks.value.reduce((sum, t) => sum + t.success, 0);
  return total > 0 ? ((success / total) * 100).toFixed(1) : "0.0";
});

const totalExecutions = computed(() => {
  return tasks.value.reduce((sum, t) => sum + t.success + t.failed, 0);
});
</script>

<template>
  <div class="card scheduled-tasks-card">
    <div class="card-header">
      <div class="flex items-center gap-3">
        <div
          class="icon-box icon-box-sm"
          style="background: rgba(139, 92, 246, 0.1); color: #8b5cf6"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 class="font-semibold text-base" style="color: #1a1d2e">定时任务</h3>
        <span class="text-xs font-medium" style="color: #9ca3af"
          >{{ tasks.length }} 个任务</span
        >
        <span class="text-xs font-medium" style="color: #9ca3af">·</span>
        <span class="text-xs font-medium" style="color: #9ca3af"
          >成功率 {{ successRate }}%</span
        >
      </div>
      <div class="flex items-center gap-3">
        <div class="flex items-center gap-2">
          <span class="text-xs font-medium" style="color: #9ca3af">总执行</span>
          <span class="text-lg font-bold" style="color: #1a1d2e">{{
            totalExecutions
          }}</span>
        </div>
        <div style="width: 1px; height: 16px; background: #e8ecf0"></div>
        <span class="tag tag-purple text-xs">
          <span
            class="status-dot"
            :class="
              tasks.some((t) => t.status === 'running') ? 'running' : 'online'
            "
          ></span>
          {{ tasks.filter((t) => t.status === "running").length }} 运行中
        </span>
        <button class="btn btn-ghost btn-sm">
          <svg
            class="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            stroke-width="2"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M12 4v16m8-8H4"
            />
          </svg>
          新建
        </button>
      </div>
    </div>

    <div class="card-body">
      <div class="tasks-grid">
        <div
          v-for="task in tasks"
          :key="task.id"
          class="task-card"
          :class="{
            'task-paused': task.status === 'paused',
            'task-running': task.status === 'running',
            'task-error': task.status === 'error',
          }"
        >
          <div class="task-header">
            <div class="task-icon" :style="getTypeColor(task.type)">
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  :d="getTypeIcon(task.type)"
                />
              </svg>
            </div>
            <div class="task-title">
              <div class="task-name">{{ task.name }}</div>
              <div class="task-description">{{ task.description }}</div>
            </div>
            <div class="task-status-badge">
              <span
                v-if="task.status === 'running'"
                class="status-badge running"
              >
                <span class="pulse-dot"></span>
                <span>运行中</span>
              </span>
              <span
                v-else-if="task.status === 'paused'"
                class="status-badge paused"
              >
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span>暂停</span>
              </span>
              <span
                v-else-if="task.status === 'error'"
                class="status-badge error"
              >
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span>错误</span>
              </span>
              <span v-else class="status-badge active">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span>待命中</span>
              </span>
            </div>
          </div>

          <div class="task-body">
            <div class="task-row">
              <div class="task-info-item">
                <div class="info-icon schedule">
                  <svg
                    class="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div class="info-content">
                  <div class="info-label">调度规则</div>
                  <div class="info-value">{{ task.scheduleDesc }}</div>
                </div>
              </div>
              <div class="task-info-item">
                <div class="info-icon next">
                  <svg
                    class="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13 9l3 3m0 0l-3 3m3-3H8m13 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div class="info-content">
                  <div class="info-label">下次执行</div>
                  <div class="info-value-time">
                    <span class="time-main"
                      >{{ formatNextRunTime(task.schedule).date }}
                      {{ formatNextRunTime(task.schedule).time }}</span
                    >
                    <span class="time-relative">{{
                      formatNextRunTime(task.schedule).relative
                    }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="task-row">
              <div class="task-info-item">
                <div class="info-icon last">
                  <svg
                    class="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div class="info-content">
                  <div class="info-label">上次执行</div>
                  <div
                    v-if="formatLastRunTime(task.lastRunTimestamp)"
                    class="info-value-time"
                  >
                    <span class="time-main"
                      >{{ formatLastRunTime(task.lastRunTimestamp)!.date }}
                      {{ formatLastRunTime(task.lastRunTimestamp)!.time }}</span
                    >
                    <span
                      class="time-relative"
                      >{{ formatLastRunTime(task.lastRunTimestamp)!.relative }}</span
                    >
                  </div>
                  <div v-else class="info-value">未执行</div>
                </div>
              </div>
              <div class="task-info-item">
                <div class="info-icon duration">
                  <svg
                    class="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    stroke-width="2"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div class="info-content">
                  <div class="info-label">平均执行时长</div>
                  <div class="info-value">{{ task.avgDuration }}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="task-footer">
            <div class="task-agent">
              <svg
                class="w-3 h-3"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                stroke-width="2"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <span class="agent-name">{{ task.executor }}</span>
              <span class="agent-separator">·</span>
              <span class="agent-role">{{ task.executorRole }}</span>
            </div>

            <div class="task-stats">
              <div class="stat-item success">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span>{{ task.success }}</span>
              </div>
              <div v-if="task.failed > 0" class="stat-item failed">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fill-rule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clip-rule="evenodd"
                  />
                </svg>
                <span>{{ task.failed }}</span>
              </div>
              <div class="stat-item rate">
                <span
                  >{{
                    (
                      (task.success / (task.success + task.failed)) *
                      100
                    ).toFixed(0)
                  }}%</span
                >
              </div>
            </div>

            <div
              class="task-priority-badge"
              :class="`priority-${task.priority}`"
            >
              <span v-if="task.priority === 'high'">高</span>
              <span v-else-if="task.priority === 'medium'">中</span>
              <span v-else>低</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scheduled-tasks-card {
  height: 100%;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
  border-radius: 8px;
}

.tasks-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.task-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  background: var(--bg-card);
  border-radius: 10px;
  border: 1px solid var(--border-light);
  cursor: pointer;
  transition: border-color 0.2s ease;
}

.task-card:hover {
  border-color: var(--border-default);
}

.task-card.task-running {
  background: rgba(59, 130, 246, 0.02);
  border-color: rgba(59, 130, 246, 0.2);
}

.task-card.task-paused {
  opacity: 0.5;
}

.task-card.task-error {
  background: rgba(239, 68, 68, 0.02);
  border-color: rgba(239, 68, 68, 0.2);
}

.task-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-light);
}

.task-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid;
}

.task-title {
  flex: 1;
  min-width: 0;
}

.task-name {
  font-size: 13px;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 3px;
  line-height: 1.3;
}

.task-description {
  font-size: 11px;
  color: #64748b;
  line-height: 1.4;
}

.task-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.task-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.task-info-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: transparent;
  border-radius: 8px;
  border: 1px solid var(--border-light);
}

.info-icon {
  width: 18px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.info-icon.schedule {
  color: #a78bfa;
}

.info-icon.next {
  color: #60a5fa;
}

.info-icon.last {
  color: #94a3b8;
}

.info-icon.duration {
  color: #34d399;
}

.info-content {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.info-label {
  font-size: 9px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.info-value {
  font-size: 11px;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.3;
}

.info-value-time {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.time-main {
  font-size: 11px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

.time-relative {
  font-size: 9px;
  font-weight: 500;
  color: #94a3b8;
  line-height: 1;
}

.task-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 10px;
  border-top: 1px solid var(--border-light);
}

.task-agent {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  background: rgba(99, 102, 241, 0.06);
  border: 1px solid rgba(99, 102, 241, 0.12);
  border-radius: 5px;
  font-size: 10px;
  font-weight: 600;
  flex: 1;
  min-width: 0;
}

.task-agent svg {
  flex-shrink: 0;
  color: #6366f1;
}

.agent-name {
  color: #6366f1;
  white-space: nowrap;
}

.agent-separator {
  color: rgba(99, 102, 241, 0.3);
}

.agent-role {
  color: rgba(99, 102, 241, 0.7);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.task-stats {
  display: flex;
  align-items: center;
  gap: 6px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 4px 7px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 600;
  border: 1px solid;
}

.stat-item.success {
  color: #10b981;
  background: rgba(16, 185, 129, 0.06);
  border-color: rgba(16, 185, 129, 0.15);
}

.stat-item.failed {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.06);
  border-color: rgba(239, 68, 68, 0.15);
}

.stat-item.rate {
  color: #64748b;
  background: rgba(100, 116, 139, 0.06);
  border-color: rgba(100, 116, 139, 0.12);
}

.task-priority-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 8px;
  border-radius: 5px;
  font-size: 9px;
  font-weight: 700;
  flex-shrink: 0;
  border: 1px solid;
  text-transform: uppercase;
  letter-spacing: 0.3px;
}

.task-priority-badge.priority-high {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.06);
  border-color: rgba(239, 68, 68, 0.15);
}

.task-priority-badge.priority-medium {
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.06);
  border-color: rgba(245, 158, 11, 0.15);
}

.task-priority-badge.priority-low {
  color: #64748b;
  background: rgba(100, 116, 139, 0.06);
  border-color: rgba(100, 116, 139, 0.12);
}

.task-status-badge {
  flex-shrink: 0;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 600;
  border: 1px solid;
}

.status-badge.active {
  color: #10b981;
  background: rgba(16, 185, 129, 0.06);
  border-color: rgba(16, 185, 129, 0.15);
}

.status-badge.running {
  color: #3b82f6;
  background: rgba(59, 130, 246, 0.06);
  border-color: rgba(59, 130, 246, 0.15);
}

.status-badge.paused {
  color: #64748b;
  background: rgba(100, 116, 139, 0.06);
  border-color: rgba(100, 116, 139, 0.12);
}

.status-badge.error {
  color: #ef4444;
  background: rgba(239, 68, 68, 0.06);
  border-color: rgba(239, 68, 68, 0.15);
}

.pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #3b82f6;
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

.status-dot.running {
  background: var(--info);
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@media (max-width: 1400px) {
  .tasks-grid {
    grid-template-columns: 1fr;
  }
}
</style>
