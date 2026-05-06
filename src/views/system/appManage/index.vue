<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-15 11:41:39
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 17:38:13
 * @Description: 
 * @FilePath: \ztportal-admin\src\views\system\appManage\index.vue
 * 
-->
<template>
  <div class="appManage flex-box">
    <div class="flx-align-center flex-between header_title">
      <div class="title">应用管理</div>
      <div>
        <el-button type="primary" round class="add" @click="addAppCodeOpen">
          <el-icon class="mr5"> <CirclePlus /> </el-icon>新增</el-button
        >
      </div>
    </div>
    <!-- content -->
    <t-layout-page class="flex-table">
      <t-layout-page-item>
        <t-table
          :table="table"
          :columns="table.columns"
          :isShowPagination="true"
          @size-change="handlesSizeChange"
          @page-change="handlesCurrentChange"
        >
          <template #icon="{ scope }">
            <img :src="scope.row.icon" alt="" class="icon" />
          </template>
        </t-table>
      </t-layout-page-item>
    </t-layout-page>
    <addAppCode ref="addAppCodeRef" :customAppInfo="customAppInfo" :codeTitle="codeTitle" @refresh="refresh"></addAppCode>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { customAppList } from "@/api/customApp/index";
import addAppCode from "./component/addAppCode.vue";
const addAppCodeRef = ref();
let codeTitle = ref("");
const customAppInfo = ref({});
const edit = (item: any) => {
  codeTitle.value = "编辑应用";
  customAppInfo.value = item;
  addAppCodeRef.value?.openDialog();
};
let table = reactive({
  firstColumn: { type: "index", fixed: true, isPaging: true },
  total: 0,
  currentPage: 1,
  pageSize: 20,
  // 接口返回数据
  data: [],
  // 表头数据
  columns: [
    { prop: "name", label: "应用名称" },
    { prop: "CustomAppTypeIntro", label: "类型" },
    { prop: "code", label: "应用code" },
    { prop: "rank", label: "排序" },
    { prop: "icon", label: "图标", slotName: "icon" },
    { prop: "CustomAppDataSyncTypeIntro", label: "同步类型" },
    { prop: "description", label: "描述" }
  ],
  operator: [
    {
      text: "编辑",
      fun: edit,
      type: "primary"
    }
  ],
  operatorConfig: {
    label: "操作",
    width: 180
  }
});
const addAppCodeOpen = () => {
  codeTitle.value = "新增应用";
  addAppCodeRef.value?.openDialog();
};

const getAppList = async () => {
  let res = await customAppList();
  if (res.code === 20000) {
    table.data = res.data.array;
    table.total = res.data.totalSize;
  }
};
const refresh = () => {
  getAppList();
};
// 选择当前展示的总页码
const handlesSizeChange = (val: number) => {
  table.pageSize = val;
  getAppList();
};
// 选择当前页码
const handlesCurrentChange = (val: number) => {
  table.currentPage = val;
  getAppList();
};
onMounted(() => {
  getAppList();
});
</script>

<style scoped lang="scss">
.appManage {
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  padding: 20px;
  .header_title {
    height: 40px;
  }
  .title {
    font-size: 16px;
    color: #000;
  }
  .add {
    height: 30px;
    background: #2e65df;
    border-radius: 15px;
  }
  .icon {
    width: 30px;
    height: 30px;
  }
}
</style>
