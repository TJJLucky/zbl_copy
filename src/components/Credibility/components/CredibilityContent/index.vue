<template>
    <div class="CredibilityContent" v-if="useDeviceStore().isPc()">
        <CredibItem v-for="(item, index) in CredibItemData" ::key="index" :credib-item="item"></CredibItem>
    </div>
    <div class="CredibilityContentMobile" v-else>
        <CredibItem v-for="(item, index) in CredibItemData" ::key="index" :credib-item="item"></CredibItem>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
import CredibItem from './components/CredibItem/index.vue'

const CredibItemData = [
    {
        title: "中国版权协会",
        img: "src/assets/images/Credibility/Credibility1.png"
    },
    {
        title: "国家版权创新基地",
        img: "src/assets/images/Credibility/Credibility2.png"
    },
    {
        title: "国家版权创新基地",
        img: "src/assets/images/Credibility/Credibility3.png"
    },
    {
        title: "国家版权创新基地",
        img: "src/assets/images/Credibility/Credibility4.png"
    },
    {
        title: "中国动漫集团",
        img: "src/assets/images/Credibility/Credibility5.png"
    },
    {
        title: "人民教育出版社",
        img: "src/assets/images/Credibility/Credibility6.png"
    },
    {
        title: "咪咕",
        img: "src/assets/images/Credibility/Credibility7.png"
    },
    {
        title: "金山",
        img: "src/assets/images/Credibility/Credibility8.png"
    },
]

</script>

<style scoped lang="scss">
.CredibilityContent {
    margin: 68px 0 47px;
    width: 100%;

    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    align-items: center;
}

.CredibilityContentMobile {
    width: 34.3rem;
    margin: 0 auto;
    margin-top: 2.1rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: start;
    -ms-flex-pack: start;
    justify-content: flex-start;
    gap: 1rem;
}
</style>