<template>
    <div class="LifecycleServices" v-if="useDeviceStore().isPc()">
        <div class="lifecycle">
            <LifecycleTitle></LifecycleTitle>
            <LifecycleContent></LifecycleContent>
        </div>
    </div>
    <div class="LifecycleServicesMobile" v-else>
        <LifecycleTitle></LifecycleTitle>
        <LifecycleContent></LifecycleContent>
    </div>
</template>

<script setup lang="js">
import LifecycleTitle from './components/LifecycleTitle/index.vue'
import LifecycleContent from './components/LifecycleContent/index.vue'
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.LifecycleServices {
    width: 100vw;
    height: 1000px;
    background-color: $bg-primary ;
    display: flex;
    justify-content: center;
    position: relative;

    .lifecycle {
        width: $container-width;
        min-width: $container-width;
        position: relative;
        margin-top: 54px;

    }
}

.LifecycleServicesMobile {
    text-align: center;
    padding-bottom: 3.75rem;
    padding-top: 1.8rem;
}
</style>