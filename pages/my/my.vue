<template>
  <view class="my-container">
    <view v-if="!this.token">
      <my-login></my-login>
    </view>
    <view v-else>
      <my-userinfo></my-userinfo>
    </view>
  </view>
</template>

<script>
import tabbarBadge from "@/maxins/tabbar-badge.js";
import {mapState , mapGetters , mapMutations} from "vuex";
export default {
  
  mixins: [tabbarBadge],
  data() {
    return {
      
    };
  },
  
  computed: {
    ...mapState("m_user", ["token"]),

  },
}
</script>

<style lang="scss">
.page,
.my-container {
  height: 100%;
}
</style>