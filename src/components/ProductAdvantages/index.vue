<template>
    <div class="productAdvantages">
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
</script>
<style scoped lang="scss">
// 产品优势样式
.productAdvantages {
    width: 100vw;

    display: flex;
    justify-content: center;

    background-color: $bg-secondary;

    .prod {
        width: $container-width;
        margin-top: 48px;
    }

}
</style>