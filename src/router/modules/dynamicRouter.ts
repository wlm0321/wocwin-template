/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-18 10:12:02
 * @Description:
 * @FilePath: \ztportal-admin\src\router\modules\dynamicRouter.ts
 *
 */
import router from "@/router/index";
import { LOGIN_URL } from "@/config";
import { ElNotification } from "element-plus";
import { useAuthStore } from "@/store/modules/auth";
import { removeToken } from "@/utils/cookies";
// 引入 views 文件夹下所有 vue 文件
const modules = import.meta.glob("@/views/**/*.vue");

/**
 * @description 初始化动态路由
 */
export const initDynamicRouter = async () => {
  const authStore = useAuthStore();
  try {
    // 1.获取菜单列表
    await authStore.getAuthMenuList();

    // 2.判断当前用户有没有菜单权限
    // console.log(authStore.authMenuListGet.length);
    if (!authStore.authMenuListGet.length) {
      ElNotification({
        title: "无权限访问",
        message: "当前账号无任何菜单权限，请联系系统管理员！",
        type: "warning",
        duration: 3000
      });
      removeToken();
      router.replace(LOGIN_URL);
      return Promise.reject("No permission");
    }

    // 3.添加动态路由
    // console.log(authStore.flatMenuListGet, " authStore.flatMenuListGet");
    authStore.flatMenuListGet.forEach((item: any) => {
      // item.children && delete item.children;
      console.log(item.component, typeof item.component);
      if (item.component && typeof item.component == "string") {
        item.component = modules["/src/views" + item.component + ".vue"];
      } else if (item.component && typeof item.component == "function") {
        item.component = modules["/src/views" + item.router + ".vue"];
      }
      if (item.meta.isFull) {
        //是否全屏
        router.addRoute(item);
      } else {
        router.addRoute("layout", item);
      }
      // console.log(router.getRoutes());
      // // 获取全部路由
    });
    return Promise.resolve(router);
  } catch (error) {
    // 当按钮 || 菜单请求出错时，重定向到登陆页
    removeToken();
    router.replace(LOGIN_URL);
    return Promise.reject(error);
  }
};
