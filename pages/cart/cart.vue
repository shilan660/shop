<template>
  <view v-if="totalAllCount > 0">
    <my-address></my-address>
  
  <view>
    <view class="cart-title">
      <view class="cart-title-icon">
        <uni-icons type="cart"></uni-icons>
      </view>
      <text>购物车</text>
    </view>
      <view class="cart-content">
        <uni-swipe-action>   
          <block v-for="(item, index) in cart" :key="index">
            <uni-swipe-action-item :right-options="options" @click="swipeActionClickHandler(item)"  :disabled=false>
              <my-goods :item="item" :showRadio="true" :showNumber="true" :checked="item.goods_state" @change="handleChange"></my-goods>
            </uni-swipe-action-item>
          </block>
          <!-- focus -->

        </uni-swipe-action>    
      </view>
    </view>

  <my-settle></my-settle>
  </view>  
  <view v-else>
    <view class="cart-empty">
      <image src="/static/images/cart-empty.png" alt="购物车为空" class="empty-img"></image>
      <text class="tip-text">购物车为空</text>
    </view>
  </view>
</template>

<script>
import {mapState, mapGetters, mapMutations} from "vuex";
import tabbarBadge from "@/maxins/tabbar-badge.js";
export default {
  mixins: [tabbarBadge],
  data() {
    return {
      options: [
        {
          text: '删除',
          style: {
            backgroundColor: '#ff4949',
          }
        },
        {
          text: '加入收藏',
          style: {
            backgroundColor: '#ff9900',
          }
        },
      ],
    };
  },
  computed: {
    ...mapState('m_cart', ['cart']),
    ...mapGetters('m_cart', ['totalAllCount']),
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
    ...mapMutations('m_cart', ["toggleGoodsState", "updateGoodsCount", "removeSelectedGoods"], ["toggleAll"]), 
    ...mapGetters('m_cart', ['totalCount']),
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
  padding-top: 150px;

  .empty-img {
    width: 90px;
    height: 90px;
  }

  .tip-text {
    font-size: 12px;
    color: gray;
    margin-top: 15px;
  }
}
</style>
