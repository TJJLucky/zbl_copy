<template>
  <div class="CooperativePartnerTitle" v-if="useDeviceStore().isPc()">
    <div class="title">合作伙伴</div>
    <div class="subTitle">cooperative partner</div>
  </div>
  <div class="CooperativePartnerTitleMobile" v-else>
    <div class="title">合作伙伴</div>
    <div class="subTitle">cooperative partner</div>
  </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.CooperativePartnerTitle {
  text-align: center;
  margin-top: 50px;

  .title {
    font-size: 30px;
  }

  .subTitle {
    font-size: $font-size-md;
  }
}

.CooperativePartnerTitleMobile {
  .title {
    font-family: PingFangSC-Semibold;
    font-size: 1.5rem;
  }

  .subTitle {
    font-size: .8rem;
    -webkit-transform: scale(.8);
    transform: scale(.8);
  }
}
</style>