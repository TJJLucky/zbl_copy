<template>
    <div class="grodTop" v-if="useDeviceStore().isPc()">
        <div class="title">产品优势</div>
        <div class="subTitle"> Product advantages</div>
    </div>
    <div class="grodTopMobile" v-else>
        <div class="title">产品优势</div>
        <div class="subTitle"> Product advantages</div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
</script>


<style scoped lang="scss">
.grodTop,
.grodTopMobile {
    text-align: center;

    .title {
        font-size: 30px;
    }

    .subTitle {
        font-size: $font-size-md;
    }
}

.grodTopMobile {
    .title {
        font-family: PingFangSC-Semibold;
        font-size: 1.5rem;
    }

    .subTitle {
        font-size: .8rem;
        transform: scale(.8);
    }
}
</style>