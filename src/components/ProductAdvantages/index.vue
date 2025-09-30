<template>
    <div class="productAdvantages" v-if="useDeviceStore().isPc()">
        <div class="prod">
            <GrodTop></GrodTop>
            <GrodMain></GrodMain>
            <GrodButtom></GrodButtom>
        </div>
    </div>
    <div class="productAdvantagesMobile" v-else>
        <div class="prod">
            <GrodTop></GrodTop>
            <GrodMain></GrodMain>
            <GrodButtom></GrodButtom>
        </div>
    </div>
</template>
<script setup lang="js">
import GrodTop from './components/GrodTop/index.vue'
import GrodMain from './components/GrodMain/index.vue'
import GrodButtom from './components/GrodButtom/index.vue'
import { useDeviceStore } from '@/stores/device';
</script>
<style scoped lang="scss">
// 产品优势样式
.productAdvantages,
.productAdvantagesMobile {
    width: 100vw;

    display: flex;
    justify-content: center;

    background-color: $bg-secondary;

    .prod {
        width: $container-width;
        margin-top: 48px;
    }
}

.productAdvantagesMobile {
    text-align: center;
    background-color: #eaecef;
    padding-top: 1.75rem;
    padding-bottom: 3rem;

    .prod {
        width: 100%;
        margin: 0;

    }
}
</style>