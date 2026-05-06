/*
 * @Author: wangliming 962157073@qq.com
 * @Date: 2023-12-07 14:19:42
 * @LastEditors: wangliming 962157073@qq.com
 * @LastEditTime: 2023-12-07 16:38:53
 * @Description:
 * @FilePath: \ztportal-admin\src\store\interface\index.ts
 *
 */
export type LayoutType = "vertical" | "classic" | "transverse" | "columns";

export type AssemblySizeType = "large" | "default" | "small";
export type LoginOption = "account";
export type LanguageType = "zh" | "en" | null;

/* GlobalState */
export interface GlobalState {
  layout: LayoutType;
  assemblySize: AssemblySizeType;
  language: LanguageType;
  maximize: boolean;
  primary: string;
  isDark: boolean;
  isGrey: boolean;
  isWeak: boolean;
  asideInverted: boolean;
  isCollapse: boolean;
  breadcrumb: boolean;
  breadcrumbIcon: boolean;
  tabs: boolean;
  tabsIcon: boolean;
  footer: boolean;
  loginOption: LoginOption;
}

/* UserState */
export interface UserState {
  token: string;
  name: string;
  userPhone: string;
  nickName: string;
  userId: null;
  userInfo: Partial<UserInfoProps>;
}
export interface UserInfoProps {
  name?: string;
  avatar: string | null;
  companyName: string;
  portalName: string;
  portalId: number;
  accessCodes: Array<string>;
  id: number;
  organizeName?: string;
  phone: string;
  postName: string;
  staffId?: string;
  token: string;
  organizeId: number;
  userId: number;
  companyId: number;
  lastLoginTime: number;
}

/* tabsMenuProps */
export interface TabsMenuProps {
  icon: string;
  title: string;
  path: string;
  name: string;
  close: boolean;
}

/* TabsState */
export interface TabsState {
  tabsMenuList: TabsMenuProps[];
}

/* AuthState */
export interface AuthState {
  routeName: string;
  authButtonList: {
    [key: string]: string[];
  };
  authMenuList: Menu.MenuOptions[];
}

/* KeepAliveState */
export interface KeepAliveState {
  keepAliveName: string[];
}
