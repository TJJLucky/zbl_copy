<template>
    <div class="ElementSpaceMain">
        <ElementSpaceItem v-for="(item, index) in ElementSpaceItemData" :key="index" :-element-space-item="item">
        </ElementSpaceItem>
    </div>
</template>

<script setup lang="js">
import ElementSpaceItem from './components/ElementSpaceItem/index.vue'
const ElementSpaceItemData = [
    {
        title: "妙想天地展厅",
        img: "src/assets/images/ElementSpace/ElementSpace1.png",
    },
    {
        title: "简约前厅03",
        img: "src/assets/images/ElementSpace/ElementSpace2.png",
    },
    {
        title: "简约前厅02",
        img: "src/assets/images/ElementSpace/ElementSpace3.png",
    },
    {
        title: "智慧生活体验馆",
        img: "src/assets/images/ElementSpace/ElementSpace4.png",
    },
    {
        title: "简约前厅01",
        img: "src/assets/images/ElementSpace/ElementSpace5.png",
    },
    {
        title: "智行空间",
        img: "src/assets/images/ElementSpace/ElementSpace6.png",
    },
]

</script>

<style scoped lang="scss">
.ElementSpaceMain {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-top: 46px;
    margin-bottom: 40px;

}
</style>