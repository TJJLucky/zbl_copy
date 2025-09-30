<template>
  <div class="FooterMain">
    <div class="main1">
      <div class="title1">联系我们</div>
      <div class="title2" style="font-size: 24px;">010-67368031</div>
      <div class="title2">market@zbl.org.cn</div>
    </div>
    <div class="main2">
      <div class="title1">在线固证</div>
      <div class="title2">网页自动取证</div>
      <div class="title2">云桌面取证</div>
    </div>
    <div class="main3">
      <div class="title1">其他</div>
      <div class="title2">留言反馈</div>
    </div>
    <div class="main4">
      <div class="title1">中版链APP</div>
      <img src="/src/assets/images/Footer/appQrCode.png" alt="">
    </div>
    <div class="main5">
      <div class="title1">中版链公众号</div>
      <img src="/src/assets/images/Footer/gzhQrCode.png" alt="">
    </div>
  </div>
</template>

<script setup lang="js">
</script>

<style scoped lang="scss">
.FooterMain {
  display: flex;
  justify-content: space-between;

  .main,
  .main1,
  .main2,
  .main3,
  .main4,
  .main5 {
    .title1 {
      font-size: 14px;
      font-family: PingFangSC-Regular;
      margin-top: 20px;
      margin-bottom: 17px;
      color: hsla(0, 0%, 100%, .5);
    }

    .title2 {

      tab-size: 4;
      color: $text-light;
      border-width: 0;
      border-style: solid;
      border-color: #e5e7eb;

      margin-bottom: 20px;
      cursor: pointer;
      font-size: 16px;
      font-family: PingFang-Medium;
    }



  }

  .main4,
  .main5 {

    text-rendering: optimizeLegibility;
    line-height: inherit;
    color: #fff;
    box-sizing: border-box;
    border-width: 0;
    border-style: solid;
    border-color: #e5e7eb;


    img {
      height: 103px;
      width: 103px;
    }
  }

  .main1 {
    margin-left: 0;
  }

  .main2 {
    margin-left: 365px;
  }

  .main3 {
    margin-left: 128px;
  }

  .main4 {
    margin-left: 132px;
  }

  .main5 {
    margin-left: 34px;
  }
}
</style>