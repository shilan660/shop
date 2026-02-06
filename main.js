import { createSSRApp } from "vue";
import App from "./App.vue";
import { $http } from "@escook/request-miniprogram";
import { createStore } from "vuex";

import store from "./store/store.js";
export function createApp() {
  const app = createSSRApp(App);
  app.use(store);
  app.mount("#app");
  app.config.globalProperties.$http = $http;
  $http.baseUrl = "https://api-hmugo-web.itheima.net";
  // 这里$http不负责处理loading，只负责发送请求(loding等方法需要通过uni.showLoading等方法调用)
  // console.log(uni.getStorageSync("token"));
  $http.beforeRequest = function (options) {
    // do somethimg...
    uni.showLoading({
      title: "数据加载中...",
    });
    if (options.url.indexOf("/wxlogin/") === -1) {
      options.header = { Authorization: store.state.m_user.token };
      console.log(options);      
    }


  };
  $http.afterRequest = function () {
    // do somethimg...
    uni.hideLoading();
  };

  uni.$showMsg = function (title="数据加载失败" , duration=1500) {
    uni.showToast({
      title: title,
      icon: "none",
      duration: duration,
    });
  };
  return {
    app,
  };
}
