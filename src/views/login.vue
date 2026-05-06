<template>
  <div class="login">
    <div class="content">
      <transition appear name="login-fade" mode="out-in">
        <component :is="registerWay[option]" :key="option" />
      </transition>
      <div class="Internet" @click="goInternet">备案号: {{ VITE_APP_BAH }}</div>
    </div>
  </div>
</template>
<script setup lang="ts" name="login">
import { defineAsyncComponent } from "vue";
import { LoginOption } from "@/store/interface";
import { useGlobalStore } from "@/store/modules/global";
import type { Component } from "vue";
// import { ElNotification } from "element-plus";
// import { getTimeState } from "@/utils";
const globalStore = useGlobalStore();
const VITE_APP_BAH = ref(import.meta.env.VITE_APP_BAH);
const option = computed(() => globalStore.loginOption);
const registerWay: Record<LoginOption, Component> = {
  account: defineAsyncComponent(() => import("@/views/login/account.vue")),
  qrCode: defineAsyncComponent(() => import("@/views/login/qrCode.vue")),
  forgetPassword: defineAsyncComponent(() => import("@/views/login/forgetPassword.vue")),
  resetPassword: defineAsyncComponent(() => import("@/views/login/resetPassword.vue")),
  resetSuccess: defineAsyncComponent(() => import("@/views/login/resetSuccess.vue"))
};
const goInternet = () => {
  window.open("https://beian.miit.gov.cn/#/Integrated/index", "_blank");
};
// 账号登录 | 扫码登录
// const iFQrcode: boolean = ref(true);
// const switchLogin = (value: string) => {
//   iFQrcode.value = !iFQrcode.value;
// };
</script>

<style lang="scss" scoped>
@function getShadows($n) {
  $shadows: "#{random(100)}vw #{random(100)}vh #fff";

  @for $i from 2 through $n {
    $shadows: "#{$shadows},#{random(100)}vw #{random(100)}vh #fff";
  }

  @return unquote($shadows);
}

@keyframes moveUp {
  100% {
    transform: translateY(-100vh);
  }
}

$duration: 600s;
$count: 1400;

.login {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: url("https://test-bucket.zhihanyun.com/portal/login1.jpg") no-repeat;
  background-size: 100% 100%;
  overflow: hidden;

  .content {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    width: 100%;
    height: 100%;
    padding-right: 190px;
    position: relative;

    :deep(.input-format) {
      text-align: center;
      background: #ffffff;
      box-shadow: 0 2px 24px 0 rgb(0 0 0 / 20%);
      width: 400px;
      height: 446px;
      // padding: 0 30px 35px 30px;
      background: #ffffff;
      box-shadow: 0px 0px 21px 0px rgba(50, 112, 179, 0.72);
      border-radius: 6px;

      .logon {
        width: 220px;
        height: 54px;
      }

      .qrcodeBox {
        width: 100%;
        height: 90px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        cursor: pointer;

        .qrcode {
          width: 90px;
          height: 90px;
        }
      }

      .el-icon {
        cursor: pointer;
      }

      .el-input {
        height: 40px;
        background: #ffffff;
        border-radius: 2px;
      }

      .login_qrText {
        width: 100%;

        .text_theme {
          margin-top: -28px;
          margin-bottom: 22px;
          height: 28px;
          font-size: 28px;
          font-weight: 600;
          color: #333333;
          line-height: 28px;
        }

        .text_headline {
          font-weight: 400;
          color: #333333;
        }
      }

      .login-form {
        box-sizing: border-box;
        padding: 60px 30px 35px 30px;
        margin: 0;
        font-size: 14px;
        font-feature-settings: "tnum";
        font-variant: tabular-nums;
        line-height: 1.5;
        color: rgb(0 0 0 / 65%);
        list-style: none;

        .loginBtn {
          width: 340px;
          height: 48px;
          background: #2e65df;
          border-radius: 6px;
          font-size: 18px;
        }

        .passwordBtn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .el-input {
          height: 38px;

          input {
            height: 38px;
          }
        }

        .el-input__wrapper {
          box-shadow: 0 0 0 0px var(--el-input-border-color, var(--el-border-color)) inset;
          border-bottom: 1px var(--el-border-color) solid;
          /* 对border进行样式修改 */
        }
      }

      .getBack {
        text-align: center;
        margin-top: 34px;

        .getBack_text {
          margin-left: 99px;
          height: 28px;
          font-size: 28px;
          font-weight: 600;
          color: $font-wold-color;
          line-height: 28px;
        }
      }
    }
  }
}
.Internet {
  position: fixed;
  bottom: 5px;
  width: 100%;
  left: 0;
  font-weight: 600;
  font-size: 14px;
  line-height: 34px;
  text-align: center;
  color: #fff;
  text-decoration: underline;
  cursor: pointer;
}
</style>
