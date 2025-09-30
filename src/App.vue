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
import { useDeviceStore } from './stores/counter';
import { onMounted, onUnmounted } from 'vue';
onMounted(() => {
  window.addEventListener('resize', useDeviceStore().resizeChange, false)
})
onUnmounted(() => {
  window.removeEventListener('resize', useDeviceStore().resizeChange, false)
})
</script>

<style scoped lang="scss">
#app {
  width: 100vw;
  height: 100%;
}
</style>