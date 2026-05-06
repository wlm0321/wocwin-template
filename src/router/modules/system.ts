export const systemRouter: Menu.MenuOptions[] = [
  {
    path: "/index",
    name: "home",
    // code: "861668",
    router: "/system/appManage/index",
    component: () => import("@/views/system/appManage/index.vue"),
    meta: {
      icon: "",
      title: "组织架构",
      isLink: "",
      isHide: false,
      isFull: false,
      isAffix: false,
      isKeepAlive: true,
      isMenu: false,
      iconName: "icon-tongxunlu",
      currentRouteFile: "configurationSystem"
    }
  }
];
