<template>
  <div class="OfficialHome">
    <DisplayColumn></DisplayColumn>
    <ProductAdvantages></ProductAdvantages>
    <CapabilityServices></CapabilityServices>
    <LifecycleServices></LifecycleServices>
    <Credibility></Credibility>
    <QualificationCertificate></QualificationCertificate>
    <ElementSpace></ElementSpace>
    <CooperativePartner></CooperativePartner>
  </div>
</template>

<script setup>
import DisplayColumn from '@/components/DisplayColumn/index.vue'
import ProductAdvantages from '@/components/ProductAdvantages/index.vue'
import CapabilityServices from '@/components/CapabilityServices/index.vue'
import LifecycleServices from '@/components/LifecycleServices/index.vue'
import Credibility from '@/components/Credibility/index.vue'
import QualificationCertificate from '@/components/QualificationCertificate/index.vue'
import ElementSpace from '@/components/ElementSpace/index.vue'
import CooperativePartner from '@/components/CooperativePartner/index.vue'

</script>



<style scoped lang="scss">
.OfficialHome {
  width: 100vw;
}
</style>