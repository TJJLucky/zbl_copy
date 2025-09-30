<template>
  <div class="ElementSpaceItem">
    <div class="top">
      <img :src="ElementSpaceItem.img" :alt="ElementSpaceItem.title">
    </div>
    <div class="bottom">
      <div class="name">{{ ElementSpaceItem.title }}</div>
      <div class="button">
        <button class="black">预览</button>
        <button class="ash">制作</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="js">
const props = defineProps({
  ElementSpaceItem: {
    type: Object,
    default: {
      img: "src/assets/images/ElementSpace/ElementSpace1.png",
      title: "妙想天地展厅"
    }
  }
})
</script>

<style scoped lang="scss">
.ElementSpaceItem {
  width: 382px;
  height: 268px;
  background-color: #fff;
  margin-bottom: 26px;

  .top {
    width: 100%;
    height: 190px;

    img {
      width: 100%;
      height: 100%;
    }
  }

  .bottom {
    padding: 7px 9px 8px;

    .name {
      font-size: 14px;
      font-family: PingFangSC_Medium;
      text-align: left;
    }

    .button {
      display: flex;
      align-items: center;
      margin-top: 8px;
      justify-content: space-between;

      .black,
      .ash {
        font-weight: 500;
        border-radius: 10px;
        padding: 0;
        outline: none;
        background: none;
        font-family: PingFangSC_Regular;
        width: 72px;
        height: 28px;
        line-height: 28px;
        text-align: center;
        font-size: 14px;
        border-radius: 14px;
        font-family: PingFang-Medium;
        cursor: pointer;
      }

      .black {
        background-color: hsla(0, 0%, 90.2%, .7);
        color: #17191a;
        border: .5px solid #17191a;
      }

      .ash {
        background-color: hsla(0, 0%, 90.2%, .7);
        color: rgba(23, 25, 26, .3);
        border: .5px solid rgba(23, 25, 26, .3);
      }
    }
  }
}
</style>