<template>
  <div class="Footer" v-if="useDeviceStore().isPc()">
    <div class="FooterWrap">
      <FooterTop></FooterTop>
      <FooterMain></FooterMain>
      <a href="https://xyt.xcc.cn/getpcInfo?sn=1634104859885969408&amp;language=CN&amp;certType=8&amp;url=*.zbl.org.cn"
        target="_blank" style="position: relative; display: inline-block; height: 38px;">
        <div style="width: 100%; height: 100%; position: absolute; top: 0px; left: 0px;"></div><embed
          src="https://program.xinchacha.com/web/1634104859885969408=*.zbl.org.cn.svg" width="103" height="38"
          type="image/svg+xml" pluginspage="//www.adobe.com/svg/viewer/install/">
      </a>
      <FooterBottom></FooterBottom>
    </div>
  </div>
  <div class="FooterMobile" v-else>
    <FooterTop></FooterTop>
    <FooterMain></FooterMain>
    <FooterBottom></FooterBottom>
  </div>
</template>

<script setup lang="js">
import FooterTop from './components/FooterTop/index.vue'
import FooterMain from './components/FooterMain/index.vue'
import FooterBottom from './components/FooterBottom/index.vue'
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.Footer {
  z-index: 99;
  width: 100%;
  height: 458px;
  display: flex;
  justify-content: center;

  position: relative;
  background-color: $bg-dark-secondary;

  .FooterWrap {
    width: $container-width;
    min-width: $container-width;
  }
}

.FooterMobile {
  width: 100%;
  background-color: #232933;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  padding: 0 1.6rem;
}
</style>