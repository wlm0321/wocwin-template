import axios from "axios";
import { ElMessageBox, ElMessage } from "element-plus";
import { showFullScreenLoading, tryHideFullScreenLoading } from "@/config/serviceLoading";
import { getToken } from "@/utils/cookies";
import { qiankunWindow } from "vite-plugin-qiankun/dist/helper";
import Cookies from "js-cookie";
import { useUserStore } from "@/store/modules/user";
export default (config: any) => {
  // 创建axios实例
  const service: any = axios.create({
    baseURL: import.meta.env.VITE_APP_BASE_API as string,
    // 超时
    timeout: 50000,
    transformRequest: [
      function (data) {
        let ret = "";
        let params = data;
        for (const key in params) {
          const newKey = encodeURIComponent(key);
          // 检查value值 如果值为数组或对象 先转成Json字符串 再传值
          let newValue = "";
          if (typeof data[key] === "object" && data[key] !== null && data[key] !== undefined) {
            // console.log('监测到对象元素' + key)
            newValue = encodeURIComponent(JSON.stringify(data[key]));
          } else {
            newValue = encodeURIComponent(data[key]);
          }
          ret += newKey + "=" + newValue + "&";
        }

        ret = ret.substring(0, ret.length - 1);
        return ret;
      }
    ]
  });
  // 请求拦截器
  service.interceptors.request.use(
    (config: any) => {
      // if (!(config.url.includes("portal-sso") || config.url.includes("portal-user"))) {
      //   config.url = `/${config.url}`;
      // }
      // 当前请求不需要显示 loading，在 api 服务中通过指定的第三个参数: { noLoading: true } 来控制
      config.noLoading || showFullScreenLoading();
      config.headers["Authorization"] = "Bearer " + getToken() || "";
      config.headers["Content-Type"] = "application/x-www-form-urlencoded";
      // 8080
      if (config.type == "file") {
        config.headers["content-type"] = "application/multipart/form-data";
      } else if (config.type == "form") {
        config.headers["Content-type"] = "application/x-www-form-urlencoded";
      }
      if (config.method && config.method.toLowerCase() === "get") {
        config.data = true;
      }
      return config;
    },
    (error: any) => {
      return Promise.reject(error);
    }
  );
  // 响应拦截器
  service.interceptors.response.use(
    (response: any) => {
      const code = response.data.code;
      tryHideFullScreenLoading();
      if (response && response.status === 200) {
        if (code === 40001) {
          ElMessageBox.confirm("登录状态已过期，您可以继续留在该页面，或者重新登录", "系统提示", {
            confirmButtonText: "重新登录",
            cancelButtonText: "取消",
            type: "warning"
          }).then(() => {
            // 调用退出登录接口
            useUserStore().FedLogOut();
            window.location.href = qiankunWindow.__POWERED_BY_QIANKUN__ ? "/wocwin-qiankun/" : "/wocwin-admin/";
          });
        } else if (code === 40002) {
          Cookies.set("authorization", response.data.message);
          service(config);
          return response.data;
        } else if (code !== 20000) {
          ElMessage.closeAll();
          ElMessage({
            message: response.data.msg,
            type: "error",
            duration: 5 * 1000
          });
          // return Promise.reject("error");
          return response.data;
        } else {
          return response.data;
        }
      } else if (response && response.status === 403) {
        // deleteToken();
        // res && message.error(res && res.message);
        ElMessage({
          message: response.data.message,
          type: "error",
          duration: 5 * 1000
        });
        return Promise.reject(response.data);
      } else {
        return ElMessage({
          message: response.data.message || "网络错误",
          type: "error",
          duration: 5 * 1000
        });
      }
    },
    (error: any) => {
      tryHideFullScreenLoading();
      ElMessage({
        message: error.message,
        type: "error",
        duration: 5 * 1000
      });
      return Promise.reject(error);
    }
  );
  return service(config);
};
