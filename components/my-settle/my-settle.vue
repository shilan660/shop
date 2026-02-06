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
      <view class="settle-btn" @click="navigateToSettle"> 结算({{ totalCount }}) </view>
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
      time: 3,
      timer: null,
    };
  },
  
  methods: {
    ...mapMutations("m_cart", ["toggleAll"]),  
    ...mapMutations("m_user", ["setRedirectInfo"]),  
    // 切换全选
    changeAllState() {
      console.log(!this.isAllSelected)
      this.toggleAll(!this.isAllSelected);
      this.setTabBarBadge();
    },
    // 导航到结算页面
    navigateToSettle() {
      if (!this.totalCount) return uni.$showMsg("请选择商品");
      if (!this.token) return this.loginTime();
      if (!this.createDetailAddress) return uni.$showMsg("请选择收货地址");
      this.payOrder()
    },
    async payOrder() {
      const orderInfo = {

        // order_price: this.totalPrice,
        order_price: 0.01,
        consignee_addr: this.addressList.find((item) => item.isDefault),
        goods: this.cart.filter((item) => item.goods_state).map((item) => ({
          goods_id: item.goods_id,
          goods_number: item.goods_count,
          goods_price: item.goods_price,
        })),
      }
      const {data : res} = await this.$http.post('/api/public/v1/my/orders/create', orderInfo);
      if (res.code !== 200) {
        uni.$showMsg("创建订单失败!");
      }
      console.log(res)
      console.log(this.token)
    },
    // showtips
    showTips(seconds) {
      uni.showToast({
        title: '请登录后再结算! ' + seconds + ' 秒后跳转登录页',
        icon: "none",
        mask: true,
        duration: 1500,
      });
    },
    // 倒计时
    loginTime() {
      if (this.timer) clearInterval(this.timer);
      this.showTips(this.time);
      this.timer = setInterval(() => {
        this.time--;
        if (this.time <= 0) {
          clearInterval(this.timer);
          this.time = 3;
          uni.switchTab({
            url: "/pages/my/my",
            success: () => {
              this.setRedirectInfo({
                type: "switchTab",
                url: "/pages/cart/cart",
              });
            },
          });
        } else {
          this.showTips(this.time);
        }
      }, 1000);
    }, 
  },
  computed: {
    ...mapGetters("m_cart", ["totalCount", "totalAllPrice", "isAllSelected", "totalPrice"]),
    ...mapGetters("m_user", ["createDetailAddress"]),
    ...mapState("m_user", ["token", "addressList"]),
    ...mapState("m_cart", ["cart"]),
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
