<template>
    <div class="mainBlock" v-if="useDeviceStore().isPc()">
        <div class="blockLeft">
            <div class="blockTitle">{{ mainBlock.title }} </div>
            <div class="blockContent">{{ mainBlock.content }} </div>
        </div>
        <div class="blockImg">
            <img :src="mainBlock.img" :alt="mainBlock.title">
        </div>
    </div>
    <div class="mainBlockMobile" v-else>
        <img :src="mainBlock.img" :alt="mainBlock.title">
        <div class="blockTitle">{{ mainBlock.title }} </div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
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
.mainBlock,
.mainBlockMobile {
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

.mainBlockMobile {
    margin-bottom: 1.1rem;
    width: 16.6rem;
    height: 3.5rem;
    background-color: #fff;
    padding: 0 1.6rem;
    border-radius: .3rem;
    display: flex;
    align-items: center;

    img {
        width: 3.64rem;
        height: 2.94rem;
        margin-right: 1.24rem;
        vertical-align: middle;
    }

}
</style>