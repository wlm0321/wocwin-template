/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-15 14:50:29
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 16:56:27
 * @Description:
 * @FilePath: \ztportal-admin\src\api\customApp\index.ts
 *
 */
import request from "@/utils/request";
// 应用列表
export function customAppList() {
  return request({
    url: "/api/home/admin/customApp/list",
    method: "post"
  });
}
// 应用新增
export function customAppAdd(data: any) {
  return request({
    url: "/api/home/admin/customApp/add",
    method: "post",
    data
  });
}
// 应用编辑
export function customAppEdit(data: any) {
  return request({
    url: "/api/home/admin/customApp/edit",
    method: "post",
    data
  });
}
// 应用详情
export function customAppInfo(data: any) {
  return request({
    url: "/api/home/admin/customApp/info",
    method: "post",
    data
  });
}
// 应用删除
export function customAppDelete(data: any) {
  return request({
    url: "/api/home/admin/customApp/delete",
    method: "post",
    data
  });
}
