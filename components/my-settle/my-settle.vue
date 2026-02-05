<template>
  <view class="settle-container">
    <view class="settle-bar">
      <!-- 全选 -->
      <view class="select-all">
        <radio-group>
          <radio value="1" :checked="isAllSelected" color="#ff0000" @click="changeAllState">
            全选
          </radio>
        </radio-group>
      </view>

      <!-- 合计价格 -->
      <view class="total-price">
        <view class="price-left"> 合计: </view>
        <view class="price-right"> ¥{{ totalPrice }} </view>
      </view>

      <!-- 结算按钮 -->
      <view class="settle-btn"> 结算({{ totalCount }}) </view>
    </view>
  </view>
</template>

<script>
import tabbarBadge from "@/maxins/tabbar-badge.js";
import { mapState, mapMutations, mapGetters } from "vuex";
export default {
  name: "my-settle",
  mixins: [tabbarBadge],
  data() {
    return {

    };
    
  },
  
  methods: {
    // 切换全选
    ...mapMutations("m_cart", ["toggleAll"]),
    changeAllState() {
      console.log(!this.isAllSelected)
      this.toggleAll(!this.isAllSelected);
      this.setTabBarBadge();
    },
  },
  computed: {
    ...mapGetters("m_cart", ["totalCount"]),
    ...mapGetters("m_cart", ["totalPrice"]),
    ...mapGetters("m_cart", ["totalAllPrice"]),
    ...mapGetters("m_cart", ["isAllSelected"]),
  },
};
</script>

<style lang="scss">

.settle-container {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: #ffffff;
  border-top: 1rpx solid #e0e0e0;
  z-index: 999;
}

.settle-bar {
  display: flex;
  align-items: center;
  height: 100rpx;
  padding: 0 20rpx;
}

.select-all {
  display: flex;
  align-items: center;
  margin-right: 20rpx;

  radio {
    transform: scale(1.1);
    margin-right: 8rpx;
  }
}

.total-price {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  font-size: 32rpx;
  margin-right: 20rpx;

  .price-left {
    font-size: 32rpx;
    color: #333333;
    margin-right: 8rpx;
  }

  .price-right {
    font-size: 32rpx;
    color: #ff0000;
  }
}

.settle-btn {
  width: 200rpx;
  height: 80rpx;
  background-color: #ff0000;
  color: #ffffff;
  border-radius: 6rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28rpx;
  font-weight: 500;
}
</style>
