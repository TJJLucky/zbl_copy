<template>
    <div class="mainBlock">
        <div class="blockLeft">
            <div class="blockTitle">{{ mainBlock.title }} </div>
            <div class="blockContent">{{ mainBlock.content }} </div>
        </div>
        <div class="blockImg">
            <img :src="mainBlock.img" :alt="mainBlock.title">
        </div>
    </div>
</template>

<script setup lang="js">
const props = defineProps({
    mainBlock: {
        type: Object,
        default: {
            title: '安全性',
            content: '基于区块链技术，确保作品存证数据不可篡改，保障版权信息安全可靠。',
            img: 'src/assets/images/icon-security.png',
        },
    }
})

</script>


<style scoped lang="scss">
.mainBlock {
    display: flex;
    align-items: center;
    margin-bottom: 39px;

    .blockLeft {
        width: 384px;

        .blockTitle {
            font-size: 20px;
        }


        .blockContent {
            font-family: PingFangSC-Regular;
            margin-top: 10px;
            font-size: $font-size-xs;
            line-height: 17px;
        }
    }

    .blockImg {
        margin-left: 50px;

        img {
            width: 90px;
        }
    }
}
</style>