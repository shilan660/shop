<template>
  <view>
    <view class="goods-item">
      <view class="radio-container" v-if="showRadio">
        <radio-group @change="handleClickChange">
          <radio
            color="#c00000"
            @click="handleClick"
            :checked="item.goods_state"
          ></radio>
        </radio-group>
      </view>
      <view class="goods-img" @click="navigateToDetail">
        <image :src="item.goods_small_logo" mode="aspectFill"></image>
      </view>
      <view class="goods-info">
        <view @click="navigateToDetail">
          {{ item.goods_name }}
        </view>
        <view class="price-container">
          <view> ￥{{ tofixed(item.goods_price) }} </view>
          <uni-number-box
            v-if="this.showNumber"
            v-model="item.goods_count"
            :min="1"
            :step="1"
            :precision="0"
            :border="false"
            @change="handleClickChange"
          ></uni-number-box>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import tabbarBadge from "@/maxins/tabbar-badge.js";
export default {
  mixins: [tabbarBadge],
  props: {
    showRadio: {
      type: Boolean,
      default: false,
    },
    showNumber: {
      type: Boolean,
      default: false,
    },
    item: {
      type: Object,
      default: () => {
        return {
          goods_name: "商品名称",
          goods_price: 0,
          goods_count: 1,
          goods_state: false,
          goods_small_logo:
            "https://img3.doubanio.com/f/movie/8dd0c794499fe925ae2ae89ee30cd225750457b4/pics/movie/celebrity-default-medium.png",
        };
      },
    },
  },
  name: "my-goods",
  data() {
    return {};
  },
  methods: {
    handleClick() {
      this.$emit("change", {
        type: "changeState",
        goods_id: this.item.goods_id,
        goods_state: !this.item.goods_state,
      });
    },
    tofixed(num) {
      return Number(num).toFixed(2);
    },
    handleClickChange(val) {
      console.log(this.item);
      this.setTabBarBadge();
      this.$emit("change", {
        type: "changeCount",
        goods_id: this.item.goods_id,
        goods_count: this.item.goods_count,
      });
    },
    navigateToDetail() {
      uni.navigateTo({
        url: `/subpkg/goods_detail/goods_detail?goods_id=${this.item.goods_id}`,
      });
    },
  },
};
</script>

<style lang="scss">
.goods-item {
  display: flex;
  align-items: flex-start;
  margin-bottom: 20rpx;
  background-color: #ffffff;
  padding: 20rpx;
  border-radius: 8rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

// .price-container {
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
//   }

.radio-container {
  margin-right: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 60rpx;
}

.goods-img {
  width: 160rpx;
  height: 160rpx;
  display: block;
  margin-right: 20rpx;
  flex-shrink: 0;
}

.goods-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 160rpx;
}

.goods-info view:first-child {
  font-size: 24rpx;
  font-weight: 500;
  color: #333333;
  line-height: 36rpx;
  flex: 1;
}

.goods-info view:nth-child(2) {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.goods-info view:nth-child(2) > view:first-child {
  font-size: 30rpx;
  color: #ff0000;
  margin-bottom: 0;
}

.goods-img image {
  width: 100%;
  height: 100%;
  border-radius: 8rpx;
  background-color: #f5f5f5;
}
</style>
