<template>
  <div class="FooterTop" v-if="useDeviceStore().isPc()">
    <div class="left">
      <img src="/src/assets/images/Footer/zbl-logo.png">
      <div class="loginText">登录</div>
    </div>
    <div class="right">

      <div class="appText">APP端下载</div>

      <img
        src="data:image/png;base64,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">
      <el-popover class="box-item" placement="top">
        <template #reference>
          <img
            src="data:image/png;base64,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"
            aria-describedby="el-tooltip-6358" tabindex="0">
        </template>
        <div class="img"
          style="width: 124px;height: 124px; margin-bottom: 12px; padding: 10px; background-color: #303133; ">
          <img style="width: 100%;" src="/src/assets/images/Footer/appQrCode.png" alt="APP端下载">
        </div>
      </el-popover>

    </div>
  </div>
  <div class="FooterTopMobile" v-else>
    <img src="/src/assets/images/Footer/zbl-logo.png">
  </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.FooterTop {
  color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 0 21px 0;
  border-bottom: 1px solid hsla(0, 0%, 100%, .2);

  .left {
    display: flex;

    img {
      height: 33px;
    }

    .loginText {

      tab-size: 4;
      text-size-adjust: none;
      text-rendering: optimizeLegibility;
      color: #fff;
      box-sizing: border-box;

      width: 86px;
      height: 27px;
      margin-left: 22px;
      border: 1px solid #fff;
      font-family: PingFangSC-Semibold;
      font-size: 12px;
      text-align: center;
      line-height: 27px;
      cursor: pointer;
    }
  }

  .right {
    width: 223px;
    text-rendering: optimizeLegibility;
    border-width: 0;
    border-style: solid;
    border-color: #e5e7eb;

    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-family: PingFangSC-Semibold;
    color: hsla(0, 0%, 100%, .5);

    .appText {
      font-size: 10px;
      font-family: PingFangSC-Semibold;
      color: hsla(0, 0%, 100%, .5);
    }

    img {
      height: 29px;
    }
  }

}

.FooterTopMobile {
  padding-top: 1rem;
  padding-bottom: 1rem;
  margin-bottom: 1.22rem;
  border-bottom: .05rem solid hsla(0, 0%, 100%, .2);

  img {
    height: 1.65rem;

  }
}
</style>