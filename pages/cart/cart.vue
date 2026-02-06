<template>
  <view v-if="totalAllCount > 0">
    <my-address></my-address>

    <view class="cart-title">
      <view class="cart-title-icon">
        <uni-icons type="cart"></uni-icons>
      </view>
      <text>购物车</text>
    </view>
    <view class="cart-content">
      <uni-swipe-action>
        <block v-for="(item, index) in cart" :key="index">
          <uni-swipe-action-item
            :right-options="options"
            @click="swipeActionClickHandler(item)"
            :disabled="false"
          >
            <my-goods
              :item="item"
              :showRadio="true"
              :showNumber="true"
              :checked="item.goods_state"
              @change="handleChange"
            ></my-goods>
          </uni-swipe-action-item>
        </block>
        <!-- focus -->
      </uni-swipe-action>
    </view>
    <my-settle></my-settle>
  </view>
  <view v-else>
    <view class="empty-cart">
      <view class="empty-icon-container">
        <uni-icons type="cart-filled" size="80" color="#ffd700"></uni-icons>
      </view>
      <text class="tip-text">空空如也~</text>
    </view>
  </view>
</template>

<script>
import { mapState, mapGetters, mapMutations } from "vuex";
import tabbarBadge from "@/maxins/tabbar-badge.js";
export default {
  mixins: [tabbarBadge],
  data() {
    return {
      options: [
        {
          text: "删除",
          style: {
            backgroundColor: "#ff4949",
          },
        },
        {
          text: "加入收藏",
          style: {
            backgroundColor: "#ff9900",
          },
        },
      ],
    };
  },
  computed: {
    ...mapState("m_cart", ["cart"]),
    ...mapGetters("m_cart", ["totalAllCount", "totalCount"]),
  },
  methods: {
    handleChange(e) {
      // console.log(e);
      if (e.type === "changeCount") {
        this.updateGoodsCount(e);
      } else if (e.type === "changeState") {
        this.toggleGoodsState(e);
      }
      this.setTabBarBadge();
    },
    ...mapMutations("m_cart", [
      "toggleGoodsState",
      "updateGoodsCount",
      "removeSelectedGoods",
      "toggleAll",
    ]),

    swipeActionClickHandler(goods) {
      console.log(goods);
      console.log(this.cart);
      console.log(this.totalCount);

      this.removeSelectedGoods(goods);
      console.log(this.totalCount);
      this.setTabBarBadge();
    },
  },
};
</script>

<style lang="scss">
.cart-title {
  display: flex;
  align-items: center;
  padding: 20rpx;
  background-color: #ffffff;
  border-bottom: 1rpx solid #f0f0f0;
}

.cart-title-icon {
  margin-right: 10rpx;
}

.cart-title-icon uni-icons {
  font-size: 32rpx;
  color: #666666;
}

.cart-title text {
  font-size: 32rpx;
  color: #333333;
  font-weight: 500;
}
.empty-cart {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 600rpx;

  .empty-icon-container {
    width: 180rpx;
    height: 180rpx;
    border-radius: 50%;
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 30rpx;
    box-shadow: 0 4rpx 12rpx rgba(255, 107, 107, 0.3);
  }

  .tip-text {
    font-size: 28rpx;
    color: #999999;
    margin-top: 20rpx;
  }
}
</style>
