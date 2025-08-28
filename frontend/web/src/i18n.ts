import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      "welcome": "Welcome to Mappins",
      "map_view": "Map View",
      "location_editor": "Location Editor",
      "blog_editor": "Blog Editor",
      "profile": "Profile",
      "social_feed": "Social Feed",
      "chat": "Chat",
      "save": "Save",
      "cancel": "Cancel",
      "edit": "Edit",
      "delete": "Delete",
      "share": "Share",
      "follow": "Follow",
      "unfollow": "Unfollow",
      "login": "Login",
      "logout": "Logout",
      "register": "Register"
    }
  },
  zh: {
    translation: {
      "welcome": "歡迎來到 Mappins",
      "map_view": "地圖視圖",
      "location_editor": "地點編輯器",
      "blog_editor": "部落格編輯器",
      "profile": "個人檔案",
      "social_feed": "社群動態",
      "chat": "聊天",
      "save": "儲存",
      "cancel": "取消",
      "edit": "編輯",
      "delete": "刪除",
      "share": "分享",
      "follow": "追蹤",
      "unfollow": "取消追蹤",
      "login": "登入",
      "logout": "登出",
      "register": "註冊"
    }
  },
  'zh-TW': {
    translation: {
      "welcome": "歡迎來到 Mappins",
      "map_view": "地圖視圖",
      "location_editor": "地點編輯器",
      "blog_editor": "部落格編輯器",
      "profile": "個人檔案",
      "social_feed": "社群動態",
      "chat": "聊天",
      "save": "儲存",
      "cancel": "取消",
      "edit": "編輯",
      "delete": "刪除",
      "share": "分享",
      "follow": "追蹤",
      "unfollow": "取消追蹤",
      "login": "登入",
      "logout": "登出",
      "register": "註冊"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;