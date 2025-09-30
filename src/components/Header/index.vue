<template>
  <div class="header" v-if="useDeviceStore().isPc()">
    <div class="header-container">
      <div class="logo">
        <a href="/" class="logo-link flex-middle">
          <img src="@/assets/images/zbl-logo.png" alt="中国版权链" class="logo-img">
        </a>
      </div>
      <div class="headerList">
        <div class="listMain">
          <div class="listItem" :class="{ active: item.label == '首页' }" v-for="(item, index) in navItems">
            <div class="text">{{ item.label }}</div>
            <div class="line"></div>
          </div>
        </div>
        <div class="headerLogin">
          <button class="buttonLogin">登录</button>
        </div>
      </div>
    </div>
  </div>
  <div class="headerMobile" v-else>
    <img src="@/assets/images/zbl-logo-black.png" alt="中国版权链" class="logo">
    <div class="downloadApp">
      下载App
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useDeviceStore } from '@/stores/device';

// 导航菜单数据
const navItems = ref([
  { label: '首页', href: '/' },
  { label: '产品服务', href: '/' },
  { label: '国家文创实验区信促会', href: '/' },
  { label: '创意服务平台', href: '/' },
  { label: '验证中心', href: '/' },
  { label: '帮助中心', href: '/' },
  { label: '关于我们', href: '/' }
]);


</script>

<style scoped lang="scss">
.header {
  height: $header-height;
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99;
  transition: all $transition-normal $transition-ease;

  background-color: $bg-dark;

  display: flex;
  align-items: center;
  justify-content: center;

  .header-container {
    height: $header-content-height;
    width: 1200px;

    display: flex;

    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;

    justify-content: space-between;

    // Logo样式
    .logo {
      .logo-link {
        display: flex;
        align-items: center;
        gap: $gutter-sm;

        .logo-img {
          height: 35px;
          transition: height $transition-normal;
        }

      }
    }

    .headerList {
      height: 100%;
      width: 878px;

      position: relative;

      display: flex;
      justify-content: space-between;
      align-items: center;

      .listMain {
        height: 100%;
        width: 772px;
        display: flex;
        align-items: center;
        position: relative;

        .listItem {
          height: 100%;
          width: fit-content;

          margin: 0 16px;
          padding: 0;

          position: relative;


          .text {
            line-height: $header-content-height - 2px;
            height: $header-content-height - 2px;
            color: $text-light;
            font-weight: $font-weight-normal;
            font-size: $font-size-md;

            vertical-align: top;
            transition: all .5;
          }

          .line {
            height: 2px;
            width: 22px;

            margin: 0 auto;

            background-color: #4171e4;

            opacity: 0;
          }

          &:hover {
            .text {
              transform: scale(1.05);
            }
          }

          &.active {
            .line {
              opacity: 1;
            }
          }
        }
      }

      .headerLogin {
        $buttonHeight: 34px;
        $buttonWidth: 90px;
        width: $buttonWidth;
        height: $buttonHeight;
        margin-left: 16px;

        .buttonLogin {
          width: 100%;
          height: 100%;

          border: none;
          outline: none;

          border-radius: $buttonHeight;
          background-color: #4171e4;

          color: $text-light;
          font-size: $font-size-sm;

        }
      }
    }
  }


  // 响应式调整
  @media (max-width: $container-width-xs) {}
}

.headerMobile {
  width: 100%;
  height: 3.8rem;

  font-size: 11.4667px;

  position: fixed;
  z-index: 99999999;
  display: flex;
  align-items: center;
  justify-content: space-between;


  background-color: #fff;
  box-sizing: border-box;
  padding: 0 1.6rem;

  .logo {
    height: 2.35rem;
  }
}
</style>
