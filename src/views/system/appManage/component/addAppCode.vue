<template>
  <dialogCom v-bind="DialogProps" ref="Dialog" @submit="submit">
    <t-layout-page class="codeFrom">
      <t-layout-page-item>
        <t-form ref="addAppCodeForm" v-model="formOpts.ref" :formOpts="formOpts" :widthSize="2">
          <template #iconSlot>
            <uploadOne v-model:imgUrl="formOpts.formData.icon" :class="'news-uploader'"></uploadOne>
          </template>
        </t-form>
      </t-layout-page-item>
    </t-layout-page>
  </dialogCom>
</template>

<script setup lang="ts">
// import { defineComponent ,reactive,ref} from "vue";
import uploadOne from "@/components/uploadOne/index.vue";
import dialogCom from "@/components/dialog/index.vue";
import { enums } from "@/api";
import { cloneDeep } from "lodash";
import { customAppAdd, customAppEdit } from "@/api/customApp/index";
const DialogProps = { title: "", footer: true, width: "800px", top: "4%" };
const Dialog = ref<InstanceType<typeof dialogCom> | null>(null);
const { proxy } = getCurrentInstance() as any;
const $ElMessage = proxy.$ElMessage;
const props = withDefaults(defineProps<{ codeTitle: string; customAppInfo: any }>(), {
  codeTitle: "",
  customAppInfo: () => ({})
});
// 获取ref
const addAppCodeForm: any = ref<HTMLElement | null>(null);
// 数字校验
const validatorNumber = (rule: { message: string | undefined }, value: string, callback: any) => {
  if (value) {
    let number = value.replace(/[^0-9]/g, "");
    console.log(Number(number));
    if (Number(number) > 1000) {
      formOpts.formData.rank = null;
      callback(new Error("请输入1000以内"));
    } else {
      formOpts.formData.rank = value.replace(/[^0-9]/g, "");
      callback();
    }
  } else {
    callback(new Error("请输入排序码"));
  }
};
const formOpts: any = reactive({
  // labelPosition: 'top',
  ref: null,
  formData: {
    name: null, // *应用名称
    type: null, // *类型
    code: null, // *应用code
    rank: null, // *排序码
    dataSyncType: null, //组织人员数据同步类型
    webUrl: null, // web跳转地址
    h5Url: null, // h5跳转地址
    androidUrl: null, // 安卓跳转地址
    iosUrl: null, // ios跳转地址
    callbackUrl: null, //回调地址
    icon: "", //图标
    description: null //描述
  },
  fieldList: [
    {
      label: "应用名称",
      value: "name",
      type: "input",
      comp: "el-input",
      bind: { maxlength: 50 }
    },
    {
      label: "类型",
      value: "type",
      type: "select-arr",
      comp: "el-select",
      list: "typeList",
      arrLabel: "intro",
      arrKey: "code"
    },
    {
      label: "应用code",
      value: "code",
      type: "input",
      comp: "el-input",
      bind: { maxlength: 50 }
    },
    {
      label: "排序码",
      value: "rank",
      type: "input",
      comp: "el-input"
    },
    {
      label: "组织人员数据同步类型",
      value: "dataSyncType",
      type: "select-arr",
      comp: "el-select",
      list: "SyncTypeList",
      arrLabel: "intro",
      arrKey: "code",
      widthSize: 1
    },
    {
      label: "PC端跳转地址",
      value: "webUrl",
      type: "input",
      comp: "el-input",
      widthSize: 1
    },
    {
      label: "移动端跳转地址",
      value: "h5Url",
      type: "input",
      comp: "el-input",
      widthSize: 1
    },
    {
      label: "安卓跳转地址",
      value: "androidUrl",
      type: "input",
      comp: "el-input",
      widthSize: 1
    },
    {
      label: "iOS跳转地址",
      value: "iosUrl",
      type: "input",
      comp: "el-input",
      widthSize: 1
    },
    {
      label: "回调地址",
      value: "callbackUrl",
      type: "input",
      comp: "el-input",
      widthSize: 1
    },
    {
      label: "图标",
      value: "icon",
      slotName: "iconSlot",
      widthSize: 1
    },
    {
      label: "描述",
      value: "description",
      type: "textarea",
      comp: "el-input",
      widthSize: 1,
      bind: { maxlength: 200 }
    }
  ],
  rules: {
    name: [{ required: true, message: "请输入应用名称", trigger: "blur" }],
    type: [{ required: true, message: "请选择类型", trigger: "change" }],
    code: [{ required: true, message: "请输入应用code", trigger: "blur" }],
    rank: [{ required: true, trigger: "blur", validator: validatorNumber }],
    dataSyncType: [{ required: false, message: "请选择同步类型", trigger: "change" }],
    webUrl: [{ required: false, message: "请输入PC端跳转地址", trigger: "blur" }],
    h5Url: [{ required: false, message: "请输入移动端跳转地址", trigger: "blur" }],
    androidUrl: [{ required: false, message: "请输入安卓跳转地址", trigger: "blur" }],
    iosUrl: [{ required: false, message: "请输入iOS跳转地址", trigger: "blur" }],
    callbackUrl: [{ required: false, message: "请输入回调地址", trigger: "blur" }],
    icon: [{ required: false, message: "请选择图标", trigger: "blur" }],
    description: [{ required: false, message: "请输入描述", trigger: "blur" }]
  },
  operatorList: [
    // { label: '提交', type: 'danger', fun: submitForm },
  ],
  // 相关列表
  listTypeInfo: {
    typeList: [],
    SyncTypeList: []
  }
});
const emits = defineEmits(["refresh"]);
const submit = () => {
  formOpts.ref.validate(async (valid: any) => {
    if (!valid) return;
    // 新增
    if (props.codeTitle === "新增应用") {
      let postData = cloneDeep(formOpts.formData);
      let res = await customAppAdd(postData);
      if (res.code === 20000) {
        $ElMessage.success({ message: "新增成功" });
        Dialog.value!.dialogVisible = false;
        emits("refresh");
      }
    } else if (props.codeTitle === "编辑应用") {
      let postData = {
        customAppId: props.customAppInfo.customAppId,
        ...props.customAppInfo
      };
      let res = await customAppEdit(postData);
      if (res.code === 20000) {
        $ElMessage.success({ message: "编辑成功" });
        Dialog.value!.dialogVisible = false;
        emits("refresh");
      }
    }
  });
};
const openDialog = () => {
  formOpts.formData = {
    name: null, // *应用名称
    type: null, // *类型
    code: null, // *应用code
    rank: null, // *排序码
    dataSyncType: null, //组织人员数据同步类型
    webUrl: null, // web跳转地址
    h5Url: null, // h5跳转地址
    androidUrl: null, // 安卓跳转地址
    iosUrl: null, // ios跳转地址
    callbackUrl: null, //回调地址
    icon: "", //图标
    description: null //描述
  };
  getEnums();
  Dialog.value?.openDialog();
};
const getEnums = async () => {
  let enumsType = [119, 120];
  Object.keys(enumsType).forEach(async (item: any) => {
    let res = await enums({ enumType: enumsType[item] });
    if (enumsType[item] === 119) {
      formOpts.listTypeInfo.typeList = res.data.array;
    }
    if (enumsType[item] === 120) {
      formOpts.listTypeInfo.SyncTypeList = res.data.array;
      formOpts.formData.dataSyncType = 101;
    }
  });
};
onMounted(() => {
  //   getEnums();
});
watch(
  () => props.codeTitle,
  newVal => {
    DialogProps.title = newVal;
  },
  { immediate: true }
);
watch(
  () => props.customAppInfo,
  (newVal: any) => {
    if (props.codeTitle === "编辑应用") {
      formOpts.formData = { ...newVal };
    }
  },
  { immediate: true }
);
defineExpose({ openDialog });
</script>

<style scoped lang="scss">
.codeFrom {
  :deep(.el-form) {
    padding: 10px;
  }

  :deep(.news-uploader) {
    .el-upload {
      width: 100px;
      height: 100px;
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      -webkit-transition: var(--el-transition-duration-fast);
      transition: var(--el-transition-duration-fast);
    }

    img {
      width: 100px;
      height: 100px;
      border-radius: 6px;
    }
  }
}
</style>
