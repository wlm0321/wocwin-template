<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-09-21 14:54:32
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 10:58:16
 * @Description: 
 * @FilePath: \ztportal-admin\src\components\dialog\index.vue
 * 
-->
<template>
  <div>
    <el-dialog
      v-model="dialogVisible"
      :title="props.title"
      :width="props.width"
      :height="props.height"
      :draggable="props.draggable"
      :class="customClass"
      :top="props.top"
      :close-on-click-modal="false"
    >
      <slot name="header"></slot>
      <slot></slot>
      <template #footer v-if="props.footer">
        <span class="dialog-footer">
          <el-button type="primary" size="large" @click="submit">{{ props.footerBtnText || "确认" }}</el-button>
          <el-button @click="cancel" size="large">取消</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface dialog {
  title: string;
  width?: string;
  draggable?: boolean;
  footer?: boolean;
  customClass?: string;
  footerBtnText?: string;
  height?: string;
  top?: string;
}
const props = withDefaults(defineProps<dialog>(), {
  title: "安全设置",
  width: "500px",
  height: "100%",
  footerBtnText: "确认",
  draggable: false,
  footer: true,
  customClass: "",
  top: "15vh"
});
const dialogVisible = ref(false);
const openDialog = () => {
  dialogVisible.value = true;
};
//注册emit
const emits = defineEmits(["submit", "cancel"]);
const submit = () => {
  emits("submit");
};
const cancel = () => {
  emits("cancel");
  dialogVisible.value = false;
};
defineExpose({ openDialog, dialogVisible });
</script>
<style lang="scss" scoped>
:deep(.organizationDialog .el-dialog__body) {
  padding: 10px;
}
:deep(.el-dialog__body) {
  background: #eff2f9;
}
:deep(.el-dialog__headerbtn) {
  top: 0;
}
:deep(.el-dialog__title) {
  font-size: 14px;
  font-family: PingFangHK, PingFangHK;
  font-weight: 500;
  color: #000000;
}
:deep(.el-dialog__footer) {
  padding: 0;
  .dialog-footer {
    height: 62px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f2f4f7;
  }

  .el-button {
    width: 100px;
    height: 32px;
    border-radius: 4px;
  }
}
</style>
