<template>
  <view class="goods-detail">
  <view v-if="goods_info.goods_name">
    <swiper
      :indicator-dots="true"
      :autoplay="true"
      :interval="3000"
      :duration="500"
      circular="true"
    >
      <swiper-item
        v-for="(item, index) in goods_info.pics"
        :key="index"
        @click="previewImage(index)"
      >
        <image :src="item.pics_big" mode="aspectFill"></image>
      </swiper-item>
    </swiper>
    <view class="goods-info">
      <view class="goods-price">
        <view class="price">¥{{ goods_info.goods_price }}</view>
      </view>
      <view>
        <view class="goods-name">
          {{ goods_info.goods_name }}
        </view>
        <view class="like">
          <uni-icons :type="this.isLiked ? 'heart-filled' : 'heart'" size="24" color="red"       @click="addLike"></uni-icons>
        </view>
      </view>

      <view class="yf">快递: 免运费 </view>
    </view>
  </view>
  <rich-text :nodes="goods_info.goods_introduce"></rich-text>
  <uni-goods-nav :fill="true" @click="handleClick" @buyClick="handleBuyClick" :options="options" :buttonGroup="buttonGroup" class="goods-nav"></uni-goods-nav>
  </view>
</template>

<script>
export default {
  data() {
    return {
      goods_info: {},
      isLiked: false,
      options: [
      {
        icon: "shop",
        text: "店铺",
      },
      {
        icon: "cart",
        text: "购物车",
        info: 2
      }
      ],
      buttonGroup: [
        {
          text: "加入购物车",
          backgroundColor: "#ff0000",
          color: "#ffffff",
        },
        {
          text: "立即购买",
          backgroundColor: "#ff9a00",
          color: "#ffffff",
        },
      ],
    };
  },
  methods: {
    previewImage(index) {
      uni.previewImage({
        urls: this.goods_info.pics.map((item) => item.pics_big),
        current: this.goods_info.pics[index].pics_big,
        longPressActions: {
          itemList: ["保存图片"],
          success: (res) => {
            if (res.index === 0) {
              uni.$http.showMsg("保存成功");
            }
          },
        },
      });
    },
    async getGoodsDetail(goods_id) {
      const res = await this.$http.get("/api/public/v1/goods/detail", {
        goods_id,
      });
      console.log(res);
      if (res.statusCode !== 200) return uni.$http.showMsg("获取商品详情失败");
      // 处理商品介绍中的HTML标签
      res.data.message.goods_introduce = res.data.message.goods_introduce.replace(/<img/g, '<img style="display:block;margin:0 auto;"').replace(/webp/g, 'jpg');
      this.goods_info = res.data.message;
    },
    addLike() { 
      this.isLiked = !this.isLiked
    },
    handleClick(e) {
      
      // console.log(e.content.icon);
      if(e.content.icon === "cart") {
        uni.switchTab({
          url: "/pages/cart/cart",
        });
      }
    },
  },
  onLoad(option) {
    const goods_id = option.goods_id;
    this.getGoodsDetail(goods_id);
  },
};
</script>

<style lang="scss">
swiper {
  height: 750rpx;

  image {
    width: 100%;
    height: 100%;
  }
}

.goods-info {
  padding: 20rpx;
  background-color: #ffffff;
  margin-top: 10rpx;
}

.goods-price {
  margin-bottom: 20rpx;
}

.price {
  font-size: 40rpx;
  font-weight: bold;
  color: #ff0000;
}

.goods-info > view:nth-child(2) {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20rpx;
}

.goods-name {
  flex: 1;
  font-size: 30rpx;
  color: #333333;
  line-height: 40rpx;
  margin-right: 20rpx;
}

.like {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #999999;
  font-size: 24rpx;
}

.like uni-icons {
  margin-bottom: 5rpx;
}

.yf {
  font-size: 26rpx;
  color: #666666;
}

.goods-nav {
  margin-top: 20rpx;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
}
.goods-detail {
  padding-bottom: 100rpx;
}
</style>
