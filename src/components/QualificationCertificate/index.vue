<template>
    <div class="QualificationCertificateWrap" v-if="useDeviceStore().isPc()">
        <div class="QualificationCertificate">
            <QualificationCertificateTitle></QualificationCertificateTitle>
            <QualificationCertificateMain></QualificationCertificateMain>
        </div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';

import QualificationCertificateTitle from './components/QualificationCertificateTitle/index.vue'
import QualificationCertificateMain from './components/QualificationCertificateMain/index.vue'
</script>

<style scoped lang="scss">
.QualificationCertificateWrap {
    width: 100%;
    display: flex;
    justify-content: center;
    background-color: $bg-primary;

    .QualificationCertificate {
        width: $container-width;
        min-width: $container-width;

    }
}
</style>