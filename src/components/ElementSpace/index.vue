<template>
    <div class="ElementSpace">
        <div class="ElementSpaceWrap">
            <ElementSpaceTitle></ElementSpaceTitle>
            <ElementSpaceMain></ElementSpaceMain>
        </div>
    </div>
</template>

<script setup lang="js">
import ElementSpaceTitle from './components/ElementSpaceTitle/index.vue'
import ElementSpaceMain from './components/ElementSpaceMain/index.vue'
</script>

<style scoped lang="scss">
.ElementSpace {
    width: 100%;
    display: flex;
    justify-content: center;

    .ElementSpaceWrap {
        width: $container-width;
        min-width: $container-width;
        background-color: #fafafa;

    }
}
</style>