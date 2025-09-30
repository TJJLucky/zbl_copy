<template>
    <div class="CredibItem">
        <div class="title">{{ credibItem.title }}</div>
        <div class="img"><img :src="credibItem.img">
        </div>
    </div>
</template>

<script setup lang="js">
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
</style>