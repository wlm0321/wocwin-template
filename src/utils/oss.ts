/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-09-14 16:44:42
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-15 16:23:02
 * @Description:
 * @FilePath: \ztportal-admin\src\utils\oss.ts
 *
 */
import { aliyunToken } from "@/api/index";
import OSS from "ali-oss";
export default {
  /**
   * 阿里云oss sdk文件上传  dir 上传到的文件位置
   * @param {*} file 文件流
   * @param {*} successCallback 成功回调
   * @param {*} errCallBack 失败回调
   * @param {*} bucketName 阿里云桶名（可以指定多个桶名）
   * @param {*} dir 上传文件夹路径  譬如images
   */

  bucketUpload(file: { name: any; size: any }, successCallback = new Function(), errCallBack = new Function()) {
    const fileName = file.name; // 先获取上传要的资料签名
    aliyunToken().then(
      (res: {
        code: number;
        data: {
          region: any;
          accessKeyId: any;
          accessKeySecret: any;
          securityToken: any;
          bucket: any;
          dir: string;
          domain: string;
        };
      }) => {
        if (res.code === 20000) {
          // 实例化一个上传客户端
          const client = new OSS({
            // yourRegion填写Bucket所在地域。以华东1（杭州）为例，Region填写为oss-cn-hangzhou。
            region: res.data.region,
            // 从STS服务获取的临时访问密钥（AccessKey ID和AccessKey Secret）。
            accessKeyId: res.data.accessKeyId,
            accessKeySecret: res.data.accessKeySecret,
            // 从STS服务获取的安全令牌（SecurityToken）。
            stsToken: res.data.securityToken,
            // 填写Bucket名称。
            bucket: res.data.bucket,
            secure: true
          });
          res.data.dir += "/";
          let timetemp = new Date().getTime();
          const result = client.put(res.data.dir + timetemp + "_" + fileName, file);
          const size = file.size;
          result
            .then((aa: { name: string }) => {
              console.log(aa);
              successCallback({
                attachment: fileName,
                aliyunAddress: res.data.domain + "/" + aa.name,
                size: size
              });
            })
            .catch((err: any) => {
              errCallBack(err);
            });
        }
      }
    );
  }
};
