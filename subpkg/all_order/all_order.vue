<template>
  <view class="all-order-container">
    <!-- 标签栏 -->
    <view class="tab-bar">
      <view
        v-for="(tab, index) in tabs"
        :key="index"
        class="tab-item"
        :class="{ active: activeTab === index }"
        @click="switchTab(index)"
      >
        <text class="tab-text">{{ tab }}</text>
      </view>
    </view>

    <!-- 订单内容区域 -->
    <view class="order-content">
      <!-- 暂无订单时显示 -->
      <view class="empty-order" v-if="!hasOrders">
        <view class="empty-icon">
          <uni-icons type="ticket" size="80" color="#E5E5E5"></uni-icons>
        </view>
        <view class="empty-text">暂无订单</view>
      </view>

      <!-- 订单列表 -->
      <view class="order-list" v-else>
        <!-- 订单项 -->
        <!-- 这里可以根据实际订单数据动态渲染 -->
      </view>
    </view>
  </view>
</template>

<script>
import { mapMutations  } from "vuex";
export default {
  data() {
    return {
      tabs: ["全部", "待付款", "待发货", "待收货/使用", "已完成"],
      activeTab: 0,
      hasOrders: false,
    };
  },
  methods: {
    // 返回上一页
    switchUpperBar() {
      uni.setNavigationBarTitle({
        title: "我的订单",
      });
    },
    goBack() {
      uni.navigateBack({
        delta: 1,
      });
    },
    // 切换标签
    switchTab(index) {
      console.log("切换到标签:", index);
      this.activeTab = index;

      // 根据标签索引跳转页面
      switch (index) {
        case 0: // 全部
          uni.navigateTo({
            url: "/subpkg/all_goods/all_goods",
          });
          break;
        case 1: // 待付款
          uni.navigateTo({
            url: "/subpkg/wait_settle/wait_settle",
          });
          break;
        case 2: // 待发货
          uni.navigateTo({
            url: "/subpkg/wait_send/wait_send",
          });
          break;
        case 3: // 待收货/使用
          uni.navigateTo({
            url: "/subpkg/wait_receive/wait_receive",
          });
          break;
        case 4: // 已完成
          uni.navigateTo({
            url: "/subpkg/finish/finish",
          });
          break;
      }
      
    },

  },
  onLoad() {
    this.switchUpperBar();
  },
};
</script>

<style lang="scss">
.all-order-container {
  height: 100%;
  background-color: #f5f5f5;
}

/* 导航栏样式 */
.nav-bar {
  display: flex;

  align-items: center;
  justify-content: space-between;
  height: 45px;
  background-color: #ffffff;
  padding: 0 15px;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;

  .nav-left {
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
  }

  .nav-title {
    font-size: 16px;
    font-weight: 500;
    color: #333333;
    align-items: center;
  }

  .nav-right {
    display: flex;
    align-items: center;

    .nav-icon {
      margin-left: 20px;
    }
  }
}

/* 标签栏样式 */
.tab-bar {
  display: flex;
  background-color: #ffffff;
  position: sticky;

  z-index: 99;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

  .tab-item {
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 45px;
    position: relative;
    cursor: pointer;
    transition: all 0.3s ease;

    .tab-text {
      font-size: 14px;
      color: #666666;
      transition: color 0.3s ease;
    }

    &.active {
      .tab-text {
        color: #6b47e2;
        font-weight: 500;
      }

      &::after {
        content: "";
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 24px;
        height: 3px;
        background-color: #6b47e2;
        border-radius: 1.5px;
        transition: all 0.3s ease;
      }
    }

    &:active {
      opacity: 0.7;
    }
  }
}

/* 订单内容区域 */
.order-content {
  min-height: calc(100vh - 90px);
  padding: 10px;

  /* 空订单样式 */
  .empty-order {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 150px;

    .empty-icon {
      margin-bottom: 20px;
    }

    .empty-text {
      font-size: 14px;
      color: #999999;
    }
  }

  /* 订单列表样式 */
  .order-list {
    /* 订单项样式可以根据实际需求添加 */
  }
}
</style>
