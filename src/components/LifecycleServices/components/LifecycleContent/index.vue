<template>
    <div class="LifecycleContent" v-if="useDeviceStore().isPc()">
        <LifeNode :class="`pos${index}`" :lifeNode="item" v-for="(item, index) in LifecycleContentData" :key="index"
            :index="index"></LifeNode>
    </div>
    <div class="LifecycleContentMobile" v-else>
        <LifeNode :lifeNode="item" v-for="(item, index) in LifecycleContentDataMobile" :key="index" :index="index">
        </LifeNode>
    </div>
</template>

<script setup lang="js">
import LifeNode from './components/LifeNode/index.vue'
import { useDeviceStore } from '@/stores/device';
const LifecycleContentData = [
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices1.png',
        title: '版权创作'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices2.png',
        title: '版权资产内容'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices3.png',
        title: '版权资产管理'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices4.png',
        title: '版权线上存证'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices5.png',
        title: '版权认证'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices6.png',
        title: '侵权监测'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices7.png',
        title: '在线取证'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices8.png',
        title: '版权维权'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices9.png',
        title: '价值变现'
    },
]
const LifecycleContentDataMobile = [
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices1.png',
        title: '版权创作'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices2.png',
        title: '版权资产内容'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices3.png',
        title: '版权资产管理'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices8.png',
        title: '版权维权'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices9.png',
        title: '价值变现'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices4.png',
        title: '版权线上存证'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices7.png',
        title: '在线取证'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices6.png',
        title: '侵权监测'
    },
    {
        img: 'src/assets/images/LifecycleServices/LifecycleServices5.png',
        title: '版权认证'
    },

]
</script>

<style scoped lang="scss">
.LifecycleContent {
    margin-top: 60px;
    width: 100%;
    position: relative;

    .pos0 {
        top: 0;
        left: 0;
    }

    .pos1 {
        top: 0;
        left: 407px;
    }

    .pos2 {
        top: 0;
        right: 0;
    }

    .pos3 {
        top: 270px;
        right: 0;
    }

    .pos4 {
        top: 540px;
        right: 0;
    }

    .pos5 {
        top: 540px;
        left: 407px;
    }

    .pos6 {
        top: 540px;
        left: 0;
    }

    .pos7 {
        top: 270px;
        left: 0;
    }

    .pos8 {
        top: 270px;
        left: 407px;
    }
}

.LifecycleContentMobile {
    width: 34.3rem;
    margin: 0 auto;
    margin-top: 1.9rem;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    -ms-flex-wrap: wrap;
    flex-wrap: wrap;
    -webkit-box-pack: justify;
    -ms-flex-pack: justify;
    justify-content: space-between;
}
</style>