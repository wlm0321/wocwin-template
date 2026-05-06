/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-07 14:19:42
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 16:23:16
 * @Description:
 * @FilePath: \ztportal-admin\src\api\index.ts
 *
 */
import request from "@/utils/request";

// import * as masterData from "./mes/masterData"; // 主数据接口
// 获取阿里云上传token
export const aliyunToken = () => {
  return request({ url: `/api/home/common/oss/token`, method: "POST", noLoading: true });
};
//枚举
export const enums = (data: any) => {
  return request({ url: "/api/home/common/enums", method: "post", data });
};
export default {
  enums,
  aliyunToken
  // ...masterData
};
