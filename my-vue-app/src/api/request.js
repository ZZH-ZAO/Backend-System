import axios from "axios"; //二次封装的拦截器
// 强制使用 XHR 适配器，确保能被 mockjs 拦截（axios 1.x 浏览器默认 fetch，mockjs 不拦截 fetch）
// 适配器路径在 axios 1.x 下为 lib/adapters/xhr.js
import xhrAdapter from "axios/lib/adapters/xhr.js";
import { ElMessage } from "element-plus";
import config from "@/config";
const service = axios.create({
  baseURL: config.baseApi,
  adapter: xhrAdapter,
});
const NET = "网络错误";
// Add a request interceptor
service.interceptors.request.use(
  function (config) {
    // Do something before request is sent
    return config;
  },
  function (error) {
    // Do something with request error
    return Promise.reject(error);
  }
);

// 响应拦截（关键修复）
service.interceptors.response.use(
  (res) => {
    // 统一取数据：支持 {code, data, message} 或直接返回数据对象
    const payload = res?.data;
    const url = res?.config?.url || "";
    if (url.includes("/home/getUserData")) {
      // console.log("[response:getUserData] raw payload ->", payload);
    }
    if (payload && typeof payload === "object" && "code" in payload) {
      const { code, data, message } = payload;
      if (code === 200 || code === 0) {
        if (url.includes("/home/getUserData")) {
          // console.log("[response:getUserData] normalized data ->", data);
        }
        return data;
      }
      ElMessage.error(message || NET);
      return Promise.reject(message || NET);
    }
    // 无 code 场景（如 Mock 直接返回 { tableData: [...] }）
    return payload;
  },
  (error) => {
    ElMessage.error(error?.message || NET);
    return Promise.reject(error);
  }
);

function request(options) {
  options.method = options.method || "get";
  //关于get请求参数拼接
  if (options.method.toLowerCase() === "get") {
    options.params = options.data;
  }
  // // 调试：删除接口参数日志
  // if (options.url && options.url.includes("/home/deleteUser")) {
  //   console.log("[request:deleteUser] params ->", options.params);
  // }

  // // 调试：仅针对用户列表接口输出关键参数
  // if (options.url && options.url.includes("/home/getUserData")) {
  //   console.log("[request:getUserData] params ->", options.params);
  // }
  //对mock的开关做一个处理
  let isMock = config.mock;
  if (typeof options.mock != "undefined") {
    isMock = options.mock;
  }
  return service(options);
}

//针对环境做一个处理
if (config.env == "prod") {
  //不能用mock
  service.defaults.baseURL = config.baseApi;
} else {
  service.defaults.baseURL = config.mock ? config.mockApi : config.baseApi;
}
export default request;
