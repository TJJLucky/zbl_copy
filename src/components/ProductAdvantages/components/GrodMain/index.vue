<template>
    <div class="grodMain" v-if="useDeviceStore().isPc()">
        <div class="mainLine">
            <MainBlock :main-block="mainBlockData[0]"></MainBlock>
            <MainBlock :main-block="mainBlockData[1]"></MainBlock>
        </div>
        <div class="mainLine">
            <MainBlock :main-block="mainBlockData[2]"></MainBlock>
            <MainBlock :main-block="mainBlockData[3]"></MainBlock>
        </div>
    </div>
    <div class="grodMainMobile" v-else>
        <MainBlock :main-block="item" v-for="(item, index) in mainBlockData" :key="index"></MainBlock>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
import MainBlock from './components/MainBlock/index.vue'
const mainBlockData = [
    {
        title: '安全性',
        content: '中国版权链核心模块均自主研发，软硬件自主可控；拥有完善的权限管控机制和完备的隐私保护体系；基于加密技术的区块链和三级等保的机房，以及诸多权威核心节点组成的超级强大的网络安全防护体系，让您的数据更安全。同时兼容主流国产处理器及操作系统，让开放更安全。',
        img: 'src/assets/images/icon-security.png',
    },
    {
        title: '中立性',
        content: '秉持中立原则，通过科技手段提高版权维权的效率，降低版权保护的成本，真正解决广大权利人的维权痛点和难点，客观中立地为广大权利人解决版权保护中实际问题。',
        img: 'src/assets/images/icon-neutrality.png',
    },
    {
        title: '权威性',
        content: '平台将行政、司法、公证、鉴定等公信力机构纳为核心共识节点，提供多种公信力共识。',
        img: 'src/assets/images/icon-authority.png',
    },
    {
        title: '开放性',
        content: '平台秉持开放包容的原则，吸纳更多能力方入驻，为会员单位、权利人实现版权保护及版权资产管理的全方位的服务，共建版权保护新生态。',
        img: 'src/assets/images/icon-openness.png',
    }
]

</script>


<style scoped lang="scss">
// 产品优势样式
.grodMain {
    width: 100%;
    height: 260px;
    margin-top: 54px;

    .mainLine {
        width: 100%;
        display: flex;
        justify-content: space-between;
    }
}

.grodMainMobile {
    width: 100%;
    overflow: hidden;
    display: flex;
    position: relative;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    padding: 2rem 1.6rem 0 1.6rem;
}
</style>