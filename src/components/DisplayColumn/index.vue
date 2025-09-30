<template>
    <div class="displayColumn">
        <div class="banner">
            <div class="bannerMain">
                <div class="title">
                    中国版权链
                </div>
                <div class="content">
                    链接中国版权未来
                </div>
                <div class="button">
                    去校验
                </div>
            </div>
            <div class="earthImg">
                <img class="img" src="@\assets\images\earth-img.png" alt="">
            </div>
        </div>
    </div>
</template>
<script setup lang="js">

</script>
<style scoped lang="scss">
.displayColumn {
    width: 100%;
    height: 467px;

    display: flex;
    justify-content: center;
    background-color: $bg-dark;

    .banner {
        height: 100%;
        width: $container-width;
        min-width: $container-width;

        display: flex;
        justify-content: space-between;
        overflow: hidden;

        .bannerMain {
            color: $text-light;
            margin: 121px 0 0 71px;

            .title {
                font-size: 50px;

            }

            .content {
                font-size: 22px;
            }

            .button {
                margin-top: 65px;
                width: 191px;
                height: 43px;
                font-size: 16px;
                line-height: 43px;
                text-align: center;
                border-radius: 22px;
                background: linear-gradient(139deg, #88a8f4 4%, #2c61df 97%);
                cursor: pointer;
            }
        }

        .earthImg {
            height: 714px;
            width: 714px;
            margin-top: 64px;

            @keyframes rotateion {
                0% {
                    transform: rotate(0deg);
                }

                100% {
                    transform: rotate(1turn);
                }
            }

            .img {
                height: 100%;
                width: 100%;
                animation: rotateion 100s linear infinite;
            }
        }
    }
}
</style>