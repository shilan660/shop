<template>
  <view class="page">
    <!-- 顶部筛选栏（占位） -->
    <view class="filter-bar">
      <view class="filter-left" @click="onTapCategory">
        <text class="filter-left-text">分类</text>
        <text class="filter-left-arrow">▼</text>
      </view>

      <scroll-view class="filter-tabs" scroll-x>
        <view class="tab" :class="{ active: activeTab === 'promo' }" @click="setTab('promo')">促销</view>
        <view class="tab" :class="{ active: activeTab === 'cut' }" @click="setTab('cut')">降价</view>
        <view class="tab" :class="{ active: activeTab === 'coupon' }" @click="setTab('coupon')">有券</view>
        <view class="tab" :class="{ active: activeTab === 'stock' }" @click="setTab('stock')">有货</view>
      </scroll-view>
    </view>

    <!-- 统计 + 编辑 -->
    <view class="summary-bar" v-if="list.length > 0">
      <text class="summary-text">共 {{ list.length }} 件商品</text>
      <text class="summary-edit" @click="toggleEdit">
        {{ editMode ? "完成" : "编辑" }}
      </text>
    </view>

    <!-- 空状态 -->
    <view v-if="list.length === 0" class="empty">
      <view class="empty-icon">
        <uni-icons type="star-filled" size="72" color="#ffd700"></uni-icons>
      </view>
      <text class="empty-title">空空如也~</text>
      <text class="empty-sub">快去收藏你喜欢的商品吧</text>
      <button class="empty-btn" @click="goHome">去逛逛</button>
    </view>

    <!-- 列表 -->
    <view v-else class="list" :class="{ 'has-bottom-bar': editMode }">
      <uni-swipe-action>
        <block v-for="item in list" :key="item.id">
          <uni-swipe-action-item
            :right-options="swipeOptions"
            @click="onSwipeAction(item)"
            :disabled="editMode"
          >
            <view class="item" @click="onTapItem(item)">
              <!-- 编辑模式勾选 -->
              <view v-if="editMode" class="check" @click.stop="toggleSelect(item.id)">
                <view class="check-circle" :class="{ checked: selectedSet.has(item.id) }">
                  <text v-if="selectedSet.has(item.id)" class="check-mark">✓</text>
                </view>
              </view>

              <!-- 左图 -->
              <image class="item-img" :src="item.cover" mode="aspectFill"></image>

              <!-- 右内容 -->
              <view class="item-main">
                <view class="item-title">
                  {{ item.title }}
                </view>

                <view class="item-sub">
                  颜色：{{ item.specColor }}　{{ item.specText }}
                </view>

                <view class="item-bottom">
                  <view class="price-wrap">
                    <text class="price-symbol">¥</text>
                    <text class="price">{{ item.price }}</text>

                    <text v-if="item.cutPrice > 0" class="tag-cut">
                      已降价¥{{ item.cutPrice.toFixed(2) }}
                    </text>
                  </view>

                  <button class="btn-similar" @click.stop="onTapSimilar(item)">
                    查看相似
                  </button>
                </view>
              </view>
            </view>
          </uni-swipe-action-item>
        </block>
      </uni-swipe-action>

      <!-- 预留：加载更多状态 -->
      <view class="load-more">
        <text v-if="loading">加载中...</text>
        <text v-else-if="finished">没有更多了</text>
        <text v-else>上拉加载更多</text>
      </view>
    </view>

    <!-- 底部编辑栏 -->
    <view v-if="editMode" class="bottom-bar">
      <view class="bottom-left" @click="toggleSelectAll">
        <view class="check-circle big" :class="{ checked: isAllSelected }">
          <text v-if="isAllSelected" class="check-mark">✓</text>
        </view>
        <text class="bottom-text">全选</text>
      </view>

      <button class="btn-delete" :disabled="selectedCount === 0" @click="deleteSelected">
        删除 ({{ selectedCount }})
      </button>
    </view>
  </view>
</template>

<script>
import { mapState } from "vuex";

export default {
  data() {
    return {
      activeTab: "promo",

      // ✅ 样品数据（你接接口后替换）
      list: [
        {
          id: 1,
          cover:
            "https://img10.360buyimg.com/n7/jfs/t1/226154/12/21228/123901/6534f84fF8b885f0c/0b2c2c1a1b4d9a0c.jpg",
          title: "KTC 23.8英寸2K原生180Hz显示器 HDR450nit FastIPS升降旋转底座",
          specColor: "爆款",
          specText: "23.8英寸/2K/180Hz/升降旋转",
          price: "767.00",
          cutPrice: 0,
        },
      ],

      // 编辑模式
      editMode: false,
      selectedSet: new Set(),

      // 左滑按钮
      swipeOptions: [
        { text: "删除", style: { backgroundColor: "#ff4949" } },
      ],

      // 分页预留
      page: 1,
      pageSize: 10,
      loading: false,
      finished: false,
    };
  },

  computed: {
    ...mapState("m_user", ["token"]),
    isLogin() {
      return !!this.token;
    },

    selectedCount() {
      return this.selectedSet.size;
    },

    isAllSelected() {
      return this.list.length > 0 && this.selectedSet.size === this.list.length;
    },
  },

  onLoad() {
    // ✅ 预留：进入页面拉接口
    // this.fetchFavorites(true);
  },

  async onPullDownRefresh() {
    // await this.fetchFavorites(true);
    uni.stopPullDownRefresh();
  },

  onReachBottom() {
    // this.fetchFavorites(false);
  },

  methods: {
    setTab(tab) {
      this.activeTab = tab;
      // ✅ 预留：切 tab 重新请求
      // this.fetchFavorites(true);
    },

    onTapCategory() {
      // ✅ 预留：弹出分类选择
    },

    toggleEdit() {
      this.editMode = !this.editMode;
      // 退出编辑时清空选择
      if (!this.editMode) {
        this.selectedSet = new Set();
      }
    },

    toggleSelect(id) {
      const next = new Set(this.selectedSet);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      this.selectedSet = next;
    },

    toggleSelectAll() {
      if (this.isAllSelected) {
        this.selectedSet = new Set();
      } else {
        this.selectedSet = new Set(this.list.map((x) => x.id));
      }
    },

    async deleteSelected() {
      if (this.selectedCount === 0) return;

      const ok = await new Promise((resolve) => {
        uni.showModal({
          title: "提示",
          content: `确定删除选中的 ${this.selectedCount} 件收藏吗？`,
          success: (res) => resolve(res.confirm),
          fail: () => resolve(false),
        });
      });
      if (!ok) return;

      const ids = Array.from(this.selectedSet);

      // ✅ 预留：批量删除收藏接口（推荐）
      // await this.apiDeleteFavorites(ids);

      // 先本地删除（你接接口后可保留）
      this.list = this.list.filter((x) => !this.selectedSet.has(x.id));
      this.selectedSet = new Set();

      if (this.list.length === 0) {
        this.editMode = false;
      }

      uni.showToast({ title: "删除成功", icon: "success" });
    },

    async onSwipeAction(item) {
      // 只有一个按钮：删除
      const ok = await new Promise((resolve) => {
        uni.showModal({
          title: "提示",
          content: "确定删除该收藏吗？",
          success: (res) => resolve(res.confirm),
          fail: () => resolve(false),
        });
      });
      if (!ok) return;

      // ✅ 预留：单个删除收藏接口
      // await this.apiDeleteOne(item.id);

      // 本地删除
      this.list = this.list.filter((x) => x.id !== item.id);
      const next = new Set(this.selectedSet);
      next.delete(item.id);
      this.selectedSet = next;

      uni.showToast({ title: "已删除", icon: "success" });
    },

    onTapItem(item) {
      if (this.editMode) {
        this.toggleSelect(item.id);
        return;
      }
      // ✅ 预留：跳商品详情
      // uni.navigateTo({ url: `/subpkg/goods_detail/goods_detail?goods_id=${item.id}` })
      uni.showToast({ title: "点击商品（预留跳转详情）", icon: "none" });
    },

    onTapSimilar(item) {
      // ✅ 预留：查看相似
      uni.showToast({ title: "查看相似（预留）", icon: "none" });
    },

    goHome() {
      uni.switchTab({ url: "/pages/home/home" });
    },

    /**
     * ✅ 预留：获取收藏列表接口
     */
    async fetchFavorites(refresh = true) {
      if (!this.isLogin) {
        this.list = [];
        return;
      }
      if (this.loading) return;

      if (refresh) {
        this.page = 1;
        this.finished = false;
      } else {
        if (this.finished) return;
        this.page += 1;
      }

      this.loading = true;
      try {
        // const { data: res } = await this.$http.get('/admin/user/favorite/goods', {
        //   page: this.page,
        //   pageSize: this.pageSize,
        //   tab: this.activeTab,
        // })
        // const newList = res.data.list || []

        const newList = []; // 占位
        if (refresh) this.list = newList;
        else this.list = this.list.concat(newList);

        // this.finished = newList.length < this.pageSize
        this.finished = true; // 占位
      } catch (e) {
        uni.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },

    /**
     * ✅ 预留：单删接口
     */
    async apiDeleteOne(id) {
      // await this.$http.post('/admin/user/favorite/goods/delete', { id })
    },

    /**
     * ✅ 预留：批量删接口
     */
    async apiDeleteFavorites(ids) {
      // await this.$http.post('/admin/user/favorite/goods/batchDelete', { ids })
    },
  },
};
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background: #f6f6f6;
}

/* 顶部筛选条 */
.filter-bar {
  display: flex;
  align-items: center;
  padding: 18rpx 20rpx;
  background: #fff;
  border-bottom: 1rpx solid #eee;
}

.filter-left {
  display: flex;
  align-items: center;
  margin-right: 16rpx;
  color: #e64340;
  font-weight: 600;
}

.filter-left-text {
  font-size: 30rpx;
}

.filter-left-arrow {
  margin-left: 8rpx;
  font-size: 22rpx;
}

.filter-tabs {
  flex: 1;
  white-space: nowrap;
}

.tab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 56rpx;
  padding: 0 28rpx;
  margin-right: 16rpx;
  border-radius: 999rpx;
  background: #f3f3f3;
  color: #666;
  font-size: 26rpx;
}

.tab.active {
  background: #ffecec;
  color: #e64340;
  font-weight: 600;
}

/* 统计条 */
.summary-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx 20rpx;
  background: #fff;
  border-bottom: 1rpx solid #eee;
}

.summary-text {
  font-size: 26rpx;
  color: #666;
}

.summary-edit {
  font-size: 28rpx;
  color: #e64340;
}

/* 空状态 */
.empty {
  padding-top: 180rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.empty-icon {
  width: 160rpx;
  height: 160rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6rpx 16rpx rgba(255, 107, 107, 0.25);
}

.empty-title {
  margin-top: 26rpx;
  font-size: 32rpx;
  color: #333;
  font-weight: 600;
}

.empty-sub {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #999;
}

.empty-btn {
  margin-top: 30rpx;
  width: 240rpx;
  height: 78rpx;
  line-height: 78rpx;
  border-radius: 999rpx;
  background: #07c160;
  color: #fff;
  font-size: 28rpx;
}
.empty-btn::after {
  border: none;
}

/* 列表 */
.list {
  padding: 12rpx 0;
}
.list.has-bottom-bar {
  padding-bottom: 120rpx;
}

.item {
  display: flex;
  align-items: center;
  padding: 18rpx 20rpx;
  background: #fff;
  border-bottom: 1rpx solid #f0f0f0;
}

.check {
  margin-right: 14rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.check-circle {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  border: 2rpx solid #d9d9d9;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
}
.check-circle.checked {
  border-color: #e64340;
  background: #e64340;
}
.check-circle.big {
  width: 44rpx;
  height: 44rpx;
}

.check-mark {
  color: #fff;
  font-size: 26rpx;
  line-height: 1;
}

.item-img {
  width: 170rpx;
  height: 170rpx;
  border-radius: 10rpx;
  background: #f2f2f2;
  flex-shrink: 0;
}

.item-main {
  flex: 1;
  margin-left: 16rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

.item-title {
  font-size: 30rpx;
  color: #222;
  line-height: 40rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.item-sub {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: #999;
  line-height: 34rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.item-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12rpx;
}

.price-wrap {
  display: flex;
  align-items: baseline;
  min-width: 0;
}

.price-symbol {
  font-size: 24rpx;
  color: #e64340;
  margin-right: 4rpx;
}

.price {
  font-size: 34rpx;
  color: #e64340;
  font-weight: 700;
}

.tag-cut {
  margin-left: 14rpx;
  padding: 6rpx 12rpx;
  border-radius: 999rpx;
  border: 1rpx solid #ffb3b3;
  color: #e64340;
  font-size: 22rpx;
  background: #fff5f5;
  white-space: nowrap;
}

.btn-similar {
  height: 56rpx;
  line-height: 56rpx;
  padding: 0 18rpx;
  border-radius: 999rpx;
  background: #fff;
  color: #1a73e8;
  border: 1rpx solid #bcd6ff;
  font-size: 26rpx;
}
.btn-similar::after {
  border: none;
}

/* 加载更多 */
.load-more {
  padding: 24rpx 0 40rpx;
  text-align: center;
  color: #999;
  font-size: 24rpx;
}

/* 底部编辑栏 */
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: 110rpx;
  background: #fff;
  border-top: 1rpx solid #eee;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20rpx;
  z-index: 10;
}

.bottom-left {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.bottom-text {
  font-size: 28rpx;
  color: #333;
}

.btn-delete {
  height: 76rpx;
  line-height: 76rpx;
  padding: 0 28rpx;
  border-radius: 999rpx;
  background: #ff4949;
  color: #fff;
  font-size: 28rpx;
}
.btn-delete[disabled] {
  opacity: 0.5;
}
.btn-delete::after {
  border: none;
}
</style>
