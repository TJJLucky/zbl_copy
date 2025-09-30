<template>
    <div class="LifecycleServices">
        <div class="lifecycle">
            <LifecycleTitle></LifecycleTitle>
            <LifecycleContent></LifecycleContent>
        </div>
    </div>
</template>

<script setup lang="js">
import LifecycleTitle from './components/LifecycleTitle/index.vue'
import LifecycleContent from './components/LifecycleContent/index.vue'
</script>

<style scoped lang="scss">
.LifecycleServices {
    width: 100vw;
    height: 1000px;
    background-color: $bg-primary ;
    margin-top: 54px;
    display: flex;
    justify-content: center;
    position: relative;

    .lifecycle {
        width: $container-width;
        min-width: $container-width;
        position: relative;

    }
}
</style>