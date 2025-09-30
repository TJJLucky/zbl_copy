<template>
    <div class="CooperativePartner">
        <div class="CooperativePartnerWrap">
            <CooperativePartnerTitle></CooperativePartnerTitle>
            <CooperativePartnerMain></CooperativePartnerMain>
        </div>
    </div>
</template>

<script setup lang="js">
import CooperativePartnerMain from './components/CooperativePartnerMain/index.vue'
import CooperativePartnerTitle from './components/CooperativePartnerTitle/index.vue'

</script>

<style scoped lang="scss">
.CooperativePartner {
    width: 100%;
    display: flex;
    justify-content: center;

    .CooperativePartnerWrap {
        width: $container-width-lg;
        min-width: $container-width-lg;
    }
}
</style>