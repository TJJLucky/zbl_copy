<template>
    <div class="CredibItem" v-if="useDeviceStore().isPc()">
        <div class="title">{{ credibItem.title }}</div>
        <div class="img"><img :src="credibItem.img">
        </div>
    </div>
    <div class="CredibItemMobile" v-else>
        <div class="title">{{ credibItem.title }}</div>
        <img :src="credibItem.img">
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
const props = defineProps({
    credibItem: {
        type: Object,
        default: {
            img: "src/assets/images/Credibility/Credibility1.png",
            title: "中国版权协会"
        }
    }
})
</script>

<style scoped lang="scss">
.CredibItem {
    font-family: inherit;
    line-height: inherit;
    font-size: 16px;
    color: #242526;
    border-width: 0;
    border-style: solid;
    border-color: #e5e7eb;
    width: 280px;
    height: 213px;
    background: #fff;
    margin-bottom: 20px;
    padding: 20px 18px 22px 18px;

    .title {
        text-align: center;
        font-size: 16px;
        font-family: PingFangSC-Semibold;
    }

    .img {
        margin-top: 26px;
        width: 243px;
        height: 130px;
        background: #1e1f25;

        img {
            max-width: 100%;
            height: auto;
        }
    }

}

.CredibItemMobile {
    width: 10.75rem;
    height: 8.45rem;
    font-family: PingFang-Medium;
    background-color: #fff;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;

    .title {
        font-size: .9rem;
        margin-bottom: .6rem;
    }

    img {
        width: 9.35rem;
        height: 5rem;
        max-width: 100%;
    }
}
</style>