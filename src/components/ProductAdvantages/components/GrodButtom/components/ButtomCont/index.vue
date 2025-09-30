<template>
    <div class="ButtomCont" v-if="useDeviceStore().isPc()">
        <div class="certificateImg">
            <img :src="certificate.img" alt="">
        </div>
        <div class="contButtom">
            <div class="title">{{ certificate.title }}</div>
            <div class="iconWrap">
                <img class="icon"
                    src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAoCAIAAADBrGu+AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAQKADAAQAAAABAAAAKAAAAADvE348AAACFUlEQVRYCWNU1jRmGMqAaSg7HuT2UQ8MdAyOxsBoDFAYAqNJiMIApFj7aAxQHIQUGjAaA0QHoKmJ4eF9W3OzUonWQZRCZiFRKaIUUqzI1dnB29PNwszk799/p8+co9g8qAH088Ct23fMzYylJCUszU0+fPh48fJVqviBfh748+fPzt377G2tREWE7Wytnjx9fuPmLcr9QD8PAN3669cvoB9cnOwFBQWcHW1v3rpz7/4DCv1A71Lo3bv3ccnZz56/YGZmntDbZmVpRqEHGMnrkXFzcRka6DEykmm7oqJCTUURExPTt2/f45Ozzl+8TKZBDAxkemDrhhXqaipk24qs8f6Dh65ewcgiJLHJTEKv37whyRo8ir9//4FHlqAUmTEANFdaSpKR3DRkbKTf3d4ITELAzBAenfz8xUuCDsWlgAWXBEHxp8+eE1SDVYGqilJdVSnQ9cDaIDE1hxLXA80nMwlhdRkxgpKSEvNmTebn5wOmnJSM/Lv3HhCjC48aunpAgJ9/wewpkhLiwEotp7D8wqUreFxGpBT9PMDJyTFnxkRlJYX///9X1jQfPHSUSCfiV0Y/D4SHBBro6wBd09E9cf2mrfidRbws+ZmYeDsgKq9evwHMr8tXrZu7YAmpevGoJ78YxWMoPaXol4Ro5KtRD9AoYIk2djQGiA4qGikcjQEaBSzRxo7GANFBRSOFozFAo4Al2lgA316MSZo9lDIAAAAASUVORK5CYII=">
            </div>
        </div>
    </div>
    <img class="ButtomContMobile" :src="certificate.img" alt="" v-else>
</template>

<script setup lang="js">
import { useDeviceStore } from '@/stores/device';
const props = defineProps({
    certificate: {
        type: Object,
        default: {
            img: 'src/assets/images/certificate1.png',
            title: '去存证'
        }
    }
})

</script>


<style scoped lang="scss">
.ButtomCont {
    padding: 25px 33px;
    background: #fff;

    width: 303px;
    height: 466px;
    box-sizing: content-box;


    .certificateImg {
        width: 303px;
        height: 392px;

        img {
            width: 100%;
        }
    }

    .contButtom {
        margin-top: 30px;
        border-top: 1px solid hsla(0, 0%, 59.2%, .3);
        padding-top: 19px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: $font-size-md;
        cursor: pointer;

        .title {}

        .iconWrap {
            .icon {
                width: 32px;
                height: 20px;
            }
        }
    }
}

.ButtomContMobile {
    width: 10.3rem;
    height: 14.6rem;
}
</style>