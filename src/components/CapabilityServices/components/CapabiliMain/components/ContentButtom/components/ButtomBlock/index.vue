<template>
    <div class="ButtomBlock" v-if="useDeviceStore().isPc()">
        <div class="img">
            <img :src="buttomBlock.img">
        </div>
        <div class="title">{{ buttomBlock.title }}</div>
        <div class="content">{{ buttomBlock.content }}</div>
    </div>
    <div class="ButtomBlockMobile" v-else>
        <div class="top">
            <img :src="buttomBlock.img">
            <div class="title">{{ buttomBlock.title }}</div>
        </div>
        <div class="content">{{ buttomBlock.content }}</div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
const props = defineProps({
    buttomBlock: {
        type: Object,
        default: {
            title: '版权存证认证',
            content: '依权利人申请，对作品权利信息做初步认证，颁发电子版权证书，解决权利人确权难的问题',
            img: 'src/assets/images/CapabilityServices/contentButtomIcon1.png',
        },
    }
})


</script>

<style scoped lang="scss">
.ButtomBlock {
    --animate-duration: 1s;
    --animate-delay: 1s;
    --animate-repeat: 1;
    --swiper-theme-color: #007aff;
    --swiper-navigation-size: 44px;
    tab-size: 4;
    text-size-adjust: none;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    font-family: inherit;
    line-height: inherit;
    color: #fff;
    font-size: 16px;
    box-sizing: border-box;
    border-width: 0;
    border-style: solid;
    border-color: #e5e7eb;
    --tw-ring-inset: var(--tw-empty,
            /*!*/
            /*!*/
        );
    --tw-ring-offset-width: 0px;
    --tw-ring-offset-color: #fff;
    --tw-ring-color: rgba(59, 130, 246, 0.5);
    --tw-ring-offset-shadow: 0 0 transparent;
    --tw-ring-shadow: 0 0 transparent;
    --tw-shadow: 0 0 transparent;
    border-radius: 8px;
    box-shadow: 10px 10px 14px 2px #1c2229, 0 0 20px 10px #2a323b;
    width: 276px;
    height: 203px;
    margin-bottom: 32px;
    padding: 22px;
    cursor: pointer;

    .img {
        width: 29px;
        height: 33px;
        margin-bottom: 18px;

        img {
            width: 100%;
        }
    }

    .title {
        font-size: 16px;
        font-family: PingFangSC-Regular;
        margin-bottom: 8px;
    }

    .content {
        font-size: 12px;
        line-height: 18px;
        color: #6f737b;
        font-family: PingFangSC-Regular;
    }
}

.ButtomBlockMobile {
    margin-bottom: 1.3rem;
    width: 16.5rem;
    background-color: #2a323b;
    -webkit-box-shadow: .5rem .5rem .7rem .1rem #1c2229, -.55rem -.5rem .7rem .1rem #2a323b;
    box-shadow: .5rem .5rem .7rem .1rem #1c2229, -.55rem -.5rem .7rem .1rem #2a323b;
    border-radius: .4rem;
    -webkit-box-sizing: border-box;
    box-sizing: border-box;
    padding: 1.5rem 1.4rem;

    .top {
        display: -webkit-box;
        display: -ms-flexbox;
        display: flex;
        -webkit-box-align: center;
        -ms-flex-align: center;
        align-items: center;
        font-size: 1.2rem;
        font-family: PingFang-Medium;

        img {
            height: 1.6rem;
            margin-right: .83rem;
            display: block;
            vertical-align: middle;
        }
    }

    .content {
        display: table;
        margin-top: 1.15rem;
        text-align: left;
        font-size: 1rem;
        line-height: 1.4rem;
        opacity: .4;
        color: #fff;
    }
}
</style>