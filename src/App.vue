<template>
  <div id="app">
    <Header />
    <router-view />
    <Footer />
  </div>
</template>

<script setup lang="js">
import Header from '@/components/Header/index.vue';
import Footer from '@/components/Footer/index.vue';
import { useDeviceStore } from './stores/device';
import { onMounted, onUnmounted } from 'vue';
onMounted(() => {
  window.addEventListener('resize', useDeviceStore().resizeChange, false)
  document.body.style.fontSize = (useDeviceStore().isPc() ? '16px' : '11.4667px')
})
onUnmounted(() => {
  window.removeEventListener('resize', useDeviceStore().resizeChange, false)
})
</script>

<style scoped lang="scss">
#app {
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}
</style>