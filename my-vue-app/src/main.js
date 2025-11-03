import { createApp } from "vue";
import App from "./App.vue";
import "@/assets/less/index.less";
import router from "./router";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import { createPinia } from "pinia";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import "@/api/mock.js";
import api from "@/api/api";
const app = createApp(App);
const pinia = createPinia();

app.config.globalProperties.$api = api;
app.use(pinia);
//使用路由
app.use(ElementPlus);
app.use(router);

//全局注册图标（可选）
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}
app.mount("#app");
