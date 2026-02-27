<template>
  <view class="page">
    <!-- 列表 -->
    <view v-if="orders.length > 0" class="list">
      <block v-for="order in orders" :key="order.id">
        <view class="order-card" @click="goDetail(order)">
          <!-- 头部：店铺名 + 状态 + 倒计时 -->
          <view class="order-header">
            <view class="shop">
              <text class="shop-tag">WQJ</text>
              <text class="shop-name">{{ order.shopName }}</text>
            </view>

            <view class="status">
              <text class="status-pill">等待付款</text>
              <text v-if="order.leftSeconds > 0" class="status-time">
                {{ formatLeft(order.leftSeconds) }}
              </text>
            </view>
          </view>

          <!-- 商品区域（支持多商品展示：这里默认展示第一件+“共x件”） -->
          <view class="goods-area">
            <image class="goods-img" :src="order.items[0].cover" mode="aspectFill"></image>

            <view class="goods-info">
              <view class="goods-title">
                {{ order.items[0].title }}
              </view>
              <view class="goods-sub">
                <text v-if="order.items[0].sku">{{ order.items[0].sku }}</text>
              </view>

              <view class="price-row">
                <text class="count">共{{ order.totalCount }}件</text>
                <text class="pay">应付 ¥{{ order.payAmount }}</text>
              </view>
            </view>
          </view>

          <!-- 提示文案 -->
          <view v-if="order.tip" class="tip">
            {{ order.tip }}
          </view>

          <!-- 操作按钮 -->
          <view class="actions" @click.stop>
            <button class="btn-pay" @click="pay(order)">去支付</button>
          </view>
        </view>
      </block>

      <!-- 底部提示 -->
      <view class="footer-tip">
        <text v-if="loading">加载中...</text>
        <text v-else-if="finished">没有更多啦~</text>
        <text v-else>上拉加载更多</text>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty">
      <view class="empty-icon">
        <uni-icons type="wallet" size="70" color="#fff"></uni-icons>
      </view>
      <text class="empty-title">暂无待付款订单</text>
      <text class="empty-sub">去逛逛，喜欢的就下单吧</text>
      <button class="empty-btn" @click="goHome">去逛逛</button>
    </view>

    <!-- 推荐位（占位：你后面接“可能您还想要/猜你喜欢”接口） -->
    <view class="recommend">
      <view class="rec-title">
        <text class="heart">❤</text>
        <text>可能您还想要</text>
      </view>

      <view class="rec-grid">
        <view class="rec-item" v-for="g in recommendGoods" :key="g.id" @click="goGoods(g)">
          <image class="rec-img" :src="g.cover" mode="aspectFill"></image>
          <view class="rec-name">{{ g.title }}</view>
          <view class="rec-price">¥{{ g.price }}</view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      useMock: true, // ✅ 接好接口后改 false

      // ✅ 样品订单（待付款）
      orders: [
        {
          id: "O20260227001",
          shopName: "三顿半（SATURNBIR...）",
          leftSeconds: 23 * 3600 + 59 * 60, // 23小时59分
          totalCount: 1,
          payAmount: "189.00",
          tip: "商品热销中，数量有限，请尽快支付哦~",
          items: [
            {
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/215694/15/17046/97184/63d4aa5cF0f2f6d8a/ffea2b57ad8d3d85.jpg",
              title: "三顿半澎湃装精品黑咖啡 拿铁美式冷萃风味速溶咖啡混合装60颗*2g",
              sku: "",
            },
          ],
        },
      ],

      // ✅ 推荐位样品
      recommendGoods: [
        {
          id: 1,
          cover:
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/220214/15/17714/121285/6541b7c6F9adf0e2f/0b65f6b07f10b04d.jpg",
          title: "AUSDOM H87 电竞键盘鼠标套装",
          price: "199.00",
        },
        {
          id: 2,
          cover:
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/178806/12/33471/122202/64f96f56Fbc1d9f5c/4b4c0c9d2c2db2a8.jpg",
          title: "ROMOSS 充电宝 30000mAh",
          price: "129.00",
        },
      ],

      // 分页预留
      page: 1,
      pageSize: 10,
      loading: false,
      finished: true,
      timer: null,
    };
  },

  onLoad() {
    // 倒计时每秒刷新一次
    this.timer = setInterval(() => {
      this.orders = this.orders.map((o) => ({
        ...o,
        leftSeconds: Math.max(0, (o.leftSeconds || 0) - 1),
      }));
    }, 1000);

    // ✅ 预留：进页面加载待付款订单
    // this.fetchWaitPayOrders(true);
    // ✅ 预留：加载推荐
    // this.fetchRecommendGoods();
  },

  onUnload() {
    if (this.timer) clearInterval(this.timer);
  },

  async onPullDownRefresh() {
    // await this.fetchWaitPayOrders(true);
    uni.stopPullDownRefresh();
  },

  onReachBottom() {
    // this.fetchWaitPayOrders(false);
  },

  methods: {
    formatLeft(seconds) {
      const s = Math.max(0, Number(seconds || 0));
      const h = Math.floor(s / 3600);
      const m = Math.floor((s % 3600) / 60);
      // 你截图样式：23小时59分
      return `${h}小时${m}分`;
    },

    pay(order) {
      // ✅ 预留：调用你自己的支付逻辑/跳支付页
      // uni.navigateTo({ url: `/subpkg/pay/pay?order_id=${order.id}` })
      uni.showToast({ title: "去支付（预留）", icon: "none" });
    },

    goDetail(order) {
      // ✅ 预留：订单详情
      // uni.navigateTo({ url: `/subpkg/order_detail/order_detail?order_id=${order.id}` })
    },

    goHome() {
      uni.switchTab({ url: "/pages/home/home" });
    },

    goGoods(g) {
      // ✅ 预留：商品详情
      // uni.navigateTo({ url: `/subpkg/goods_detail/goods_detail?goods_id=${g.id}` })
    },

    // =========================
    // ✅ 接口预留（把注释解开换你的真实接口）
    // =========================

    async fetchWaitPayOrders(refresh = true) {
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
        // const { data: res } = await this.$http.get('/admin/order/list', {
        //   status: 'WAIT_PAY',
        //   page: this.page,
        //   pageSize: this.pageSize,
        // })
        // const list = res.data.list || []
        // const mapped = list.map(o => ({
        //   id: o.id,
        //   shopName: o.shopName,
        //   leftSeconds: o.leftSeconds,
        //   totalCount: o.totalCount,
        //   payAmount: o.payAmount,
        //   tip: o.tip,
        //   items: (o.items || []).map(it => ({
        //     cover: it.cover,
        //     title: it.title,
        //     sku: it.sku,
        //   })),
        // }))

        const mapped = []; // 占位

        if (refresh) this.orders = mapped;
        else this.orders = this.orders.concat(mapped);

        // this.finished = mapped.length < this.pageSize
        this.finished = true; // 占位
      } catch (e) {
        uni.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },

    async fetchRecommendGoods() {
      if (this.useMock) return;
      try {
        // const { data: res } = await this.$http.get('/api/recommend/goods', { scene:'order_wait_pay' })
        // this.recommendGoods = (res.data.list || []).map(x => ({
        //   id: x.id, cover: x.cover, title: x.title, price: x.price
        // }))
      } catch (e) {
        // ignore
      }
    },
  },
};
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background: #f6f6f6;
  padding: 18rpx 20rpx 30rpx;
}

/* 列表 */
.list {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}

/* 订单卡片 */
.order-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 18rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

/* 头部 */
.order-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14rpx;
}

.shop {
  display: flex;
  align-items: center;
  gap: 10rpx;
  min-width: 0;
}

.shop-tag {
  font-size: 24rpx;
  color: #fff;
  background: #ff3b30;
  border-radius: 8rpx;
  padding: 4rpx 10rpx;
  flex-shrink: 0;
}

.shop-name {
  font-size: 28rpx;
  color: #222;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.status {
  display: flex;
  align-items: center;
  gap: 10rpx;
  flex-shrink: 0;
}

.status-pill {
  font-size: 24rpx;
  color: #ff3b30;
  background: #ffecec;
  padding: 6rpx 12rpx;
  border-radius: 999rpx;
  font-weight: 700;
}

.status-time {
  font-size: 24rpx;
  color: #ff3b30;
  font-weight: 700;
}

/* 商品区域 */
.goods-area {
  display: flex;
  gap: 14rpx;
}

.goods-img {
  width: 140rpx;
  height: 140rpx;
  border-radius: 14rpx;
  background: #f2f2f2;
  flex-shrink: 0;
}

.goods-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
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

.goods-sub {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #999;
}

.price-row {
  margin-top: 10rpx;
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 18rpx;
}

.count {
  font-size: 26rpx;
  color: #333;
  font-weight: 700;
}

.pay {
  font-size: 28rpx;
  color: #111;
  font-weight: 800;
}

/* 提示 */
.tip {
  margin-top: 14rpx;
  background: #fff3f3;
  border-radius: 14rpx;
  padding: 14rpx 16rpx;
  color: #e64340;
  font-size: 26rpx;
}

/* 操作区 */
.actions {
  margin-top: 16rpx;
  display: flex;
  justify-content: flex-end;
}

.btn-pay {
  height: 72rpx;
  line-height: 72rpx;
  padding: 0 34rpx;
  background: #ff3b30;
  color: #fff;
  font-size: 28rpx;
  border-radius: 14rpx;
  font-weight: 700;
}
.btn-pay::after {
  border: none;
}

/* 底部提示 */
.footer-tip {
  padding: 22rpx 0 8rpx;
  text-align: center;
  color: #aaa;
  font-size: 24rpx;
}

/* 空状态 */
.empty {
  padding-top: 220rpx;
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
  font-weight: 700;
}

.empty-sub {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #999;
}

.empty-btn {
  margin-top: 28rpx;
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

/* 推荐位 */
.recommend {
  margin-top: 26rpx;
}

.rec-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10rpx;
  color: #222;
  font-size: 30rpx;
  font-weight: 800;
  margin: 12rpx 0 18rpx;
}

.heart {
  color: #ff3b30;
}

.rec-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.rec-item {
  width: calc(50% - 8rpx);
  background: #fff;
  border-radius: 18rpx;
  padding: 14rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

.rec-img {
  width: 100%;
  height: 260rpx;
  border-radius: 14rpx;
  background: #f2f2f2;
}

.rec-name {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #333;
  line-height: 34rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 68rpx;
}

.rec-price {
  margin-top: 8rpx;
  font-size: 28rpx;
  color: #ff3b30;
  font-weight: 800;
}
</style>
