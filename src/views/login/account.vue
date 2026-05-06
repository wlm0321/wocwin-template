<!--
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-17 11:06:07
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2024-01-18 09:04:27
 * @Description: 
 * @FilePath: \ztportal-web\src\views\login\account.vue
 * 
-->
<template>
  <!-- 账号登录 -->
  <div class="input-format">
    <div class="qrcodeBox" @click="switchLogin('qrCode')">
      <img src="@/assets/login/login_qrcode.png" class="qrcode" />
    </div>
    <img src="@/assets/login/login_logo.png" class="logon" />
    <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" class="login-form">
      <el-form-item prop="username">
        <el-input v-model="loginForm.username" clearable placeholder="请输入手机号码">
          <template #prefix>
            <el-icon>
              <User />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item prop="password">
        <el-input
          v-model="loginForm.password"
          type="password"
          placeholder="请输入密码"
          clearable
          @keyup.enter="handleLogin(loginFormRef)"
          show-password
        >
          <template #prefix>
            <el-icon>
              <Lock />
            </el-icon>
          </template>
        </el-input>
      </el-form-item>
      <el-form-item style="width: 100%">
        <div class="passwordBtn">
          <div class="password_left flex-box flex-ver-v">
            <el-checkbox v-model="loginForm.holdRegister">保持登录</el-checkbox>
            <el-button class="btn_text ml5" type="primary" text @click="switchLogin('forgetPassword')">忘记密码？</el-button>
          </div>
          <div class="password_right flex-box flex-ver-v flex-ver-h-right" ref="downloadRef" @click="downloadOpen">
            下载手机端
            <img src="https://test-bucket.zhihanyun.com/portal/password_img.png" alt="" class="password_img ml10" />
          </div>
        </div>
      </el-form-item>
      <el-form-item style="width: 100%">
        <el-button
          :loading="loading"
          size="default"
          type="primary"
          style="width: 100%"
          @click="handleLogin(loginFormRef)"
          class="loginBtn"
        >
          <span v-if="!loading">登 录</span>
          <span v-else>登 录 中...</span>
        </el-button>
      </el-form-item>
    </el-form>
    <el-popover
      ref="popoverRef"
      :virtual-ref="downloadRef"
      trigger="click"
      title=""
      virtual-triggering
      :width="215"
      placement="bottom-start"
    >
      <div class="popoverDownload flx-align-center flex-direction-c">
        <qrcode-vue :value="codeValue" size:140 class="password_img"></qrcode-vue>
        <div class="text mt13">扫描二维码下载<span class="colorPm">中天控股App</span></div>
      </div>
    </el-popover>
  </div>
</template>
<script setup lang="ts" name="loginAcoount">
import { ref, unref } from "vue";
import { useUserStore } from "@/store/modules/user";
import type { FormInstance } from "element-plus";
import { useGlobalStore } from "@/store/modules/global";
import { ElNotification } from "element-plus";
import { getTimeState } from "@/utils";
import PiniaStore from "@/store/modules";
import { clearStore } from "@/utils";
import { Base64 } from "js-base64";
// import { myPortalList } from "@/api/LayoutTransverse/headerSelect";
// encrypt
const loginForm = reactive({
  username: "",
  password: "",
  holdRegister: true
});
const loginRules = reactive({
  username: [{ required: true, trigger: "blur", message: "用户名不能为空" }],
  password: [{ required: true, trigger: "blur", message: "密码不能为空" }]
});
const userStore = useUserStore();
// const router = useRouter();
const loading = ref(false);
const globalStore = useGlobalStore();
const reload: Function = inject("reload") as Function;
const switchLogin = (value: string) => {
  globalStore.setGlobalState("loginOption", value);
  reload();
};
const downloadRef = ref();
const popoverRef = ref();
const codeValue = ref("");
const downloadOpen = () => {
  console.log(window.location.href);
  let herf = window.location.href.split("#")[0];
  let jointHerf = herf + "#/h5/download";
  codeValue.value = jointHerf;
  unref(popoverRef).popperRef?.delayHide?.();
};
// 获取cookie中记录用户信息
const username = localStorage.getItem("username") ? Base64.decode(localStorage.getItem("username") as string) : "";
const password = localStorage.getItem("password") ? Base64.decode(localStorage.getItem("password") as string) : "";
loginForm.username = username ? username : loginForm.username;
loginForm.password = password ? password : loginForm.password;
const loginFormRef = ref<FormInstance>();
// 点击登录
const handleLogin = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate((valid: any) => {
    if (!valid) return;
    loading.value = true;
    //  保持登录 逻辑
    if (loginForm.holdRegister) {
      let password = Base64.encode(loginForm.password);
      let username = Base64.encode(loginForm.username);
      localStorage.setItem("username", username);
      localStorage.setItem("password", password);
      localStorage.setItem("holdRegister", String(loginForm.holdRegister));
    } else {
      localStorage.removeItem("username");
      localStorage.removeItem("password");
      localStorage.removeItem("holdRegister");
    }
    userStore
      .Login(loginForm)
      .then(res => {
        loading.value = false;
        if (res) {
          console.log(res);
          ElNotification({
            title: getTimeState(),
            message: "欢迎登录",
            type: "success",
            duration: 2000
          });
          // setTimeout(() => {
          //   getMyPortalList();
          // }, 200);
        }
      })
      .catch(() => {
        loading.value = false;
        // reject(err);
      })
      .finally(() => (loading.value = false));
  });
};
//根据门户列表 指定跳转到默认页面
// const getMyPortalList = async () => {
//   let res = await myPortalList();
//   if (res.code === 20000) {
//     let key: any; //只有一个单位门户
//     let selectList: any;
//     let hasDefaultPortal = res.data.array.filter((item: { defaultPortal: number }) => item.defaultPortal === 1); //有默认跳转页面的情况下
//     if (hasDefaultPortal.length) {
//       // 门户类型,可用值:101:集团,102:公司,103:个人
//       // let key = item.portalType === 103 ? "workbench" : item.portalType === 101 ? "groupHome" : "companyPortal";
//       // key = hasDefaultPortal[0].portalType === 102 ? "workbench" : "companyPortal";
//       key = "workbench";
//       globalStore.setGlobalState("headerSelectInfo", hasDefaultPortal[0]);
//       globalStore.setGlobalState("selectVlaue", hasDefaultPortal[0].name);
//       selectList = [{ label: hasDefaultPortal[0].name, key: key }];
//     } else {
//       // key = res.data.array[0].portalType === 102 ? "workbench" : "companyPortal";
//       key = "workbench";
//       globalStore.setGlobalState("headerSelectInfo", res.data.array);
//       globalStore.setGlobalState("selectVlaue", res.data.array[0].name);
//       selectList = [{ label: res.data.array[0].name, key: key }];
//     }
//     configurationSystem(key);
//     ElNotification({
//       title: getTimeState(),
//       message: "欢迎登录",
//       type: "success",
//       duration: 2000
//     });
//     globalStore.setGlobalState("selectList", selectList);
//   }
// };
onMounted(() => {
  //    $reset 重置状态
  // globalStore.setGlobalState("loginOption", "account");
  clearStore(PiniaStore);
  // if (getToken()) {
  //   handleLogin(loginFormRef.value);
  // }
});
</script>
<style lang="scss">
.btn_text:hover,
.btn_text:focus {
  color: var(--el-color-primary);
  background: transparent;
}
.password_right {
  cursor: pointer;
  font-size: 12px;
  color: #2e65df;
  .password_img {
    width: 24px;
    height: 24px;
  }
}
.popoverDownload {
  padding: 13px 0 5px 0;
  border-radius: 6px;
  .password_img {
    width: 140px !important;
    height: 140px !important;
  }
  .text {
    font-size: 14px;
    .colorPm {
      color: #3270b3;
    }
  }
}
</style>
