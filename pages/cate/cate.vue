<template>
  <my-search :bgColor="bgColor" :radius="radius" @click="goToSearch"></my-search>
  <view>
    <view class="scroll-view-container">
      <scroll-view
        class="left-scroll-view"
        scroll-y
        :style="{ height: height + 'px' }"
      >
        <!-- 左侧分类项 -->
        <view
          class="left-scroll-view-item"
          v-for="(item, index) in cateList"
          :key="item.catId"
          @click="leftClickHandle(item, index)"
          :class="{ active: item.active }"
          >{{ item.catName }}
        </view>
      </scroll-view>
      <scroll-view
        class="right-scroll-view"
        scroll-y
        :style="{ height: height + 'px' }"
        :scroll-top="scrollTop"
      >
        <!-- 二级分类标题 -->
        <view
          class="right-title"
          v-for="item in cateListl2[active]"
          :key="item.catId"
        >
          / {{ item.catName }} /
          <view class="right-grid">
            <view
              class="right-item"
              v-for="item2 in item.children"
              :key="item2.catId"
              @click="goToFloorDate(item2)"
            >
              <image
                :src="item2.catIcon"
                class="right-item-img"
                mode="aspectFit"
              />
              <text class="right-item-text">
                {{ item2.catName }}
              </text>
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  </view>
</template>

<script>
import tabbarBadge from "@/maxins/tabbar-badge.js";
export default {
  mixins: [tabbarBadge],
  data() {
    return {
      height: uni.getSystemInfoSync().windowHeight - 50,
      cateList: [],
      cateListl2: [],
      active: 0,
      scrollTop: 0,
      bgColor: 'white',
      radius: 18,
    };
  },
  onLoad() {
    const sysInfo = uni.getSystemInfoSync();
    // 可用高度 = 屏幕高度 - navigationBar高度 - tabBar高度 - 自定义的search组件高度
    this.height = sysInfo.windowHeight - 50;
    this.getCateList();
  },
  methods: {
    async getCateList() {
      const { data: res } = await this.$http.get("/admin/category");
      console.log(res);
      if (res.meta.status !== 200) return uni.$showMsg();
      this.cateList = res.message;
      this.cateListl2 = res.message.map((item) => item.children);
      this.cateList[0].active = true;
    },
    // 点击左侧分类项时触发的事件处理函数
    leftClickHandle(item, index) {
      // 1. 先将所有分类项的 active 类名移除
      this.cateList.forEach((item) => (item.active = false));
      // 2. 为当前点击的分类项添加 active 类名
      item.active = true;
      // 3. 更新 active 索引
      this.active = index;
      // 4. 滚动到对应的位置
      this.scrollTop = this.scrollTop === 0 ? 1 : 0;
    },
    goToFloorDate(item) {
      uni.navigateTo({
        url: "/subpkg/floorDate/floorDate?cat_id=" + item.cat_id,
      });
    },
    goToSearch() {
      uni.navigateTo({
        url: "/subpkg/search/search",
      });
    },
  },
};
</script>

<style lang="scss">
.scroll-view-container {
  height: 100%;
  display: flex;
}
.left-scroll-view {
  height: 80rpx;
  line-height: 80rpx;
}
.scroll-view-container {
  display: flex;

  .left-scroll-view {
    width: 120px;

    .left-scroll-view-item {
      line-height: 60px;
      background-color: #f7f7f7;
      text-align: center;
      font-size: 12px;

      // 激活项的样式
      &.active {
        background-color: #ffffff;
        position: relative;

        // 渲染激活项左侧的红色指示边线
        &::before {
          content: " ";
          display: block;
          width: 3px;
          height: 30px;
          background-color: #c00000;
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
        }
      }
    }
  }
}
.right-scroll-view-item {
  line-height: 60px;
  background-color: #f7f7f7;
  text-align: center;
  font-size: 12px;
}
/* 右侧整体 */
.right-scroll-view {
  background-color: #ffffff;
  padding: 20rpx;
}

/* 顶部分类标题：/ 电视 / */
.right-title {
  text-align: center;
  font-size: 28rpx;
  color: #333;
  margin-bottom: 20rpx;
  position: relative;
}

.right-title::before,
.right-title::after {
  content: "";
  position: absolute;
  top: 50%;
  width: 80rpx;
  height: 2rpx;
  background-color: #e0e0e0;
}

.right-title::before {
  left: 40rpx;
}

.right-title::after {
  right: 40rpx;
}

/* 三级分类宫格 */
.right-grid {
  display: flex;
  flex-wrap: wrap;
}

/* 单个分类项 */
.right-item {
  width: 33.33%;
  padding: 30rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* 图片 */
.right-item-img {
  width: 120rpx;
  height: 80rpx;
  margin-bottom: 12rpx;
}

/* 文本 */
.right-item-text {
  font-size: 26rpx;
  color: #666;
  text-align: center;
}

/* 点击态（适老很重要） */
.right-item:active {
  background-color: #f5f5f5;
  border-radius: 12rpx;
}
</style>
