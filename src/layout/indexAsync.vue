<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-11-01 09:27:49
 * @Description: 
 * @FilePath: \ztportal-web\src\layout\indexAsync.vue
 * 
-->
<template>
  <suspense>
    <template #default>
      <div class="default">
        <transition
          appear
          name="fade-transform"
          enter-active-class="animate__animated animate__fadeIn"
          leave-active-class="animate__animated animate__fadeOut"
          mode="out-in"
        >
          <component :is="LayoutComponents[layout]" />
        </transition>
      </div>
    </template>
    <template #fallback>
      <Loading />
    </template>
  </suspense>
  <ThemeDrawer />
</template>
<script setup lang="ts" name="layoutAsync">
import { defineAsyncComponent } from "vue";
import "animate.css";
import type { Component } from "vue";
import mittBus from "@/utils/mittBus";
import { LayoutType } from "@/store/interface";
import { useGlobalStore } from "@/store/modules/global";
import Loading from "@/components/Loading/index.vue";
import ThemeDrawer from "@/layout/components/ThemeDrawer/index.vue";
import { storeToRefs } from "pinia";
import { useTheme } from "@/hooks/useTheme";
const LayoutComponents: Record<LayoutType, Component> = {
  vertical: defineAsyncComponent(() => import("@/layout/LayoutVertical/index.vue")),
  classic: defineAsyncComponent(() => import("@/layout/LayoutClassic/index.vue")),
  transverse: defineAsyncComponent(() => import("@/layout/LayoutTransverse/index.vue")),
  columns: defineAsyncComponent(() => import("@/layout/LayoutColumns/index.vue"))
};
// console.log(LayoutComponents);
const globalStore = useGlobalStore();
// const userStore = useUserStore();
// 全局样式 设置
//Pinia状态管理
// 使用 pinia 进行状态管理设置主题色，在页面加载时先判断本地是否已经设置主题色，如果没有就取默认值，如果有进行设置即可。
// 每次点击设置主题色进行颜色修改即可，pinia 结合storeToRefs也是响应式的，页面可以实时相应你所设置的主题色。
const { changePrimary } = useTheme();
const { primary, layout } = storeToRefs(globalStore);
mittBus.on("anewRefresh", (val: any) => {
  console.log(val);
  // globalStore.setGlobalState("isMainShow", val);
});

onMounted(() => {
  changePrimary(primary.value);
});
onUnmounted(() => {});
</script>

<style scoped lang="scss">
.layout {
  min-width: 730px;
}
.default {
  width: 100%;
  height: 100%;
}
.animate__fadeOut {
  animation-duration: 0.2s;
}
.animate__fadeIn {
  animation-duration: 0.6s;
}
</style>
