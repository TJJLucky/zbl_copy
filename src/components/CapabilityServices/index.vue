<template>
    <div class="CapabilityServices">
        <div class="capabili">
            <CapabiliTop></CapabiliTop>
            <CapabiliMain></CapabiliMain>
        </div>
    </div>
</template>

<script setup lang="js">
import CapabiliTop from './components/CapabiliTop/index.vue'
import CapabiliMain from './components/CapabiliMain/index.vue'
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
</style>