<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-07 14:19:42
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 11:29:50
 * @Description: 
 * @FilePath: \ztportal-admin\src\layout\components\Header\components\CollapseIcon.vue
 * 
-->
<template>
  <el-icon class="collapse-icon" @click="changeCollapse">
    <component :is="globalStore.isCollapse ? 'expand' : 'fold'"></component>
  </el-icon>
</template>

<script setup lang="ts">
import { useGlobalStore } from "@/store/modules/global";

const globalStore = useGlobalStore();
const changeCollapse = () => globalStore.setGlobalState("isCollapse", !globalStore.isCollapse);
</script>

<style scoped lang="scss">
.collapse-icon {
  margin-right: 15px;
  font-size: 22px;
  cursor: pointer;
  color: var(--el-text-color-primary);
}
</style>
