<template>
  <view class="page">
    <!-- 顶部 Tabs -->
    <view class="tabs">
      <view
        class="tab"
        :class="{ active: tab === 'apply' }"
        @click="switchTab('apply')"
        >售后申请</view
      >
      <view
        class="tab"
        :class="{ active: tab === 'processing' }"
        @click="switchTab('processing')"
        >处理中</view
      >
      <view
        class="tab"
        :class="{ active: tab === 'to_rate' }"
        @click="switchTab('to_rate')"
        >待评价</view
      >
      <view
        class="tab"
        :class="{ active: tab === 'records' }"
        @click="switchTab('records')"
        >申请记录</view
      >
    </view>

    <!-- 搜索 + 筛选 -->
    <view class="search-bar">
      <view class="search">
        <uni-icons type="search" size="18" color="#999"></uni-icons>
        <input
          class="search-input"
          v-model="keyword"
          placeholder="商品名称/商品编号/订单编号/序列号"
          confirm-type="search"
          @confirm="onSearch"
        />
      </view>

      <view class="filter" @click="openFilter">
        <uni-icons type="settings" size="18" color="#999"></uni-icons>
        <text>筛选</text>
      </view>
    </view>

    <!-- 广告位（可删） -->
    <view class="banner" v-if="showBanner">
      <view class="banner-left">
        <text class="banner-btn">了解详情</text>
      </view>
      <view class="banner-mid">
        <text class="banner-title">享国补</text>
        <text class="banner-sub">客服教您拿下国家补贴</text>
      </view>
      <view class="banner-right"></view>
    </view>

    <!-- 列表 -->
    <view v-if="list.length > 0" class="list">
      <block v-for="item in list" :key="item.id">
        <view class="card" @click="goGoods(item)">
          <!-- 店铺行 -->
          <view class="shop-row">
            <view class="shop-left">
              <text class="jd">WQJ</text>
              <text class="shop-name">{{ item.shopName }}</text>
            </view>
          </view>

          <!-- 商品行 -->
          <view class="goods-row">
            <image
              class="goods-img"
              :src="item.cover"
              mode="aspectFill"
            ></image>

            <view class="goods-mid">
              <view class="goods-title">
                {{ item.title }}
              </view>

              <view class="tags" v-if="item.tags?.length">
                <text class="tag" v-for="(t, i) in item.tags" :key="i">{{
                  t
                }}</text>
              </view>

              <view class="spec">
                <text>数量：{{ item.qty }}</text>
                <text class="dot">·</text>
                <text>{{ item.spec }}</text>
              </view>

              <view class="hint" v-if="item.hint">{{ item.hint }}</view>
              <view class="disabled-hint" v-if="item.disabledText">{{
                item.disabledText
              }}</view>
            </view>
          </view>

          <!-- 底部按钮（仅在“售后申请”tab展示更贴近截图） -->
          <view v-if="tab === 'apply'" class="actions" @click.stop>
            <button
              class="btn"
              :class="{ disabled: !item.canApply }"
              :disabled="!item.canApply"
              @click="applyAfterSale(item)"
            >
              申请售后
            </button>
          </view>
        </view>
      </block>

      <view class="footer-tip">
        <text v-if="loading">加载中...</text>
        <text v-else-if="finished">没有更多啦~</text>
        <text v-else>上拉加载更多</text>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty">
      <view class="empty-icon">
        <uni-icons type="refresh" size="60" color="#fff"></uni-icons>
      </view>
      <text class="empty-title">空空如也~</text>
      <text class="empty-sub">暂时没有相关售后内容</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      useMock: true, // ✅ 接口接好后改 false

      tab: "apply", // apply | processing | to_rate | records
      keyword: "",
      showBanner: true,

      // ✅ mock 列表（按截图风格）
      list: [
        {
          id: "A1",
          shopName: "",
          cover:
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/220024/2/19456/126395/65019a0cF4c2c6a1f/9f5f1d5a6a6b3a1e.jpg",
          title: "三顿半澎湃装精品黑咖啡 拿铁美式冷萃...",
          tags: ["7天价保", "免费上门退换", "破损包退换"],
          qty: 1,
          spec: "60颗 MIX混合装",
          canApply: true,
          disabledText: "",
          hint: "",
          orderId: "O1001",
          goodsId: "G1001",
        },
        {
          id: "A2",
          shopName: "",
          cover:
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/183951/5/37844/110537/656ad3b0F2c3d4b5a/ae7d6dd9a8c4a4a3.jpg",
          title: "安耳悠 德国耳塞防噪音睡觉睡眠专用工...",
          tags: ["免费上门退换", "上门换新", "闪电退款"],
          qty: 1,
          spec: "天际蓝 5副【降噪款】",
          canApply: false,
          disabledText: "该状态暂不支持申请售后",
          hint: "",
          orderId: "O1002",
          goodsId: "G1002",
        },
        {
          id: "A3",
          shopName: "",
          cover:
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/229016/35/14464/154600/65155f66F0f1b77b0/c6b6f716b13e0b59.jpg",
          title: "匹克男士专业速干透气运动短袖游泳上...",
          tags: ["免费上门退换", "运动医疗保障", "7天价保"],
          qty: 1,
          spec: "休闲T恤泳衣黑，2XL（高175-1...）",
          canApply: true,
          disabledText: "",
          hint: "这个商品好评率高达100%，别错过！",
          orderId: "O1003",
          goodsId: "G1003",
        },
      ],

      // 分页预留
      page: 1,
      pageSize: 10,
      loading: false,
      finished: true,
    };
  },

  onLoad() {
    // ✅ 预留：加载列表
    // this.fetchAfterSaleList(true)
  },

  onPullDownRefresh() {
    // this.fetchAfterSaleList(true)
    uni.stopPullDownRefresh();
  },

  onReachBottom() {
    // this.fetchAfterSaleList(false)
  },

  methods: {
    switchTab(t) {
      this.tab = t;
      this.page = 1;

      // ✅ tab 切换时重新拉数据
      // this.fetchAfterSaleList(true)

      // mock：简单提示
      if (this.useMock) {
        // 你也可以在这里根据 tab 切换 mock list
      }
    },

    onSearch() {
      // ✅ 预留：关键字搜索
      // this.fetchAfterSaleList(true)
      uni.showToast({ title: "搜索（预留）", icon: "none" });
    },

    openFilter() {
      // ✅ 预留：筛选弹窗
      uni.showActionSheet({
        itemList: ["可申请售后", "不可申请", "仅上门退换", "仅退款"],
        success: () => uni.showToast({ title: "筛选（预留）", icon: "none" }),
      });
    },

    goGoods(item) {
      // ✅ 预留：点击卡片跳转商品/订单详情
      // uni.navigateTo({ url:`/subpkg/order_detail/order_detail?order_id=${item.orderId}` })
    },

    applyAfterSale(item) {
      if (!item.canApply) return;

      // ✅ 预留：跳申请售后页
      // uni.navigateTo({
      //   url: `/subpkg/after_apply/after_apply?orderId=${item.orderId}&goodsId=${item.goodsId}`
      // })

      uni.showToast({ title: "申请售后（预留）", icon: "none" });
    },

    // =========================
    // ✅ 接口预留（把注释解开换你的真实接口）
    // =========================
    async fetchAfterSaleList(refresh = true) {
      if (this.useMock) return;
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
        // const { data: res } = await this.$http.get('/admin/after_sale/list', {
        //   tab: this.tab,           // apply/processing/to_rate/records
        //   keyword: this.keyword,   // 搜索词
        //   page: this.page,
        //   pageSize: this.pageSize,
        // })
        // const list = res.data.list || []
        // const mapped = list.map(x => ({
        //   id: x.id,
        //   shopName: x.shopName,
        //   cover: x.cover,
        //   title: x.title,
        //   tags: x.tags || [],
        //   qty: x.qty,
        //   spec: x.spec,
        //   canApply: !!x.canApply,
        //   disabledText: x.disabledText,
        //   hint: x.hint,
        //   orderId: x.orderId,
        //   goodsId: x.goodsId
        // }))
        const mapped = []; // 占位

        if (refresh) this.list = mapped;
        else this.list = this.list.concat(mapped);

        // this.finished = mapped.length < this.pageSize
        this.finished = true; // 占位
      } catch (e) {
        uni.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background: #f6f6f6;
}

/* tabs */
.tabs {
  display: flex;
  background: #fff;
  padding: 18rpx 18rpx 0;
  gap: 18rpx;
}
.tab {
  padding: 18rpx 8rpx;
  font-size: 30rpx;
  color: #666;
  position: relative;
}
.tab.active {
  color: #111;
  font-weight: 900;
}
.tab.active::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 120rpx;
  height: 6rpx;
  background: #ff3b30;
  border-radius: 999rpx;
}

/* search */
.search-bar {
  background: #fff;
  padding: 18rpx 18rpx 18rpx;
  display: flex;
  align-items: center;
  gap: 14rpx;
}
.search {
  flex: 1;
  height: 72rpx;
  border-radius: 999rpx;
  background: #f3f3f3;
  display: flex;
  align-items: center;
  padding: 0 18rpx;
  gap: 10rpx;
}
.search-input {
  flex: 1;
  font-size: 26rpx;
}
.filter {
  width: 120rpx;
  height: 72rpx;
  border-radius: 18rpx;
  background: #fff;
  border: 1rpx solid #eee;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6rpx;
  color: #666;
  font-size: 26rpx;
}

/* banner */
.banner {
  margin: 14rpx 18rpx;
  height: 140rpx;
  border-radius: 18rpx;
  background: #4caf50;
  display: flex;
  overflow: hidden;
}
.banner-left {
  width: 140rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}
.banner-btn {
  background: rgba(255, 255, 255, 0.25);
  color: #fff;
  padding: 10rpx 14rpx;
  border-radius: 12rpx;
  font-size: 24rpx;
}
.banner-mid {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.banner-title {
  color: #fff;
  font-size: 42rpx;
  font-weight: 900;
}
.banner-sub {
  margin-top: 8rpx;
  color: rgba(255, 255, 255, 0.9);
  font-size: 24rpx;
}
.banner-right {
  width: 180rpx;
}

/* list */
.list {
  padding: 0 18rpx 30rpx;
}
.card {
  background: #fff;
  border-radius: 20rpx;
  margin-bottom: 16rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

.shop-row {
  padding: 18rpx 18rpx 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.shop-left {
  display: flex;
  align-items: center;
  gap: 10rpx;
}
.jd {
  font-size: 22rpx;
  padding: 4rpx 10rpx;
  border-radius: 10rpx;
  background: #f1f1f1;
  color: #666;
}
.shop-name {
  font-size: 28rpx;
  color: #333;
  font-weight: 700;
}

/* goods row */
.goods-row {
  display: flex;
  gap: 16rpx;
  padding: 18rpx;
}

.goods-img {
  width: 140rpx;
  height: 140rpx;
  border-radius: 16rpx;
  background: #f2f2f2;
  flex-shrink: 0;
}

.goods-mid {
  flex: 1;
  min-width: 0;
}

.goods-title {
  font-size: 28rpx;
  color: #222;
  line-height: 38rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.tags {
  margin-top: 10rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
}
.tag {
  font-size: 24rpx;
  color: #ff6a00;
}

.spec {
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #999;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
.dot {
  margin: 0 8rpx;
}

.disabled-hint {
  margin-top: 14rpx;
  font-size: 24rpx;
  color: #b0b0b0;
}

.hint {
  margin-top: 14rpx;
  font-size: 24rpx;
  color: #666;
  background: #f5f5f5;
  border-radius: 14rpx;
  padding: 12rpx 14rpx;
}

/* actions */
.actions {
  padding: 0 18rpx 18rpx;
  display: flex;
  justify-content: flex-end;
}
.btn {
  height: 72rpx;
  line-height: 72rpx;
  padding: 0 26rpx;
  border-radius: 16rpx;
  background: #ff3b30;
  color: #fff;
  font-size: 28rpx;
  font-weight: 800;
}
.btn::after {
  border: none;
}
.btn.disabled {
  background: #e5e5e5;
  color: #999;
}

/* footer tip */
.footer-tip {
  padding: 18rpx 0 6rpx;
  text-align: center;
  color: #aaa;
  font-size: 24rpx;
}

/* empty */
.empty {
  padding: 200rpx 0 60rpx;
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
  margin-top: 22rpx;
  font-size: 32rpx;
  color: #333;
  font-weight: 800;
}
.empty-sub {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #999;
}
</style>
