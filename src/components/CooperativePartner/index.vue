<template>
    <div class="CooperativePartner" v-if="useDeviceStore().isPc()">
        <div class="CooperativePartnerWrap">
            <CooperativePartnerTitle></CooperativePartnerTitle>
            <CooperativePartnerMain></CooperativePartnerMain>
        </div>
    </div>
    <div class="CooperativePartnerMobile" v-else>
        <CooperativePartnerTitle></CooperativePartnerTitle>
        <CooperativePartnerMain></CooperativePartnerMain>
    </div>
</template>

<script setup lang="js">
import CooperativePartnerMain from './components/CooperativePartnerMain/index.vue'
import CooperativePartnerTitle from './components/CooperativePartnerTitle/index.vue'
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.CooperativePartner {
    width: 100%;
    display: flex;
    justify-content: center;
    background-color: #ffffff;

    .CooperativePartnerWrap {
        width: $container-width-lg;
        min-width: $container-width-lg;
    }
}

.CooperativePartnerMobile {
    padding-top: 1.9rem;
    padding-bottom: 1.9rem;
    text-align: center;
    background-color: #ffffff;

}
</style>