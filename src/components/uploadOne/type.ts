/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-15 16:26:00
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 16:26:13
 * @Description:
 * @FilePath: \ztportal-admin\src\components\uploadOne\type.ts
 *
 */
export declare namespace UploadAli {
  interface uploadProps {
    imgUrl: string | null;
    limit?: number;
    class: string;
    slotName: null | string;
    accept: string;
  }
  interface uploadMul {
    text: string;
    imgUrl: string;
    limit: number;
    size: number;
    accept: string;
    list?: list[];
  }
  export interface list {
    name: string;
    url: string;
    size: number;
  }
}
