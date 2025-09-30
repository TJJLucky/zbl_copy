<template>
    <div class="QualificationCertificateWrap">
        <div class="QualificationCertificate">
            <QualificationCertificateTitle></QualificationCertificateTitle>
            <QualificationCertificateMain></QualificationCertificateMain>
        </div>
    </div>
</template>

<script setup lang="js">
import QualificationCertificateTitle from './components/QualificationCertificateTitle/index.vue'
import QualificationCertificateMain from './components/QualificationCertificateMain/index.vue'
</script>

<style scoped lang="scss">
.QualificationCertificateWrap {
    width: 100%;
    display: flex;
    justify-content: center;

    .QualificationCertificate {
        width: $container-width;
        min-width: $container-width;
        background-color: $bg-primary;
        
    }
}
</style>