import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useDeviceStore = defineStore('device', () => {
  const device = ref("pc")
  const Device = {
    Mobile: "mobile",
    Pc: "pc"
  }
  const isPc = () => {
    return device.value == Device.Pc
  }
  const resizeChange = () => {
    // 用机型之类的条件来判断
    const width = document.documentElement.clientWidth
    // 先判断 UA 是否为移动端设备（手机&平板）
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      device.value = Device.Mobile
    } else {
      // 如果为桌面设备，再根据页面宽度判断是否需要切换为移动端展示
      if (width < 992) {
        device.value = Device.Mobile
      } else {
        device.value = Device.Pc
      }
    }
    console.log(device.value)
  }
  return { isPc, resizeChange }
})
