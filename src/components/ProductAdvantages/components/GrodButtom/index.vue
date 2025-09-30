<template>
    <div class="grodButtom" v-if="useDeviceStore().isPc()">
        <ButtomCont :certificate="certificateDate[0]"></ButtomCont>
        <ButtomCont :certificate="certificateDate[1]"></ButtomCont>
        <ButtomCont :certificate="certificateDate[2]"></ButtomCont>
    </div>
    <div class="grodButtomMobile" v-else>
        <ButtomCont :certificate="certificateDate[0]"></ButtomCont>
        <ButtomCont :certificate="certificateDate[1]"></ButtomCont>
        <ButtomCont :certificate="certificateDate[2]"></ButtomCont>
    </div>
</template>

<script setup lang="js">
import ButtomCont from './components/ButtomCont/index.vue'
import { useDeviceStore } from '@/stores/device';
const certificateDate = [
    {
        img: 'src/assets/images/certificate1.png',
        title: '去存证'
    },
    {
        img: 'src/assets/images/certificate2.png',
        title: '去认证'
    },
    {
        img: 'src/assets/images/certificate3.png',
        title: '在线固证'
    }
]
</script>


<style scoped lang="scss">
.grodButtom,
.grodButtomMobile {
    display: flex;
    justify-content: space-between;

    margin-top: 33px;
    margin-bottom: 59px;
}

.grodButtomMobile {
    height: 16.7rem;
    margin-top: 1.5rem;
    margin-right: 1.6rem;
    margin-left: 1.6rem;
    background-color: #f4f4f5;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
    padding: 0 .75rem;
    border-radius: .3rem;
}
</style>