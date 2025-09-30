<template>
    <div class="CredibilityTitle" v-if="useDeviceStore().isPc()">
        <div class="title">公信力节点</div>
        <div class="subTitle">Credibility node</div>
    </div>
    <div class="CredibilityTitleMobile" v-else>
        <div class="title">公信力节点</div>
        <div class="subTitle">Credibility node</div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
</script>


<style scoped lang="scss">
.CredibilityTitle {
    text-align: center;
    margin-top: 48px;

    .title {
        font-size: 30px;
    }

    .subTitle {
        font-size: $font-size-md;
    }
}

.CredibilityTitleMobile {
    .title {
        font-family: PingFangSC-Semibold;
        font-size: 1.5rem;
    }

    .subTitle {
        font-size: .8rem;
        -webkit-transform: scale(.8);
        transform: scale(.8);
    }
}
</style>