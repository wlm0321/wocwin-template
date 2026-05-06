<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-14 17:36:31
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 11:09:04
 * @Description: 
 * @FilePath: \ztportal-admin\src\layout\components\Header\ToolBarRight.vue
 * 
-->
<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-08-28 16:12:49
 * @Description: 
 * @FilePath: \ztportal-web\src\layout\components\Header\ToolBarRight.vue
 * 
-->
<template>
  <div class="tool-bar-ri">
    <div class="header-icon">
      <!-- <Language id="language" /> -->
      <!-- <SearchMenu id="searchMenu" /> -->
      <!-- <el-tooltip content="主题切换" effect="dark" placement="bottom">
        <ThemeSetting id="themeSetting" />
      </el-tooltip> -->
      <!-- <el-tooltip content="全屏预览" effect="dark" placement="bottom">
        <Fullscreen id="fullscreen" />
      </el-tooltip> -->
    </div>
    <Avatar />
    <userName />
    <!-- <span class="username">{{ username }}</span> -->
  </div>
</template>

<script setup lang="ts">
// import { useUserStore } from "@/store/modules/user";
import userName from "./components/userName.vue";
// import Language from "./components/Language.vue";
// import SearchMenu from "./components/SearchMenu.vue";
// import ThemeSetting from "./components/ThemeSetting.vue";
// import Fullscreen from "./components/Fullscreen.vue";
import Avatar from "./components/Avatar.vue";

// const userStore = useUserStore();
// const username = computed(() => userStore.name || "欢迎回来");
// refresh current page
</script>

<style scoped lang="scss">
.tool-bar-ri {
  display: flex;
  align-items: center;
  justify-content: center;
  padding-right: 15px;

  .header-icon {
    display: flex;
    align-items: center;
  }

  .username {
    margin: 0 20px;
    font-size: 15px;
  }
}
</style>
