<template>
    <div class="LifeNode" :class="{ active: index == 8 }">
        <div class="img">
            <img :src="lifeNode.img">
        </div>
        <div class="title">{{ lifeNode.title }}</div>
    </div>
</template>

<script setup lang="js">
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
</style>