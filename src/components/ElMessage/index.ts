/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-15 16:20:03
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 16:20:38
 * @Description:
 * @FilePath: \ztportal-admin\src\components\ElMessage\index.ts
 *
 */
import type { App } from "vue";

// 需要全局引入一些组件，如ElScrollbar，不然一些下拉项样式有问题
import { ElMessage } from "element-plus";

export const setupElementPlus = (app: App<Element>) => {
  const ElMessageCfg = { duration: 2000, customClass: "globalElMessageStyle" };
  app.config.globalProperties.$ElMessage = (msg: any) => {
    ElMessage.closeAll();
    return ElMessage({ message: msg.message, ...ElMessageCfg });
  };
  app.config.globalProperties.$ElMessage.success = (msg: any) => {
    ElMessage.closeAll();
    return ElMessage.success({ message: msg.message, ...ElMessageCfg });
  };
  app.config.globalProperties.$ElMessage.warning = (msg: any) => {
    ElMessage.closeAll();
    return ElMessage.warning({ message: msg.message, ...ElMessageCfg });
  };
  app.config.globalProperties.$ElMessage.info = (msg: any) => {
    ElMessage.closeAll();
    return ElMessage.info({ message: msg.message, ...ElMessageCfg });
  };
  app.config.globalProperties.$ElMessage.error = (msg: any) => {
    ElMessage.closeAll();
    return ElMessage.error({ message: msg.message, ...ElMessageCfg });
  };
};
