<template>
    <div class="grodButtom">
        <ButtomCont :certificate="certificateDate[0]"></ButtomCont>
        <ButtomCont :certificate="certificateDate[1]"></ButtomCont>
        <ButtomCont :certificate="certificateDate[2]"></ButtomCont>
    </div>
</template>

<script setup lang="js">
import ButtomCont from './components/ButtomCont/index.vue'

const certificateDate = [
    {
        img: 'src/assets/images/certificate1.png',
        title: '去存证'
    },
    {
        img: 'src/assets/images/certificate2.png',
        title: '去认证'
    },
    {
        img: 'src/assets/images/certificate3.png',
        title: '在线固证'
    }
]
</script>


<style scoped lang="scss">
.grodButtom {
    display: flex;
    justify-content: space-between;

    margin-top: 33px;
    margin-bottom: 59px;
}
</style>