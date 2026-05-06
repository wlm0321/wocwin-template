<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-14 17:36:31
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-19 12:42:28
 * @Description: 
 * @FilePath: \ztportal-web\src\App.vue
 * 
-->
<template>
  <div id="app">
    <template v-if="!ifPC">
      <ScaleBox>
        <!-- <div class="env_tag" v-if="ENV !== 'production'">{{ ENV }}</div> -->
        <router-view v-if="isRouterAlive" />
      </ScaleBox>
    </template>
    <template v-else>
      <router-view v-if="isRouterAlive" />
    </template>
  </div>
</template>
<script setup lang="ts">
import { ifPc } from "@/utils/index";
import ScaleBox from "@/components/scaleBox/index.vue";
// const ENV = computed(() => {
//   return import.meta.env.VITE_APP_ENV;
// });
let ifPC = ref(ifPc());

const isRouterAlive = ref(true);
const reload = () => {
  isRouterAlive.value = false;
  nextTick(() => {
    isRouterAlive.value = true;
  });
};
onMounted(() => {
  window.addEventListener("resize", () => {
    // console.log(ifPc(), "document.body.offsetWidth < 993");
    ifPC.value = ifPc(); // 小于993视为平板及手机
  });
});
provide("reload", reload);
</script>
<style lang="scss">
body {
  overflow-x: hidden;
  margin: 0px;
  background-color: #f6f6f6 !important;
}

#app {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  // overflow: hidden;
  // overflow-y: scroll;
  font-variant: tabular-nums;
  color: #2c3e50;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  .env_tag {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 901;
    padding: 0 6px;
    font-size: 12px;
    color: #ffffff;
    background-color: red;
    border-radius: 0 0 0 4px;
  }
}
</style>
