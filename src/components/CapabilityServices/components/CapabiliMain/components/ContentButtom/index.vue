<template>
    <div class="ContentButtom" v-if="useDeviceStore().isPc()">
        <ButtomBlock v-for="(item, index) in buttomBlockData" :buttom-block="item"></ButtomBlock>
    </div>
    <div class="ContentButtomMobile" v-else>
        <ButtomBlock v-for="(item, index) in buttomBlockData" :buttom-block="item"></ButtomBlock>
    </div>
</template>

<script setup lang="js">
import ButtomBlock from './components/ButtomBlock/index.vue'
import { useDeviceStore } from '@/stores/device';
const buttomBlockData = [{
    title: '版权存证认证',
    content: '依权利人申请，对作品权利信息做初步认证，颁发电子版权证书，解决权利人确权难的问题',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon1.png',
},
{
    title: '侵权监测',
    content: '通过大数据和可视化技术，向权利人提供动态的可视化监测报告，方便权利人准确做出侵权形式判断，及时采取版权保护措施',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon2.png',
},
{
    title: '诉讼维权',
    content: '整合生态内专业律师资源，应权利人需求可及时提供专业维权服务，保障权利人合法权益。通过人民法院的各类在线诉讼平台，进行网上立案。',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon3.png',
},
{
    title: '纠纷调解',
    content: '平台提供版权纠纷调解入口，组织当事人进行调解，运用远程云签约及上链存证技术，保证和解协议的有效签署，停止纷争。',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon4.png',
},
{
    title: '在线固证',
    content: '利用智能化取证工具、云桌面技术和专网领域技术优势，实现自动取证和远程多终端取证并链上存证。',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon5.png',
},
{
    title: '侵权下架',
    content: '向侵权方发送下架函，及时制止侵权，防止侵权损害进一步扩大。并结合区块链技术将发函信息上链存证，为诉讼维权积累维权证据。',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon6.png',
},
{
    title: '版权资产管理',
    content: '通过版权资产管理系统为广大会员单位和权利人提供高效的版权资产管理工具，提高版权资产上链存证和管理维护的效率。',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon7.png',
},
{
    title: '版权交易',
    content: '结合区块链技术与NFT技术对版权确权和交易流转进行防篡改记录，让版权一目了然，为版权授权交易和权力溯源、司法审判提供权威支撑。',
    img: 'src/assets/images/CapabilityServices/contentButtomIcon8.png',
},]
</script>

<style scoped lang="scss">
.ContentButtom {
    margin-top: 36px;
    width: 1200px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-orient: horizontal;
    -webkit-box-direction: normal;
    -ms-flex-direction: row;
    flex-direction: row;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    -ms-flex-line-pack: distribute;
    align-content: space-around;
}

.ContentButtomMobile {
    width: 34.3rem;
    margin: 0 auto;
    margin-top: 1.6rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
}
</style>