<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-09-25 08:59:28
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-18 09:56:17
 * @Description: 
 * @FilePath: \ztportal-admin\src\components\scaleBox\index.vue
 * 
-->
<template>
  <div
    class="ScaleBox"
    :style="{
      width: width + 'px',
      height: height + 'px'
    }"
  >
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, reactive, ref } from "vue";
import { debounce } from "@/utils/scale";
let scale = reactive({
  w: 1,
  h: 1
});
let width = ref(window.innerWidth);
let windowWidth = ref(window.innerWidth);
let height = ref(window.innerHeight);
let windowHeight = ref(window.innerHeight);
let getScale = () => {
  let w = windowWidth.value / width.value;
  const h = windowHeight.value / height.value;
  console.log(windowWidth.value, "getScale", width.value, w);
  if (window.innerWidth <= 800 || window.innerHeight <= 600) {
    let scale = w < h ? w : h;
    return [scale, scale];
  }

  if (w >= 1) {
    w = 1;
    width.value = windowWidth.value;
    height.value = windowHeight.value;
  }
  return [h, w];
};
let setScale = () => {
  // 缩放比
  windowWidth.value = window.innerWidth;
  windowHeight.value = window.innerHeight;
  scale.h = getScale()[0];
  scale.w = getScale()[1];
  // console.log(scale.w);
};
let reCalc = debounce(setScale, 100);
onMounted(() => {
  setScale();
  window.addEventListener("resize", reCalc);
});
onUnmounted(() => {
  window.removeEventListener("resize", reCalc);
});
</script>

<style lang="scss" scoped>
.ScaleBox {
  position: absolute;
  transform: scale(v-bind("scale.w")) translate(0%, 0%);
  display: flex;
  flex-direction: column;
  transform-origin: top left;
  left: 0%;
  top: 0%;
  transition: 0.1s;
  z-index: 999;
}
</style>
