<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useSystemStore } from './stores/system'
import AppSidebar from './components/AppSidebar.vue'
import AppHeader from './components/AppHeader.vue'

const store = useSystemStore()

onMounted(() => {
  store.connect()
  store.fetchTasks()
  store.fetchAgents()
})

onUnmounted(() => {
  store.disconnect()
})
</script>

<template>
  <div id="app">
    <AppSidebar />
    <div class="main-wrapper">
      <AppHeader />
      <div class="content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
