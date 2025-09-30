<template>
  <div class="CooperativePartnerMain" v-if="useDeviceStore().isPc()">
    <div class="swiper">
      <div class="swiperWrap">
        <div class="swiperItem" v-for="i in 8" :key="i">
          <div class="swiperContent" v-for="j in 3" :key="j">
            <div class="img">
              <img :src="`/src/assets/images/CooperativePartner/CooperativePartner${j}${i}.png`" alt="">
            </div>
            <div class="title">{{ CooperativePartnerTitle[i - 1][j - 1] }}</div>
          </div>
        </div>
      </div>
      <div class="swiperWrap">
        <div class="swiperItem" v-for="i in 8" :key="i">
          <div class="swiperContent" v-for="j in 3" :key="j">
            <div class="img">
              <img :src="`/src/assets/images/CooperativePartner/CooperativePartner${j}${i}.png`" alt="">
            </div>
            <div class="title">{{ CooperativePartnerTitle[i - 1][j - 1] }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div class="CooperativePartnerMainMobile" v-else>
    <div class="swiper">
      <div class="swiperWrap">
        <div class="swiperItem" v-for="(columnData, col) in CooperativePartnerMobileData" :key="col">
          <div class="swiperContent" v-for="(data, row) in columnData" :key="row">
            <img :src="data" :alt="`合作伙伴${col}-${row}`">
          </div>
        </div>
      </div>
      <div class="swiperWrap">
        <div class="swiperItem" v-for="(columnData, col) in CooperativePartnerMobileData" :key="col">
          <div class="swiperContent" v-for="(data, row) in columnData" :key="row">
            <img :src="data" :alt="`合作伙伴${col}-${row}`">
          </div>
        </div>
      </div>
      <div class="swiperWrap">
        <div class="swiperItem" v-for="(columnData, col) in CooperativePartnerMobileData" :key="col">
          <div class="swiperContent" v-for="(data, row) in columnData" :key="row">
            <img :src="data" :alt="`合作伙伴${col}-${row}`">
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
import { onBeforeMount } from 'vue';
const CooperativePartnerTitle = [
  [
    "法大大",
    "人民教育出版社",
    "腾讯"
  ],
  [
    "未来电视",
    "bilibili",
    "中国动漫集团"
  ],
  [
    "快手",
    "QQ音乐",
    "鲲鹏大雅"
  ],
  [
    "爱奇艺",
    "阅文集团",
    "百度文库"
  ],
  [
    "优酷",
    "芒果TV",
    "NBA"
  ],
  [
    "咪咕视频",
    "金山",
    "视觉中国"
  ],
  [
    "中国中央电视台",
    "搜狐",
    "新浪"
  ],
  [
    "雅昌",
    "北京工艺美术出版社",
    "日本CODA"
  ]
];
const CooperativePartnerMobileData = []

const InitCooperativePartnerMobileDat = () => {
  CooperativePartnerMobileData.splice(0, CooperativePartnerMobileData.length)
  for (let i = 0; i < 5; i++) {
    const tempArr = []
    for (let j = 0; j < 5; j++) {
      tempArr.push(getImageSrc(i, j))
    }
    CooperativePartnerMobileData.push(tempArr)
  }
}
// 挂载前初始化数据
onBeforeMount(() => {
  InitCooperativePartnerMobileDat()
})

const getImageSrc = (row, col) => {
  // 计算新网格的线性索引 (0-24)
  const index = row * 5 + col

  // 原始数据范围校验
  const originalRow = Math.floor(index / 3) + 1
  const originalCol = (index % 3) + 1

  // 边界处理：超出原始数据范围时使用第一个元素
  if (index >= 24 || originalRow > 8 || originalCol > 3) {
    return '/src/assets/images/CooperativePartner/CooperativePartner11.png'
  }

  return `/src/assets/images/CooperativePartner/CooperativePartner${originalCol}${originalRow}.png`
}

</script>

<style scoped lang="scss">
.CooperativePartnerMain {
  width: 100%;
  height: 100%;
  color: #1e1f25;
  position: relative;
  margin: 40px 0 80px;

  .swiper {
    overflow: hidden;
    position: relative;
    display: flex;

    &::before {
      content: "";
      width: 403px;
      display: block;

      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      background: #fff;
      z-index: 11;
      background: linear-gradient(260deg, hsla(0, 0%, 100%, 0), #fff);
    }

    &:hover .swiperWrap {
      animation-play-state: paused;
    }

    &::after {
      content: "";
      display: block;
      width: 403px;

      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      background: #fff;
      z-index: 11;
      background: linear-gradient(90deg, hsla(0, 0%, 100%, 0), #fff);
    }

    .swiperWrap {

      display: flex;

      position: relative;

      animation: scroll 30s linear infinite;

      @keyframes scroll {
        0% {
          transform: translateX(0);
        }

        100% {
          transform: translateX(-100%);
        }
      }

      .swiperItem {

        padding: 5px;
        margin: 6px;
        margin-bottom: 8px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;

        .swiperContent {

          text-rendering: optimizeLegibility;
          font-family: inherit;
          line-height: inherit;
          font-size: 16px;
          color: #1e1f25;
          list-style: none;
          box-sizing: border-box;
          border-width: 0;
          border-style: solid;
          border-color: #e5e7eb;

          width: 162px;
          height: 176px;
          background: #fff;
          border-radius: 8px;
          margin: 11px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 18px 0;
          box-shadow: 0 3px 29px 1px #f0f2f9;

          .img {
            width: 106px;
            height: 106px;

            img {
              width: 100%;
              height: 100%;
              max-width: 100%;
            }
          }

          .title {
            font-size: $font-size-md;
            margin-top: 12px;
            text-align: center;
          }
        }
      }
    }

  }
}

.CooperativePartnerMainMobile {
  position: relative;
  margin-top: 1.9rem;

  .swiper {
    position: relative;
    display: flex;
    overflow: hidden;

    &::before,
    &::after {
      content: "";
      display: block;
      z-index: 1;

      width: 14.35rem;
      position: absolute;
      top: 0;
      bottom: 0;

    }

    &::before {
      left: 0;
      background: -webkit-gradient(linear, right top, left top, color-stop(5%, hsla(0, 0%, 100%, 0)), to(#fff));
      background: linear-gradient(270deg, hsla(0, 0%, 100%, 0) 5%, #fff);
    }

    &::after {
      right: 0;
      background: -webkit-gradient(linear, left top, right top, color-stop(5%, hsla(0, 0%, 100%, 0)), to(#fff));
      background: linear-gradient(90deg, hsla(0, 0%, 100%, 0) 5%, #fff);
    }

    &:hover .swiperWrap {
      animation-play-state: paused;
    }


    .swiperWrap {
      display: flex;

      position: relative;

      animation: scroll 10s linear infinite;

      @keyframes scroll {
        0% {
          transform: translateX(0);
        }

        100% {
          transform: translateX(-100%);
        }
      }

      .swiperItem {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-around;

        .swiperContent {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          width: 6.1rem;
          height: 6.6rem;
          margin: .48rem .45rem;
          box-shadow: 0 .15rem 1.45rem .05rem #f0f2f9;

          img {
            width: 4.5rem;
            height: 4.5rem;
          }
        }
      }
    }
  }
}
</style>