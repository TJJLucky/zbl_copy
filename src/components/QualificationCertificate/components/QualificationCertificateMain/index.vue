<template>
  <div class="QualificationCertificateMain">
    <div class="swiper">
      <div class="swiperWrap">
        <img class="swiperItem" v-for="item in 16" :key="item"
          :src="`src/assets/images/QualificationCertificate/QualificationCertificate${item}.jpg`" alt="">
      </div>
      <div class="swiperWrap">
        <img class="swiperItem" v-for="item in 16" :key="item"
          :src="`src/assets/images/QualificationCertificate/QualificationCertificate${item}.jpg`" alt="">
      </div>
    </div>
  </div>
</template>

<script setup lang="js">
</script>

<style scoped lang="scss">
.QualificationCertificateMain {
  margin: 51px 0 44px;
  width: 100%;
  height: 239px;
  overflow: hidden;
  position: relative;

  .swiper {
    width: 100%;
    height: 100%;
    overflow: hidden;

    &:hover .swiperWrap {
      animation-play-state: paused;
    }

    &::before,
    &::after {
      content: "";
      display: block;
      position: absolute;
      width: 92px;
      height: 100%;
      top: 0;
      left: 0;
      bottom: 0;
      z-index: 11;
      background: linear-gradient(260deg, hsla(0, 0%, 100%, 0), #fff);
    }

    &::after {
      right: 0;
    }

    .swiperWrap {
      display: flex;

      position: relative;

      animation: scroll 10s linear infinite;

      @keyframes scroll {
        0% {
          transform: translateX(0);
        }

        100% {
          transform: translateX(-100%);
        }
      }

      .swiperItem {
        cursor: pointer;
        margin: 0 15.5px;
        width: auto;
        height: 238px;
      }
    }
  }
}
</style>