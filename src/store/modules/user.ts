/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-08-11 16:40:42
 * @Description:
 * @FilePath: \wocwin-admin\src\store\modules\user.ts
 *
 */
import { UserState } from "@/store/interface";
import piniaPersistConfig from "@/config/piniaPersist";
import { removeToken, setToken, getToken } from "@/utils/cookies";
// import UserInfoData from "./getData/userInfo.json";
import md5 from "js-md5";

import { getInfo, login } from "@/api/login";
export const useUserStore = defineStore({
  id: "user",
  state: (): UserState => ({
    token: getToken() || "",
    name: "",
    userPhone: "",
    nickName: "",
    userId: null,
    userInfo: {}
  }),
  actions: {
    // 登录
    Login(userInfo: any) {
      return new Promise(async (resolve: any, reject) => {
        login({ ...userInfo, password: md5(userInfo.password).toUpperCase() })
          .then((res: any) => {
            if (res.code === 20000) {
              setToken(res.data.token);
              this.token = res.data.token;
              this.userInfo = res.data;
            }
            resolve(res.data);
          })
          .catch((error: any) => {
            reject(error);
          });
      });
    },
    // 获取用户信息
    async GetInfo() {
      const res: any = await getInfo();
      if (res.code === 20000) {
        const user = res.data;
        this.name = user.name;
        this.userPhone = user.phone;
        this.userId = user.id;
        this.userInfo = user;
      }
    },
    // 前端退出
    FedLogOut() {
      removeToken();
      this.token = "";
    },
    // Set Token
    setToken(token: string) {
      this.token = token;
    },
    // Set setUserInfo
    setUserInfo(userInfo: UserState["userInfo"]) {
      this.userInfo = userInfo;
    }
  },
  persist: piniaPersistConfig("wocwin-user")
});
