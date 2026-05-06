<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-10-19 11:19:27
 * @Description: 
 * @FilePath: \ztportal-web\src\layout\components\Header\components\Avatar.vue
 * 
-->
<template>
  <div class="avatar">
    <img v-if="avatarImg" :src="avatarImg" class="avatar" alt="avatar" />
    <span v-else>{{ lastName }}</span>
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from "@/store/modules/user";
import { isString, isArray } from "@/utils/is";
const userStore = useUserStore();
const { userInfo } = storeToRefs(userStore);
const lastName = computed(() => disposeName(userStore.name));
const avatarImg = computed(() => userInfo.value.avatar);

const disposeName = (val: unknown) => {
  if (val && isString(val)) {
    return val.slice(0, 1);
  }
  if (isArray(val)) {
    return val[0].slice(0, 1);
  }
};
</script>

<style scoped lang="scss">
.avatar {
  width: 40px;
  height: 40px;
  overflow: hidden;
  text-align: center;
  cursor: pointer;
  border-radius: 50%;
  background-color: #e3ecff;
  line-height: 40px;
  color: $primary-default-color;
}
</style>
