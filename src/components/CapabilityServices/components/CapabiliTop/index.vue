<template>
    <div class="CapabiliTop" v-if="useDeviceStore().isPc()">
        <div class="title">产品能力与服务</div>
        <div class="subTitle">Product capability and service</div>
    </div>
    <div class="CapabiliTopMobile" v-else>
        <div class="title">产品能力与服务</div>
        <div class="subTitle">Product capability and service</div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';

</script>


<style scoped lang="scss">
.CapabiliTop {
    text-align: center;
    color: $text-light;
    margin-top: 54px;

    .title {
        font-size: 30px;
    }

    .subtitle {
        font-size: $font-size-md;
    }
}

.CapabiliTopMobile {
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