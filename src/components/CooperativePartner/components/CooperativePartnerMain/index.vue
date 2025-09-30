<template>
  <div class="CooperativePartnerMain">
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
</template>

<script setup lang="js">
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
</style>