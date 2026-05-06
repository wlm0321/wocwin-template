/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 11:05:51
 * @Description:
 * @FilePath: \ztportal-admin\vite-env.d.ts
 *
 */
/// <reference types="vite/client" />

declare module "*.vue" {
  import { ComponentOptions } from "vue";
  const componentOptions: ComponentOptions;
  export default componentOptions;
}

declare module "jsencrypt/bin/jsencrypt";
declare module "@wocwin/t-ui-plus";
declare module "element-china-area-data";
declare interface Window {
  AMap: any;
}
declare module "*.vue" {
  import type { DefineComponent } from "vue";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
