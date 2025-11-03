import { createRouter, createWebHashHistory } from "vue-router";

//指定路由规则
//路由路径的匹配 要展示还是要在vue组件中展示
const routes = [
  {
    path: "/",
    name: "main",
    component: () => import("@/views/Main.vue"),
    redirect: "/home", // 重定向到 /home
    children: [
      {
        path: "home",
        name: "home",
        component: () => import("@/views/Home.vue"),
      },
      {
        path: "user",
        name: "user",
        component: () => import("@/views/User.vue"),
      },
    ],
  },
];

const router = createRouter({
  // 路由模式
  history: createWebHashHistory(),
  routes,
});

export default router;
