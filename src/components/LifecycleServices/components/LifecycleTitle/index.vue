<template>
    <div class="LifecycleTitle" v-if="useDeviceStore().isPc()">
        <div class="title">版权全生命周期服务</div>
        <div class="subTitle">Copyright full lifecycle service</div>
    </div>
    <div class="LifecycleTitleMobile" v-else>
        <div class="title">版权全生命周期服务</div>
        <div class="subTitle">Copyright full lifecycle service</div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.LifecycleTitle {
    text-align: center;

    .title {
        font-size: 30px;
    }

    .subtitle {
        font-size: $font-size-md;
    }
}

.LifecycleTitleMobile {
    text-align: center;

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