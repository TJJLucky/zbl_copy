<template>
    <div class="ContentTop" v-if="useDeviceStore().isPc()">
        <div class="left">
            <img src="@/assets/images/CapabilityServices/capabityImg.png">
            <div class="isAlignTop"></div>
        </div>
        <div class="right">
            <div class="rightTop">
                <div class="title">中央网信办等十六部门联合公布国家区块链创新应用试点名单</div>
                <div class="main">
                    为深入开展区块链创新应用工作，中央网信办秘书局、中央宣传部办公厅、最高人民法院办公厅、教育部办公厅、工业和信息化部办公厅、民政局办公厅、司法部办公厅、人力资源社会保障部办公厅、国家卫生健康委办公厅、税务总局办公厅、中国银保监会办公厅、国家能源局综合司、国家外汇局综合近日联合印发通知，办公经地方部门推荐、专家评审、网上公示等程序确定的15个综合性和164个特色领域国家区块链创新应用试点名单。
                </div>
            </div>
            <div class="rightButtom">
                <div class="button">了解更多</div>
                <div class="imgWrap">
                    <img src="@/assets/images/CapabilityServices/contentTopImg.png" alt="">
                </div>
            </div>
        </div>
    </div>
    <div class="ContentTopMobile" v-else>
        <img src="@/assets/images/CapabilityServices/capabityImg.png">
        <div class="title">中央网信办等十六部门联合公布国家区块链创新应用试点名单</div>
    </div>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
</script>

<style scoped lang="scss">
.ContentTop {
    position: relative;
    height: 336px;
    padding: 28px 32px 32px 38px;
    border-radius: 8px;
    -webkit-box-shadow: 10px 10px 14px 2px #1c2229, 0 0 20px 10px #2a323b;
    box-shadow: 10px 10px 14px 2px #1c2229, 0 0 20px 10px #2a323b;
    display: flex;
    justify-content: space-between;

    .left {
        flex: 1;
        content: "top-lift";

        img {
            width: 509px;
            height: 257px;
        }

        .isAlignTop {
            margin-top: 20px;
            width: 13px;
            height: 2px;
            background: #fff;
        }
    }

    .right {
        width: 595px;
        height: 257px;
        display: flex;

        flex-direction: column;

        justify-content: space-between;

        color: $text-light;

        .rightTop {
            .title {
                font-size: 18px;
                font-family: PingFang-Medium;
            }

            .main {
                margin-top: 19px;
                font-size: 12px;
                line-height: 18px;
                font-family: PingFangSC-Regular;
            }

        }

        .rightButtom {
            display: flex;
            justify-content: space-between;
            align-items: flex-end;

            .button {
                width: 119px;
                height: 33px;
                text-align: center;
                line-height: 33px;
                border: 1px solid #fff;
                cursor: pointer;
            }

            .imgWrap {
                position: absolute;
                bottom: 36px;
                right: 32px;
                width: 87px;
                height: 72px;

                img {
                    max-width: 100%;
                    height: auto;
                }
            }
        }
    }
}

.ContentTopMobile {
    width: 34.3rem;
    margin: 0 auto;
    border-radius: .4rem;
    padding-top: 1.1rem;
    padding-bottom: 1.6rem;
    margin-top: 2.1rem;
    background-color: #2a323b;
    -webkit-box-shadow: .5rem .5rem .7rem .1rem #1c2229, -.55rem -.5rem .7rem .1rem #2a323b;
    box-shadow: .5rem .5rem .7rem .1rem #1c2229, -.55rem -.5rem .7rem .1rem #2a323b;

    img {
        width: 31.5rem;
        margin: 0 auto;
    }

    .title {
        margin-top: 1rem;
    }

}
</style>