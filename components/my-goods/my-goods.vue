<template>
  <view>
      <view class="goods-item">
        <view class="goods-img">
          <image :src="item.goods_small_logo" mode="aspectFill"></image>
        </view>
        <view class="goods-info">
          <view>
            {{ item.goods_name }}
          </view>
          <view> ￥{{ tofixed(item.goods_price) }} </view>
        </view>
      </view>
    </view>

</template>

<script>
  export default {
    props: {
      item: {
        type: Object,
        default: (

        ) => {
          return {
            goods_name: "商品名称",
            goods_price: 0,
            goods_small_logo: "https://img3.doubanio.com/f/movie/8dd0c794499fe925ae2ae89ee30cd225750457b4/pics/movie/celebrity-default-medium.png",
          };
        },
      },
    },
    name:"my-goods",
    data() {
      return {
        
      };
    },
    methods: {
      tofixed(num) {
        return Number(num).toFixed(2);
      }
  },
    
  }
</script>

<style lang="scss">
.goods-item {
  display: flex;
  margin-bottom: 20rpx;
}
.goods-img {
  width: 200rpx;
  height: 200rpx;
  display: block;
}
.goods-info {
  flex: 1;
  padding: 20rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 200rpx;
}
.goods-info view:first-child {
  font-size: 24rpx;
  font-weight: bold;
}
.goods-info view:last-child {
  font-size: 30rpx;
  color: red;
  align-self: flex-start;
}
.goods-img image {
  width: 100%;
  height: 100%;
}
</style>