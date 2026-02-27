<template>
  <view class="search-box">
    <my-search :bgColor="bgColor" :radius="radius" @click="goToSearch"></my-search>   
  </view>
  <view>
    <view class="swiper">
      <swiper :indicator-dots="true" :autoplay="true" :interval="3000">
        <swiper-item v-for="(item,i) in swiperList" :key="i">
          <navigator :url="'/subpkg/goods_detail/goods_detail?goods_id=' + item.goods_id">
            <image :src="item.imageSrc" mode="aspectFill"></image>
          </navigator>
        </swiper-item>
      </swiper>
    </view>
    <view class="nav-list">
      <view class="nav-item" v-for="(item, i) in navList" :key="i" @click="navClickHandle(item)">
        <image :src="item.imageSrc" class="nav-img"></image>
      </view>
    </view>
    <view class="floor-list">
      <view class="floor-item" v-for="(item, i) in floorList" :key="i">
        <image :src="item.floor_title.image_src" class="floor-img"></image>
        <!-- <image :src="item.product_list[0].image_src" class="floor-img"></image> -->
        <!-- 楼层图片区域 -->
        <view class="floor-img-box">
          <!-- 左侧大图片的盒子 -->
          <navigator class="left-img-box" :url="item.product_list[0].navigator_url">   
            <image :src="item.product_list[0].image_src" :style="{width: item.product_list[0].image_width + 'rpx'}" mode="widthFix"></image>
          </navigator>
          <!-- 右侧 4 个小图片的盒子 -->
          <view class="right-img-box">
            <navigator class="right-img-item" v-for="(item2, i2) in item.product_list.slice(1, 5)" :key="i2" :style="{width: item2.image_width + 'rpx'}"  :url="item2.navigator_url">
              <view>
                <image :src="item2.image_src" mode="widthFix" :style="{width: item2.image_width + 'rpx'}"></image>
              </view>
            </navigator>
          </view>
        </view>
      </view>
    </view>

  </view>
</template>

<script>
import tabbarBadge from "@/maxins/tabbar-badge.js";
  export default {
    mixins: [tabbarBadge],
    data() {
      return {
        swiperList: [],
        navList: [],
        floorList: [],
        bgColor: 'white',
        radius: 18,
      }
      
  },
    onLoad() {
      this.getSwiperList()
      this.getNavList()
      this.getFloorList()
  },
    methods: {
      async getSwiperList() {
        const { data: res } = await this.$http.get('/admin/home/banner')
        console.log(res)
        console.log(1)
        if(res.meta.status !== 200) return uni.$showMsg()
        this.swiperList = res.message
      },
      async getNavList() {
        const { data : res} = await this.$http.get('/admin/home/categoryList')
        if (res.meta.status !== 200) return uni.$showMsg()
        console.log(1)
        console.log(res.meta.status)
        console.log(res.message)
        this.navList = res.message
      },
      navClickHandle(item) {
        if (item.name === '分类') {
          uni.switchTab({
          url: '../cate/cate'
        })
        } 
      },
      async getFloorList() {
        const { data: res } = await this.$http.get('/admin/home/floordata')
        if(res.meta.status !== 200) return uni.$showMsg()
        console.log(2)
        console.log(res)
        res.message.forEach(item => {
          item.product_list.forEach(item2 => {
            console.log(item2)
            item2.navigator_url = '/subpkg/floorDate/floorDate?' + item2.navigator_url.split('?')[1]
          })
        })
        this.floorList = res.message

      },
      goToSearch() {
        uni.navigateTo({
          url: "/subpkg/search/search",
        });
      },
  }

}
</script>

<style lang="scss">
  /* 圆角与阴影，让轮播图更立体 */
  .swiper {
    height: 300rpx;
    border-radius: 16rpx;
    overflow: hidden;
    box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.12);
    margin: 20rpx;
  }

  /* 指示点个性化 */
  swiper .wx-swiper-dot,
  swiper .a-swiper-dot,
  swiper .uni-swiper-dot {
    width: 12rpx;
    height: 12rpx;
    background: rgba(255, 255, 255, 0.6);
    border-radius: 50%;
    margin: 0 6rpx;
    transition: all 0.3s ease;
  }

  swiper .wx-swiper-dot-active,
  swiper .a-swiper-dot-active,
  swiper .uni-swiper-dot-active {
    width: 24rpx;
    border-radius: 6rpx;
    background: #fff;
  }

  .swiper-item {
    height: 300rpx;
  }

  image {
    height: 300rpx;
    width: 100%;
    display: block;
  }

 /* 导航区域整体卡片化，增强视觉层次 */
.nav-list {
  display: flex;
  justify-content: space-around;
  margin: 15px 0;

  .nav-img {
    width: 128rpx;
    height: 140rpx;
  }

}
  /* 楼层标题区域美化：卡片式悬浮 + 渐变文字 + 阴影 */
  .floor-list {
    margin: 20rpx;
  }

  .floor-item {
    margin-bottom: 24rpx;
    border-radius: 16rpx;
    overflow: hidden;
    background: #fff;
    box-shadow: 0 6rpx 20rpx rgba(0, 0, 0, 0.08);
  }

  .floor-img {
    width: 100%;
    height: 60rpx;
    display: block;
    object-fit: contain;
    background: linear-gradient(135deg, #f5f7fa 0%, #e4e7f1 100%);
    padding: 12rpx 0;
  }
.right-img-box {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
}

.floor-img-box {
  display: flex;
  padding-left: 10rpx;
}
.search-box {
  position : sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
}
</style>