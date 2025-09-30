<template>
  <div class="FooterBottom">
    <div class="copyright">北京中版链科技有限公司｜ <a href="https://beian.miit.gov.cn/"
        target="_blank">京ICP备2021030665号</a>｜京网信备1101142181848583001X号
    </div>
  </div>
</template>

<script setup lang="js">
</script>

<style scoped lang="scss">
.FooterBottom {
  color: hsla(0, 0%, 100%, .5);
  font-size: 14px;
  text-align: center;
  bottom: 20px;

  position: absolute;
  right: 0;
  left: 0;
  bottom: 20px;

  .copyright {
    a {
      cursor: pointer;
      color: inherit;
      text-decoration: none;
    }
  }
}
</style>