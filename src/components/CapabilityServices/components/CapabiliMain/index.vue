<template>
    <div class="CapabiliMain" v-if="useDeviceStore().isPc()">
        <ContentTop></ContentTop>
        <ContentButtom></ContentButtom>
    </div>
    <div class="CapabiliMainMobile" v-else>
        <ContentTop></ContentTop>
        <ContentButtom></ContentButtom>
    </div>
</template>

<script setup lang="js">
import ContentTop from './components/ContentTop/index.vue'
import ContentButtom from './components/ContentButtom/index.vue'
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.CapabiliMain {
    margin-top: 70px;
}

.CapabiliMainMobile {}
</style>