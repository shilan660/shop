<template>
  <view class="empty-container">
    <view class="empty-icon">
      <uni-icons type="cart" size="80" color="#E5E5E5"></uni-icons>
    </view>
    <view class="empty-text">暂无数据</view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        
      };
    }
  }
</script>

<style lang="scss">
.empty-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 600rpx;
  background-color: #FFFFFF;
}

.empty-icon {
  margin-bottom: 30rpx;
}

.empty-text {
  font-size: 28rpx;
  color: #999999;
}
</style>