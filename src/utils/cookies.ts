/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-08-11 10:12:41
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-08-11 16:44:21
 * @Description:
 * @FilePath: \wocwin-admin\src\utils\cookies.ts
 *
 */
import Cookies from "js-cookie";
class Keys {
  static sidebarStatusKey = "sidebarStatusKey";
  static sizeKey = "sizeKey";
  static tokenKey = "authorization-NewWeb";
}
export const getSidebarStatus = () => Cookies.get(Keys.sidebarStatusKey);
export const setSidebarStatus = (sidebarStatus: string) => Cookies.set(Keys.sidebarStatusKey, sidebarStatus);

export const getSize = () => Cookies.get(Keys.sizeKey);
export const setSize = (size: string) => Cookies.set(Keys.sizeKey, size);

export const getToken = () => Cookies.get(Keys.tokenKey);
export const setToken = (token: string) => Cookies.set(Keys.tokenKey, token);
export const removeToken = () => Cookies.remove(Keys.tokenKey);
