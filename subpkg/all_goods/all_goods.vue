<template>
  <view class="all-goods-container">
    <!-- 导航栏 -->
    <view class="nav-bar">
      <view class="nav-left" @click="goBack">
        <uni-icons type="back" size="20" color="#FFFFFF"></uni-icons>
      </view>
      <view class="nav-title">全部商品</view>
      <view class="nav-right">
        <uni-icons type="more" size="20" color="#FFFFFF" class="nav-icon"></uni-icons>
        <uni-icons type="scan" size="20" color="#FFFFFF" class="nav-icon"></uni-icons>
      </view>
    </view>
    
    <!-- 内容区域 -->
    <view class="content">
      <view class="empty-container">
        <view class="empty-icon">
          <uni-icons type="shop" size="80" color="#E5E5E5"></uni-icons>
        </view>
        <view class="empty-text">暂无商品</view>
      </view>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        
      };
    },
    methods: {
      // 返回上一页
      goBack() {
        uni.navigateBack({
          delta: 1
        });
      }
    }
  }
</script>

<style lang="scss">
.all-goods-container {
  height: 100%;
  background-color: #F5F5F5;
}

/* 导航栏样式 */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 45px;
  background-color: #FF0000;
  padding: 0 15px;
  position: sticky;
  top: 0;
  z-index: 100;

  .nav-left {
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .nav-title {
    font-size: 16px;
    font-weight: 500;
    color: #FFFFFF;
  }

  .nav-right {
    display: flex;
    align-items: center;

    .nav-icon {
      margin-left: 20px;
    }
  }
}

/* 内容区域 */
.content {
  min-height: calc(100vh - 45px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  .empty-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .empty-icon {
      margin-bottom: 30rpx;
    }

    .empty-text {
      font-size: 14px;
      color: #999999;
    }
  }
}
</style>