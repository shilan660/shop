<template>
  <view class="my-container">
    <my-userinfo @need-login="openLogin"></my-userinfo>

    <!-- 登录弹层组件（未登录时由子组件触发打开） -->
    <my-login :visible="showLogin" @close="showLogin=false" @login-success="onLoginSuccess" />
  </view>
</template>

<script>
import tabbarBadge from "@/maxins/tabbar-badge.js";
import { mapState } from "vuex";
import MyLogin from "@/components/my-login/my-login.vue";
import MyUserinfo from "@/components/my-userinfo/my-userinfo.vue";

export default {
  mixins: [tabbarBadge],
  components: { MyLogin, MyUserinfo },
  data() {
    return {
      showLogin: false,
    };
  },
  computed: {
    ...mapState("m_user", ["token"]),
  },
  methods: {
    openLogin() {
      this.showLogin = true;
    },
    onLoginSuccess() {
      this.showLogin = false;
    }
  }
};
</script>

<style lang="scss">
.page,
.my-container {
  height: 100%;
}
</style>
