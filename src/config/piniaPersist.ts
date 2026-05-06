/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-07 14:19:42
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 14:53:54
 * @Description:
 * @FilePath: \ztportal-admin\src\config\piniaPersist.ts
 *
 */
import { PersistedStateOptions } from "pinia-plugin-persistedstate";

/**
 * @description pinia 持久化参数配置
 * @param {String} key 存储到持久化的 name
 * @param {Array} paths 需要持久化的 state name
 * @return persist
 * */
const piniaPersistConfig = (key: string, paths?: string[]) => {
  const persist: PersistedStateOptions = {
    key,
    // storage: localStorage,
    storage: sessionStorage,
    paths
  };
  return persist;
};

export default piniaPersistConfig;
