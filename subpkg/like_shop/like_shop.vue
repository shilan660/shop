<template>
  <view class="page">
    <!-- 顶部搜索 + 编辑 -->
    <view class="top-search">
      <view class="search-box" @click="onTapSearch">
        <uni-icons type="search" size="18" color="#999"></uni-icons>
        <text class="search-placeholder">输入想找的店铺</text>
      </view>
      <text class="edit-btn" v-if="shops.length > 0" @click="toggleEdit">
        {{ editMode ? "完成" : "编辑" }}
      </text>
    </view>

    <!-- 一级Tab：关注/入会/买过/逛过（占位） -->
    <view class="primary-tabs">
      <view
        class="ptab"
        :class="{ active: primaryTab === 'follow' }"
        @click="setPrimaryTab('follow')"
        >关注</view
      >
      <view
        class="ptab"
        :class="{ active: primaryTab === 'join' }"
        @click="setPrimaryTab('join')"
        >入会</view
      >
      <view
        class="ptab"
        :class="{ active: primaryTab === 'bought' }"
        @click="setPrimaryTab('bought')"
        >买过</view
      >
      <view
        class="ptab"
        :class="{ active: primaryTab === 'visit' }"
        @click="setPrimaryTab('visit')"
        >逛过</view
      >

      <view class="right-tools">
        <view class="filter" @click="onTapFilter">
          <text>筛选</text>
          <text class="funnel">⏷</text>
        </view>
        <view class="layout" @click="onTapLayout">
          <text class="layout-icon">≡</text>
        </view>
      </view>
    </view>

    <!-- 二级筛选：全部/特别关注/有上新/有活动 -->
    <view class="secondary-tabs">
      <view
        class="stab"
        :class="{ active: secondaryTab === 'all' }"
        @click="setSecondaryTab('all')"
        >全部</view
      >
      <view
        class="stab"
        :class="{ active: secondaryTab === 'vip' }"
        @click="setSecondaryTab('vip')"
        >特别关注</view
      >
      <view
        class="stab"
        :class="{ active: secondaryTab === 'new' }"
        @click="setSecondaryTab('new')"
        >有上新</view
      >
      <view
        class="stab"
        :class="{ active: secondaryTab === 'act' }"
        @click="setSecondaryTab('act')"
        >有活动</view
      >
    </view>

    <!-- 空状态 -->
    <view v-if="shops.length === 0" class="empty">
      <view class="empty-icon">
        <uni-icons type="shop" size="70" color="#fff"></uni-icons>
      </view>
      <text class="empty-title">空空如也~</text>
      <text class="empty-sub">快去关注你喜欢的店铺吧</text>
      <button class="empty-btn" @click="goHome">去逛逛</button>
    </view>

    <!-- 列表 -->
    <view v-else class="list" :class="{ 'has-bottom-bar': editMode }">
      <uni-swipe-action>
        <block v-for="s in shops" :key="s.id">
          <uni-swipe-action-item
            :right-options="swipeOptions"
            @click="onSwipeDelete(s)"
            :disabled="editMode"
          >
            <view class="card" @click="onTapShop(s)">
              <!-- 编辑模式勾选 -->
              <view
                v-if="editMode"
                class="check"
                @click.stop="toggleSelect(s.id)"
              >
                <view
                  class="check-circle"
                  :class="{ checked: selectedSet.has(s.id) }"
                >
                  <text v-if="selectedSet.has(s.id)" class="check-mark">✓</text>
                </view>
              </view>

              <!-- 头部：头像+标签+店名+关注时间 + 进店按钮 -->
              <view class="card-header">
                <image class="logo" :src="s.logo" mode="aspectFill"></image>

                <view class="shop-info">
                  <view class="name-row">
                    <text v-if="s.selfOwned" class="tag-self">自营</text>
                    <text class="shop-name">{{ s.name }}</text>
                  </view>
                  <text class="follow-time">{{ s.followTime }}</text>
                </view>

                <button class="btn-enter" @click.stop="enterShop(s)">
                  进店
                </button>
              </view>

              <!-- 商品预览图 -->
              <view class="preview">
                <image
                  v-for="(img, idx) in s.previewImgs"
                  :key="idx"
                  class="pimg"
                  :src="img"
                  mode="aspectFill"
                ></image>
              </view>
            </view>
          </uni-swipe-action-item>
        </block>
      </uni-swipe-action>

      <!-- 底部提示（占位） -->
      <view class="footer-tip">
        <text v-if="loading">加载中...</text>
        <text v-else-if="finished"
          >已经到底啦 ~ 共{{ shops.length }}家店铺</text
        >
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

      <button
        class="btn-delete"
        :disabled="selectedCount === 0"
        @click="deleteSelected"
      >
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
      // tabs
      primaryTab: "follow",
      secondaryTab: "all",

      // 编辑模式
      editMode: false,
      selectedSet: new Set(),

      // 左滑删除
      swipeOptions: [{ text: "删除", style: { backgroundColor: "#ff4949" } }],

      // ✅ 样品数据（你接接口后替换）
      shops: [
        {
          id: 101,
          name: "罗马仕自营旗舰店",
          logo: "https://img10.360buyimg.com/img/jfs/t1/183784/11/23604/17604/63f3270bF3e7f43f0/36b12d6f2c1f69fe.png",
          selfOwned: true,
          followTime: "一年前关注",
          previewImgs: [
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/178806/12/33471/122202/64f96f56Fbc1d9f5c/4b4c0c9d2c2db2a8.jpg",
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/151018/26/32202/90264/64b4f8f4F9e8e3bc1/2bdfc7c4f2a6a73e.jpg",
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/178928/20/34078/86568/65128698F7fbc5e3c/4f0e2c82a7a32d21.jpg",
          ],
        },
      ],

      // 分页预留
      page: 1,
      pageSize: 10,
      loading: false,
      finished: true, // 样品先默认到底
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
      return (
        this.shops.length > 0 && this.selectedSet.size === this.shops.length
      );
    },
  },

  onLoad() {
    // ✅ 预留：进页面请求
    // this.fetchFollowShops(true);
  },

  async onPullDownRefresh() {
    // await this.fetchFollowShops(true);
    uni.stopPullDownRefresh();
  },

  onReachBottom() {
    // this.fetchFollowShops(false);
  },

  methods: {
    // tabs
    setPrimaryTab(tab) {
      this.primaryTab = tab;
      // ✅ 预留：切换一级tab请求
      // this.fetchFollowShops(true);
    },
    setSecondaryTab(tab) {
      this.secondaryTab = tab;
      // ✅ 预留：切换二级tab请求
      // this.fetchFollowShops(true);
    },

    // 搜索/筛选/布局（占位）
    onTapSearch() {
      // ✅ 预留：跳搜索页 / 弹输入框
      // uni.navigateTo({ url: '/subpkg/search_shop/search_shop' })
      uni.showToast({ title: "搜索占位", icon: "none" });
    },
    onTapFilter() {
      uni.showToast({ title: "筛选占位", icon: "none" });
    },
    onTapLayout() {
      uni.showToast({ title: "布局切换占位", icon: "none" });
    },

    // 编辑
    toggleEdit() {
      this.editMode = !this.editMode;
      if (!this.editMode) this.selectedSet = new Set();
    },
    toggleSelect(id) {
      const next = new Set(this.selectedSet);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      this.selectedSet = next;
    },
    toggleSelectAll() {
      if (this.isAllSelected) this.selectedSet = new Set();
      else this.selectedSet = new Set(this.shops.map((x) => x.id));
    },

    async deleteSelected() {
      if (this.selectedCount === 0) return;

      const ok = await new Promise((resolve) => {
        uni.showModal({
          title: "提示",
          content: `确定删除选中的 ${this.selectedCount} 家店铺吗？`,
          success: (res) => resolve(res.confirm),
          fail: () => resolve(false),
        });
      });
      if (!ok) return;

      const ids = Array.from(this.selectedSet);

      // ✅ 预留：批量删除接口
      // await this.apiBatchDelete(ids);

      // 本地删除（你接接口后可保留）
      this.shops = this.shops.filter((x) => !this.selectedSet.has(x.id));
      this.selectedSet = new Set();

      if (this.shops.length === 0) this.editMode = false;

      uni.showToast({ title: "删除成功", icon: "success" });
    },

    async onSwipeDelete(shop) {
      const ok = await new Promise((resolve) => {
        uni.showModal({
          title: "提示",
          content: "确定删除该关注店铺吗？",
          success: (res) => resolve(res.confirm),
          fail: () => resolve(false),
        });
      });
      if (!ok) return;

      // ✅ 预留：单删接口
      // await this.apiDeleteOne(shop.id);

      this.shops = this.shops.filter((x) => x.id !== shop.id);
      const next = new Set(this.selectedSet);
      next.delete(shop.id);
      this.selectedSet = next;

      uni.showToast({ title: "已删除", icon: "success" });
    },

    // 点击店铺卡片
    onTapShop(shop) {
      if (this.editMode) {
        this.toggleSelect(shop.id);
        return;
      }
      // ✅ 预留：跳店铺详情/店铺首页
      // uni.navigateTo({ url: `/subpkg/shop/shop?id=${shop.id}` })
      uni.showToast({ title: "点击店铺（预留跳转）", icon: "none" });
    },
    enterShop(shop) {
      // ✅ 预留：进店
      uni.showToast({ title: "进店（预留）", icon: "none" });
    },

    goHome() {
      uni.switchTab({ url: "/pages/home/home" });
    },

    /**
     * ✅ 预留：拉关注店铺列表接口
     */
    async fetchFollowShops(refresh = true) {
      if (!this.isLogin) {
        this.shops = [];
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
        // const { data: res } = await this.$http.get('/admin/user/follow/shops', {
        //   page: this.page,
        //   pageSize: this.pageSize,
        //   primaryTab: this.primaryTab,
        //   secondaryTab: this.secondaryTab,
        //   keyword: '', // 搜索关键字占位
        // })
        // const newList = res.data.list || []

        const newList = []; // 占位

        if (refresh) this.shops = newList;
        else this.shops = this.shops.concat(newList);

        // this.finished = newList.length < this.pageSize
        this.finished = true; // 占位
      } catch (e) {
        uni.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },

    // ✅ 预留：单删接口
    async apiDeleteOne(id) {
      // await this.$http.post('/admin/user/follow/shops/delete', { id })
    },
    // ✅ 预留：批量删接口
    async apiBatchDelete(ids) {
      // await this.$http.post('/admin/user/follow/shops/batchDelete', { ids })
    },
  },
};
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background: #f6f6f6;
}

/* 顶部搜索 + 编辑 */
.top-search {
  display: flex;
  align-items: center;
  gap: 18rpx;
  padding: 18rpx 20rpx;
  background: #fff;
}

.search-box {
  flex: 1;
  height: 72rpx;
  border-radius: 16rpx;
  background: #f3f3f3;
  display: flex;
  align-items: center;
  padding: 0 18rpx;
  gap: 10rpx;
}

.search-placeholder {
  color: #999;
  font-size: 28rpx;
}

.edit-btn {
  color: #666;
  font-size: 30rpx;
}

/* 一级tab */
.primary-tabs {
  display: flex;
  align-items: center;
  padding: 14rpx 20rpx 6rpx;
  background: #fff;
  border-bottom: 1rpx solid #eee;
}

.ptab {
  font-size: 34rpx;
  color: #333;
  margin-right: 26rpx;
  font-weight: 600;
  opacity: 0.75;
}
.ptab.active {
  color: #e64340;
  opacity: 1;
}

.right-tools {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 18rpx;
  color: #666;
  font-size: 28rpx;
}

.filter {
  display: flex;
  align-items: center;
  gap: 6rpx;
}
.funnel {
  font-size: 22rpx;
}

.layout-icon {
  font-size: 34rpx;
}

/* 二级tab */
.secondary-tabs {
  display: flex;
  align-items: center;
  gap: 18rpx;
  padding: 14rpx 20rpx 16rpx;
  background: #fff;
}

.stab {
  height: 58rpx;
  padding: 0 26rpx;
  border-radius: 999rpx;
  background: #f3f3f3;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 26rpx;
  color: #666;
}
.stab.active {
  background: #ffecec;
  color: #e64340;
  font-weight: 600;
}

/* 空状态 */
.empty {
  padding-top: 190rpx;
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
  padding: 16rpx 20rpx 20rpx;
}
.list.has-bottom-bar {
  padding-bottom: 130rpx;
}

/* 店铺卡片 */
.card {
  background: #fff;
  border-radius: 18rpx;
  padding: 18rpx 18rpx 16rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
}

/* 头部布局 */
.card-header {
  display: flex;
  align-items: center;
  gap: 14rpx;
}

.check {
  margin-right: 6rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 勾选圈 */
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

.logo {
  width: 86rpx;
  height: 86rpx;
  border-radius: 50%;
  background: #f2f2f2;
  flex-shrink: 0;
}

.shop-info {
  flex: 1;
  min-width: 0;
}

.name-row {
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.tag-self {
  padding: 4rpx 10rpx;
  border-radius: 8rpx;
  background: #ffebeb;
  color: #e64340;
  font-size: 22rpx;
  font-weight: 600;
  flex-shrink: 0;
}

.shop-name {
  font-size: 30rpx;
  color: #222;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.follow-time {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #999;
}

.btn-enter {
  height: 58rpx;
  line-height: 58rpx;
  padding: 0 18rpx;
  border-radius: 999rpx;
  background: #fff;
  color: #e64340;
  border: 1rpx solid #ffb3b3;
  font-size: 26rpx;
}
.btn-enter::after {
  border: none;
}

/* 预览图 */
.preview {
  margin-top: 16rpx;
  display: flex;
  gap: 10rpx;
}

.pimg {
  flex: 1;
  height: 170rpx;
  border-radius: 14rpx;
  background: #f2f2f2;
}

/* 底部提示 */
.footer-tip {
  padding: 26rpx 0 18rpx;
  text-align: center;
  color: #aaa;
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
