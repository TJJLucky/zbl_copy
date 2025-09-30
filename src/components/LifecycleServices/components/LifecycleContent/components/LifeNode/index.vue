<template>
    <div class="LifeNode" :class="{ active: index == 8 }" v-if="useDeviceStore().isPc()">
        <div class="img">
            <img :src="lifeNode.img">
        </div>
        <div class="title">{{ lifeNode.title }}</div>
    </div>
    <div class="LifeNodeMobile" :class="{ active: index == 4 }" v-else>
        <div class="img">
            <img :src="lifeNode.img">
        </div>
        <div class="title">{{ lifeNode.title }}</div>
    </div>
</template>

<script setup lang="js">

import { useDeviceStore } from '@/stores/device';
const props = defineProps({
    lifeNode: {
        type: Object,
        default: {
            img: 'src/assets/images/LifecycleServices/LifecycleServices1.png',
            title: '版权创作'
        },
    },
    index: {
        type: Number,
        default: 8
    }
})
</script>

<style scoped lang="scss">
.LifeNode {

    width: 379px;
    height: 242px;

    position: absolute;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;

    padding: 17px;
    padding-bottom: 0;

    color: #000;
    box-shadow: 8px 10px 30px 0 rgba(233, 236, 253, .5);
    border-radius: 10px;
    cursor: pointer;

    &:hover {
        background: linear-gradient(180deg, #88a7f4, #2c61df), linear-gradient(180deg, #88a7f4, #2c61df);
        color: $text-light;
    }

    &.active {
        background: linear-gradient(180deg, #88a7f4, #2c61df), linear-gradient(180deg, #88a7f4, #2c61df);
        color: $text-light;
    }

    .img {
        width: 249px;
        height: 150px;
        padding: 13px;

        img {
            width: 100%;
            height: 100%;
        }
    }

    .title {
        text-rendering: optimizeLegibility;

        font-size: 16px;
        font-family: "PingFangSC-Regular";
        width: 100%;
        height: 54px;
        border-top: 1px solid rgba(233, 236, 253, .5);
        padding-top: 14px;
        text-align: center;
        border-color: rgba(233, 236, 253, .5);
    }
}

.LifeNodeMobile {
    width: 10.6rem;
    height: 10.75rem;
    border-radius: .5rem;
    padding: 1rem .7rem;
    margin-bottom: 1.3rem;
    -webkit-box-shadow: .4rem .5rem 1.5rem 0 rgba(233, 236, 253, .5);
    box-shadow: .4rem .5rem 1.5rem 0 rgba(233, 236, 253, .5);
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -webkit-box-orient: vertical;
    -webkit-box-direction: normal;
    -ms-flex-direction: column;
    flex-direction: column;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    -webkit-box-pack: end;
    -ms-flex-pack: end;
    justify-content: flex-end;
    font-family: PingFangSC-Regular;

    .img {
        border-bottom: .05rem solid hsla(0, 0%, 59.2%, .15);
        margin-bottom: .76rem;
        padding-bottom: 1.17rem;

        img {
            height: 5.25rem;
        }
    }

    &.active {
        background: -webkit-gradient(linear, left top, left bottom, from(#88a7f4), to(#2c61df));
        background: linear-gradient(180deg, #88a7f4, #2c61df);
        color: #fff;
        border-bottom: .05rem solid hsla(0, 0%, 59.2%, .15);

    }
}
</style>