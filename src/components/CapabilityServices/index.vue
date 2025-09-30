<template>
    <div class="CapabilityServices" v-if="useDeviceStore().isPc()">
        <div class="capabili">
            <CapabiliTop></CapabiliTop>
            <CapabiliMain></CapabiliMain>
        </div>
    </div>
    <div class="CapabilityServicesMobile" v-else>
        <CapabiliTop></CapabiliTop>
        <CapabiliMain></CapabiliMain>
    </div>
</template>

<script setup lang="js">
import CapabiliTop from './components/CapabiliTop/index.vue'
import CapabiliMain from './components/CapabiliMain/index.vue'
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.CapabilityServices {
    width: 100%;
    background-color: $bg-dark-secondary ;
    display: flex;
    justify-content: center;

    .capabili {
        width: $container-width;
    }
}

.CapabilityServicesMobile {
    text-align: center;
    padding-top: 1.8rem;
    padding-bottom: 2.6rem;
    color: #fff;
    background-color: #232933;
}
</style>