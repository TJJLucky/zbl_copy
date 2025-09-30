<template>
    <div class="Credibility" v-if="useDeviceStore().isPc()">
        <div class="credibilityMain">
            <CredibilityTitle></CredibilityTitle>
            <CredibilityContent></CredibilityContent>
        </div>
    </div>
    <div class="CredibilityMobile" v-else>
        <CredibilityTitle></CredibilityTitle>
        <CredibilityContent></CredibilityContent>
    </div>
</template>

<script setup lang="js">
import CredibilityTitle from './components/CredibilityTitle/index.vue'
import CredibilityContent from './components/CredibilityContent/index.vue'
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.Credibility {
    background-color: $bg-secondary;
    display: flex;
    justify-content: center;


    .credibilityMain {
        width: $container-width;
        min-width: $container-width;
    }
}

.CredibilityMobile {
    background-color: #eef0f2;
    text-align: center;
    padding-top: 1.8rem;
    padding-bottom: 1.9rem;
}
</style>