<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-29 14:56:15
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 11:32:25
 * @Description: 
 * @FilePath: \ztportal-admin\src\layout\components\Header\components\userName.vue
 * 
-->
<template>
  <div class="userName ml10">
    <el-dropdown @visible-change="openDropdown" ref="dropdown" v-if="dropdownShow">
      <div class="dropdown_name flx-center">
        <div class="flex-direction-c headline">
          <div class="name" :style="{ color: '#333333' }">{{ name }}</div>
          <!-- <div class="post mt6" :style="{ color: '#ffffff' }">{{ userInfo.postName || "" }}</div> -->
        </div>
        <el-icon :size="12" class="el-icon--right ml10" :class="activeDropdown ? 'tran-rotata180' : 'tran-rotata0'"
          ><arrow-down />
          <!-- <ArrowUp /> -->
        </el-icon>
      </div>
      <template #dropdown>
        <el-dropdown-menu class="user_info">
          <!-- <el-dropdown-item @click="changeConfigurationSystem('information')">
            <el-icon>
              <User />
            </el-icon>
            {{ $t("header.personalData") }}
          </el-dropdown-item> -->
          <el-dropdown-item @click="logout" divided>
            <el-icon>
              <SwitchButton />
            </el-icon>
            {{ $t("header.logout") }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
    <!-- infoDialog -->
    <InfoDialog ref="infoRef"></InfoDialog>
    <!-- passwordDialog -->
    <PasswordDialog ref="passwordRef"></PasswordDialog>
    <dialogCom v-bind="DialogProps" ref="loginOutRef" @submit="loginOutSubmit">
      <div class="loginOut_title flx-center">你确定要退出登录吗</div>
    </dialogCom>
  </div>
</template>

<script setup lang="ts" name="userName">
import { ref } from "vue";
import dialogCom from "@/components/dialog/index.vue";
import { useUserStore } from "@/store/modules/user";
// import { useAuthStore } from "@/store/modules/auth";
import InfoDialog from "./InfoDialog.vue";
import PasswordDialog from "./PasswordDialog.vue";
// import { useRoute } from "vue-router";
import type { DropdownInstance } from "element-plus";
import { storeToRefs } from "pinia";
const { proxy } = getCurrentInstance() as any;
const $ElMessage = proxy.$ElMessage;
const dropdown = ref<DropdownInstance>();
const dropdownShow = ref(true);
const userStore = useUserStore();
const loginOutRef = ref<InstanceType<typeof dialogCom> | null>(null);
// const username = computed(() => userStore.name + ", 你好" || "欢迎回来");
// const userInfo = computed(() => userStore.userInfo);
const { name } = storeToRefs(userStore);
// const selectList = computed(() => globalStore.selectList);
// const changeConfigurationSystem = async (val: string) => {
//   if (val === "groupHome") {
//   }
//   dropdownShow.value = false;
//   openDropdown(false);
//   nextTick(() => {
//     dropdownShow.value = true;
//   });
// };
// const groupHomeShow = () => {
//   // console.log(globalStore.layout);
//   return globalStore.layout === "classic" || (globalStore.layout === "transverse" && route.path === "/message");
// };
const activeDropdown = ref(false);
const openDropdown = (visible: any) => {
  // console.log(visible, "visible");
  if (visible) activeDropdown.value = true;
  if (!visible) activeDropdown.value = false;
};
//

const DialogProps = { title: "温馨提示", footer: true, width: "380px", height: "199px", top: "20vh" };
// 退出登录
const logout = () => {
  loginOutRef.value?.openDialog();
};
const loginOutSubmit = () => {
  userStore.FedLogOut();
  window.location.href = import.meta.env.VITE_APP_ENV === "development" ? "/#/login" : "/#/login";
  $ElMessage.success({ message: "退出登录成功！" });
};
// 打开修改密码和个人信息弹窗
const infoRef = ref<InstanceType<typeof InfoDialog> | null>(null);
const passwordRef = ref<InstanceType<typeof PasswordDialog> | null>(null);
// const openDialog = (ref: string) => {
//   if (ref == "infoRef") infoRef.value?.openDialog();
//   // console.log(passwordRef, passwordRef.value);
//   if (ref == "passwordRef") passwordRef.value?.openDialog();
// };
</script>

<style scoped lang="scss">
.userName {
  cursor: pointer;
  overflow: hidden;

  .name_post {
    color: var(--el-menu-text-color);
  }

  .tran-rotata180 {
    transform: rotate(-180deg);
    transition: all 0.5s;
  }

  .tran-rotata0 {
    transform: rotate(0deg);
    transition: all 0.5s;
  }

  :deep(.headline) {
    align-items: flex-start;

    .name {
      font-weight: bold;
    }
  }
}

.user_info {
  cursor: pointer;
  :deep(.el-dropdown-menu__item--divided) {
    border-top: 0;
  }
  border-top: 0;

  :deep(.el-dropdown-menu__item) {
    display: flex;
    align-items: center;
    flex-direction: inherit;

    a {
      user-select: none;
    }
  }
}

.loginOut_title {
  height: 86px;
  font-size: 16px;
  color: #333333;
}
</style>
