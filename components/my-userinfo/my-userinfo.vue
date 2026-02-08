<template>
  <view class="my-userinfo-container">
    <!-- 头像昵称区域 -->
    <view class="top-box">
      <image :src="userImg" class="avatar"></image>
      <view class="nickname">{{ userName }}</view>
    </view>
  </view>
  <!-- 面板的列表区域 -->
  <view class="panel-list">
    <!-- 第一个面板 -->
    <view class="panel">
      <!-- panel 的主体区域 -->
      <view class="panel-body">
        <!-- panel 的 item 项 -->
        <view class="panel-item" @click="goToOrder('like_shop')">
          <text>8</text>
          <text>收藏的店铺</text>
        </view>
        <view class="panel-item" @click="goToOrder('like_goods')">
          <text>14</text>
          <text>收藏的商品</text>
        </view>
        <view class="panel-item" @click="goToOrder('focus_goods')">
          <text>18</text>
          <text>关注的商品</text>
        </view>
        <view class="panel-item" @click="goToOrder('foot')">
          <text>84</text>
          <text>足迹</text>
        </view>
      </view>
    </view>

    <!-- 第二个面板 -->
    <view class="panel">
      <!-- 面板的标题 -->
      <view class="panel-title">
        <text class="title-text">我的订单</text>
        <view class="title-more" @click="goToOrder('all_order')">
          <text>查看更多</text>
          <uni-icons type="arrowright" size="15"></uni-icons>
        </view>
      </view>
      <!-- 面板的主体 -->
      <view class="panel-body">
        <!-- 面板主体中的 item 项 -->
        <view
          class="panel-item"
          :data-status="item.name"
          @click="goToOrder(item.name)"
          v-for="item in customIcons"
          :key="item.name"
        >
          <view v-if="item.name == 'wallet'">
            <uni-icons type="wallet" size="26" color="#666666"></uni-icons>
            <text>{{ item.text }}</text>
          </view>
          <view v-else>
            <text class="iconfont" style="font-size: 26px">{{
              item.unicode
            }}</text>
            <text>{{ item.text }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
  <!-- 第三个面板 -->
  <view class="panel">
    <!-- <view class="panel-title">
      <text class="title-text"></text>
    </view> -->
    <view class="panel-list-item" @click="goToAddress">
      <text>收货地址</text>
      <uni-icons type="arrowright" size="15"></uni-icons>
    </view>
    <view class="panel-list-item" @click="goToCustomerService">
      <text>联系客服</text>
      <uni-icons type="arrowright" size="15"></uni-icons>
    </view>
    <view class="panel-list-item" @click="logout">
      <text>退出登录</text>
      <uni-icons type="arrowright" size="15"></uni-icons>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from "vuex";
export default {
  name: "my-userinfo",
  data() {
    return {
      icons: [],
      customIcons: [
        {
          text: "待付款",
          name: "wallet",
        },
        {
          text: "待发货",
          name: "wait_set",
          unicode: "\ue649",
        },
        {
          text: "待收货",
          name: "wait",
          unicode: "\ue6b1",
        },
        {
          text: "已完成",
          name: "finish",
          unicode: "\ue65c",
        },
        {
          text: "退款/售后",
          name: "after",
          unicode: "\ue773",
        },
      ],
    };
  },
  computed: {
    ...mapState("m_user", ["userImg", "userName"]),
  },
  methods: {
    // 跳转订单页面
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
      uni.navigateTo({
        url: "/subpkg/" + path + "/" + path,
      });
    },
    // 退出登录
    ...mapMutations("m_user", ["logout"]),
    // 跳转到收货地址页面
    goToAddress() {
      uni.navigateTo({
        url: "/subpkg/all_address/all_address",
      });
    },
    // 跳转到联系客服页面
    goToCustomerService() {
      uni.navigateTo({
        url: "/subpkg/customer_service/customer_service",
      });
    },
  },
};
</script>

<style lang="scss">
@font-face {
  font-family: iconfont;
  src:
    url("../../static/my-icons/font_5124982_ysgn6j5kepf/iconfont.ttf")
      format("ttf"),
    url("../../static/my-icons/font_5124982_ysgn6j5kepf/iconfont.woff")
      format("woff"),
    url("../../static/my-icons/font_5124982_ysgn6j5kepf/iconfont.woff2")
      format("woff2");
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

        // 自定义图标样式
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

// 第一个面板的数字样式
.panel-item:first-child text:first-child,
.panel-item:nth-child(2) text:first-child,
.panel-item:nth-child(3) text:first-child,
.panel-item:nth-child(4) text:first-child {
  font-size: 18px;
  font-weight: 500;
  color: #333333;
  margin-bottom: 4rpx;
}

// 确保点击区域可点击
.panel-item {
  cursor: pointer;
  transition: opacity 0.2s;

  &:active {
    opacity: 0.7;
  }
}
</style>
