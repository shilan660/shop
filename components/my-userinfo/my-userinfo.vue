<template>
  <view class="my-userinfo-container">
    <!-- 顶部 -->
    <view
      class="top-box"
      @click="go({ type: 'navigateTo', url: '/subpkg/user_profile/user_profile' })"
    >
      <image v-if="isLogin && userImg" :src="userImg" class="avatar"></image>
      <uni-icons v-else type="contact-filled" size="90" color="#C0C0C0"></uni-icons>

      <view class="nickname">
        {{ isLogin ? userName : "点击显示微信头像" }}
      </view>
    </view>

    <!-- 面板列表 -->
    <view class="panel-list">
      <!-- 第一面板：未登录时数字为 0 -->
      <view class="panel">
        <view class="panel-body">
          <view
            class="panel-item"
            @click="go({ type: 'navigateTo', url: '/subpkg/like_shop/like_shop' })"
          >
            <text>{{ isLogin ? likeShopCount : 0 }}</text>
            <text>收藏的店铺</text>
          </view>

          <view
            class="panel-item"
            @click="go({ type: 'navigateTo', url: '/subpkg/like_goods/like_goods' })"
          >
            <text>{{ isLogin ? likeGoodsCount : 0 }}</text>
            <text>收藏的商品</text>
          </view>

          <view
            class="panel-item"
            @click="go({ type: 'navigateTo', url: '/subpkg/focus_goods/focus_goods' })"
          >
            <text>{{ isLogin ? focusGoodsCount : 0 }}</text>
            <text>关注的商品</text>
          </view>

          <view
            class="panel-item"
            @click="go({ type: 'navigateTo', url: '/subpkg/foot/foot' })"
          >
            <text>{{ isLogin ? footCount : 0 }}</text>
            <text>足迹</text>
          </view>
        </view>
      </view>

      <!-- 第二面板：订单 -->
      <view class="panel">
        <view class="panel-title">
          <text class="title-text">我的订单</text>
          <view
            class="title-more"
            @click="go({ type: 'navigateTo', url: '/subpkg/all_order/all_order' })"
          >
            <text>查看更多</text>
            <uni-icons type="arrowright" size="15"></uni-icons>
          </view>
        </view>

        <view class="panel-body">
          <view
            class="panel-item"
            v-for="item in customIcons"
            :key="item.name"
            @click="goToOrder(item.name)"
          >
            <view v-if="item.name === 'wallet'">
              <uni-icons type="wallet" size="26" color="#666666"></uni-icons>
              <text>{{ item.text }}</text>
            </view>
            <view v-else>
              <text class="iconfont" style="font-size: 26px">{{ item.unicode }}</text>
              <text>{{ item.text }}</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 第三面板 -->
      <view class="panel">
        <view
          class="panel-list-item"
          @click="go({ type: 'navigateTo', url: '/subpkg/all_address/all_address' })"
        >
          <text>收货地址</text>
          <uni-icons type="arrowright" size="15"></uni-icons>
        </view>

        <view
          class="panel-list-item"
          @click="go({ type: 'navigateTo', url: '/subpkg/customer_service/customer_service' })"
        >
          <text>联系客服</text>
          <uni-icons type="arrowright" size="15"></uni-icons>
        </view>

        <view class="panel-list-item" @click="onLogout">
          <text>{{ isLogin ? "退出登录" : "登录/完善资料" }}</text>
          <uni-icons type="arrowright" size="15"></uni-icons>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from "vuex";

export default {
  name: "my-userinfo",
  data() {
    return {
      customIcons: [
        { text: "待付款", name: "wallet" },
        { text: "待发货", name: "wait_set", unicode: "\ue649" },
        { text: "待收货", name: "wait", unicode: "\ue6b1" },
        { text: "已完成", name: "finish", unicode: "\ue65c" },
        { text: "退款/售后", name: "after", unicode: "\ue773" },
      ],

      // ✅ 不写死：从本地存储长度读（先占位）
      likeShopCount: 0,
      likeGoodsCount: 0,
      focusGoodsCount: 0,
      footCount: 0,
    };
  },

  computed: {
    ...mapState("m_user", ["userImg", "userName", "token"]),
    isLogin() {
      return !!this.token;
    },
  },

  // ✅ 每次进入我的页面都刷新一下数量（返回也会触发）
  onShow() {
    this.refreshCounts();
  },

  methods: {
    ...mapMutations("m_user", ["logout", "setRedirectInfo"]),

    // ✅ 统一跳转
    go(redirectInfo) {
      if (!redirectInfo || !redirectInfo.url) return;

      if (!this.isLogin) {
        this.setRedirectInfo(redirectInfo);
        this.$emit("need-login");
        return;
      }

      if (redirectInfo.type === "switchTab") {
        uni.switchTab({ url: redirectInfo.url });
      } else {
        uni.navigateTo({ url: redirectInfo.url });
      }
    },

    goToOrder(status) {
      let path = "";
      switch (status) {
        case "wallet":
          path = "wait_settle";
          break;
        case "wait_set":
          path = "wait_send";
          break;
        case "wait":
          path = "wait_receive";
          break;
        case "finish":
          path = "finish";
          break;
        case "after":
          path = "after";
          break;
        default:
          path = status;
      }
      this.go({ type: "navigateTo", url: "/subpkg/" + path + "/" + path });
    },

    onLogout() {
      if (!this.isLogin) {
        this.$emit("need-login");
        return;
      }
      this.logout();
      // 退出后数量清零
      this.likeShopCount = 0;
      this.likeGoodsCount = 0;
      this.focusGoodsCount = 0;
      this.footCount = 0;
    },

    /**
     * ✅ 从本地存储读取数量（你只需要把 key 改成你项目真实的）
     * - 收藏店铺：like_shop_list
     * - 收藏商品：like_goods_list
     * - 关注商品：focus_goods_list
     * - 足迹：foot_list
     */
    refreshCounts() {
      if (!this.isLogin) return;

      const likeShop = uni.getStorageSync("like_shop_list");
      const likeGoods = uni.getStorageSync("like_goods_list");
      const focusGoods = uni.getStorageSync("focus_goods_list");
      const foot = uni.getStorageSync("foot_list");

      this.likeShopCount = Array.isArray(likeShop) ? likeShop.length : 0;
      this.likeGoodsCount = Array.isArray(likeGoods) ? likeGoods.length : 0;
      this.focusGoodsCount = Array.isArray(focusGoods) ? focusGoods.length : 0;
      this.footCount = Array.isArray(foot) ? foot.length : 0;
    },
  },
};
</script>

<style lang="scss">
/* 你原来的样式不动，直接复制即可 */
@font-face {
  font-family: iconfont;
  src:
    url("../../static/my-icons/font_5124982_ysgn6j5kepf/iconfont.ttf") format("ttf"),
    url("../../static/my-icons/font_5124982_ysgn6j5kepf/iconfont.woff") format("woff"),
    url("../../static/my-icons/font_5124982_ysgn6j5kepf/iconfont.woff2") format("woff2");
}

.iconfont {
  font-family: "iconfont" !important;
  font-size: 16px;
  font-style: normal;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.my-userinfo-container {
  height: 100%;
  background-color: #f7f7f7;

  .top-box {
    height: 400rpx;
    background-color: #f7f7f7;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .avatar {
      display: block;
      width: 90px;
      height: 90px;
      border-radius: 45px;
      border: 2px solid white;
      box-shadow: 0 1px 5px rgba(0, 0, 0, 0.3);
    }

    .nickname {
      color: black;
      font-size: 16px;
      margin-top: 10px;
    }
  }
}

.panel-list {
  padding: 0 10px;
  position: relative;
  top: -10px;

  .panel {
    background-color: white;
    border-radius: 8rpx;
    margin-bottom: 12rpx;
    box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);

    .panel-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      line-height: 45px;
      padding: 0 10px;
      font-size: 15px;
      border-bottom: 1px solid #f4f4f4;

      .title-text {
        font-size: 16px;
        font-weight: 500;
        color: #333333;
      }

      .title-more {
        display: flex;
        align-items: center;
        font-size: 13px;
        color: #999999;

        uni-icons {
          margin-left: 4rpx;
          color: #999999;
        }
      }
    }

    .panel-body {
      display: flex;
      justify-content: space-around;
      padding: 20rpx 0;

      .panel-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        color: #666666;
        padding: 0 10rpx;
        flex: 1;
        text-align: center;

        > view {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;

          uni-icons {
            margin-bottom: 8rpx;
            color: #666666;
          }

          text {
            font-size: 13px;
            color: #666666;
            line-height: 1.2;
          }
        }

        .iconfont {
          font-size: 26px;
          color: #666666;
          margin-bottom: 8rpx;
        }
      }
    }
  }
}

.panel {
  background-color: white;
  border-radius: 8rpx;
  margin: 0 10px 12rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);

  .panel-list-item {
    height: 45px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 15px;
    padding: 0 10px;
    border-bottom: 1px solid #f4f4f4;

    &:last-child {
      border-bottom: none;
    }

    text {
      color: #333333;
    }

    uni-icons {
      color: #999999;
    }
  }
}

// 数字样式
.panel-item text:first-child {
  font-size: 18px;
  font-weight: 500;
  color: #333333;
  margin-bottom: 4rpx;
}

// 点击反馈
.panel-item {
  cursor: pointer;
  transition: opacity 0.2s;
  &:active {
    opacity: 0.7;
  }
}
</style>
