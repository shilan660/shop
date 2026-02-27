<template>
  <view class="page">
    <!-- 列表 -->
    <view v-if="orders.length > 0" class="list">
      <block v-for="order in orders" :key="order.id">
        <view class="order-card" @click="goDetail(order)">
          <!-- 头部：店铺 + 状态 -->
          <view class="order-header">
            <view class="shop">
              <image v-if="order.shopLogo" :src="order.shopLogo" class="shop-logo" mode="aspectFill" />
              <view v-else class="shop-logo ph"></view>

              <view class="shop-meta">
                <view class="shop-top">
                  <text class="shop-name">{{ order.shopName }}</text>
                  <text v-if="order.tags?.length" class="shop-tag" v-for="(t,i) in order.tags" :key="i">{{ t }}</text>
                </view>
                <view v-if="order.subStatus" class="shop-sub">{{ order.subStatus }}</view>
              </view>
            </view>

            <view class="status">
              <text class="status-text">待发货</text>
            </view>
          </view>

          <!-- 商品列表（支持多件） -->
          <view class="goods-list">
            <view class="goods" v-for="item in order.items" :key="item.id">
              <image class="goods-img" :src="item.cover" mode="aspectFill"></image>

              <view class="goods-info">
                <view class="goods-title">
                  {{ item.title }}
                </view>

                <view class="goods-tags" v-if="item.badges?.length">
                  <text class="badge" v-for="(b,bi) in item.badges" :key="bi">{{ b }}</text>
                </view>

                <view class="goods-sku" v-if="item.sku">{{ item.sku }}</view>
              </view>

              <view class="goods-right">
                <text class="goods-price">¥{{ item.price }}</text>
                <text class="goods-qty">x{{ item.qty }}</text>
              </view>
            </view>
          </view>

          <!-- 合计/实付 -->
          <view class="pay-row">
            <text class="pay-note" v-if="order.couponText">{{ order.couponText }}</text>
            <text class="pay-amount">实付：¥{{ order.paidAmount }}</text>
            <text class="pay-extra" v-if="order.freeShip">（免运费）</text>
          </view>

          <!-- 操作按钮 -->
          <view class="actions" @click.stop>
            <button class="btn" v-if="order.actions?.buyerCompensate" @click="buyerCompensate(order)">
              买贵双倍赔
            </button>
            <button class="btn" v-if="order.actions?.refund" @click="applyRefund(order)">
              申请退款
            </button>
            <button class="btn" v-if="order.actions?.reGroup" @click="reGroup(order)">
              再次拼单
            </button>
            <button class="btn primary" v-if="order.actions?.urgeShip" @click="urgeShip(order)">
              催发货
            </button>
          </view>

          <!-- 底部状态条（类似你截图“打包中…”） -->
          <view v-if="order.progressText" class="progress">
            <uni-icons type="truck" size="16" color="#b0b0b0"></uni-icons>
            <text class="progress-text">{{ order.progressText }}</text>
          </view>
        </view>
      </block>

      <!-- 底部提示 -->
      <view class="footer-tip">
        <text v-if="loading">加载中...</text>
        <text v-else-if="finished">没有更多订单啦~</text>
        <text v-else>上拉加载更多</text>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-else class="empty">
      <view class="empty-icon">
        <uni-icons type="truck" size="70" color="#fff"></uni-icons>
      </view>
      <text class="empty-title">暂无待发货订单</text>
      <text class="empty-sub">下单后商家发货中会出现在这里</text>
      <button class="empty-btn" @click="goHome">去逛逛</button>
    </view>

    <!-- 推荐位（占位） -->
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
      useMock: true, // ✅ 接口接好后改 false

      // ✅ 样品：待发货订单（多件商品也支持）
      orders: [
        {
          id: "O20260227088",
          shopName: "太力家居旗舰店",
          shopLogo: "", // 预留
          tags: ["品牌认证", "38节"],
          subStatus: "拼单成功，待发货",
          items: [
            {
              id: "G1",
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/209579/33/23548/129684/63d0f1e1F0de8e2d9/8f0be5cb3afc16f0.jpg",
              title: "太力羊毛衫专用洗衣袋洗衣机洗衣服过滤网袋防变形护洗...",
              sku: "【立体大中小三件套】",
              badges: ["完好送达", "7天无理由退货"],
              price: "23.89",
              qty: 1,
            },
          ],
          couponText: "券",
          paidAmount: "18.64",
          freeShip: true,
          actions: {
            buyerCompensate: true,
            refund: true,
            reGroup: true,
            urgeShip: true,
          },
          progressText: "打包中 商家正在打包中，预计拼单成功后2天内发货",
        },
      ],

      // 推荐占位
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
    };
  },

  onLoad() {
    // ✅ 预留：加载待发货订单
    // this.fetchWaitSendOrders(true);
    // ✅ 预留：加载推荐
    // this.fetchRecommendGoods();
  },

  async onPullDownRefresh() {
    // await this.fetchWaitSendOrders(true);
    uni.stopPullDownRefresh();
  },

  onReachBottom() {
    // this.fetchWaitSendOrders(false);
  },

  methods: {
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

    // ===== 按钮行为（预留接口） =====
    buyerCompensate(order) {
      uni.showToast({ title: "买贵双倍赔（预留）", icon: "none" });
      // 预留：跳活动/规则页
    },

    applyRefund(order) {
      uni.showToast({ title: "申请退款（预留）", icon: "none" });
      // 预留：uni.navigateTo({ url: `/subpkg/refund/refund?order_id=${order.id}` })
    },

    reGroup(order) {
      uni.showToast({ title: "再次拼单（预留）", icon: "none" });
      // 预留：再次购买/拼单接口
    },

    urgeShip(order) {
      // ✅ 预留：催发货接口
      // await this.$http.post('/admin/order/urgeShip', { orderId: order.id })
      uni.showToast({ title: "已提醒商家发货", icon: "success" });
    },

    // =========================
    // ✅ 接口预留（把注释解开换你的真实接口）
    // =========================
    async fetchWaitSendOrders(refresh = true) {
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
        //   status: 'WAIT_SEND',
        //   page: this.page,
        //   pageSize: this.pageSize,
        // })
        // const list = res.data.list || []
        // const mapped = list.map(o => ({
        //   id: o.id,
        //   shopName: o.shopName,
        //   shopLogo: o.shopLogo,
        //   tags: o.tags || [],
        //   subStatus: o.subStatus,
        //   items: (o.items || []).map(it => ({
        //     id: it.id,
        //     cover: it.cover,
        //     title: it.title,
        //     sku: it.sku,
        //     badges: it.badges || [],
        //     price: it.price,
        //     qty: it.qty,
        //   })),
        //   couponText: o.couponText,
        //   paidAmount: o.paidAmount,
        //   freeShip: !!o.freeShip,
        //   actions: o.actions || {},
        //   progressText: o.progressText,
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
        // const { data: res } = await this.$http.get('/api/recommend/goods', { scene:'order_wait_send' })
        // this.recommendGoods = (res.data.list || []).map(x => ({
        //   id: x.id, cover: x.cover, title: x.title, price: x.price
        // }))
      } catch (e) {}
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

.list {
  display: flex;
  flex-direction: column;
  gap: 18rpx;
}

.order-card {
  background: #fff;
  border-radius: 20rpx;
  padding: 18rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

/* 头部 */
.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 14rpx;
}

.shop {
  display: flex;
  gap: 12rpx;
  min-width: 0;
  flex: 1;
}

.shop-logo {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: #f2f2f2;
  flex-shrink: 0;
}
.shop-logo.ph {
  width: 56rpx;
  height: 56rpx;
  border-radius: 50%;
  background: #f2f2f2;
}

.shop-meta {
  min-width: 0;
  flex: 1;
}

.shop-top {
  display: flex;
  align-items: center;
  gap: 10rpx;
  flex-wrap: wrap;
}

.shop-name {
  font-size: 28rpx;
  font-weight: 800;
  color: #222;
  max-width: 360rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.shop-tag {
  font-size: 22rpx;
  color: #ff3b30;
  border: 1rpx solid #ff3b30;
  padding: 2rpx 8rpx;
  border-radius: 8rpx;
  background: #fff;
}

.shop-sub {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #ff3b30;
  font-weight: 700;
}

.status {
  flex-shrink: 0;
}
.status-text {
  font-size: 28rpx;
  color: #ff3b30;
  font-weight: 800;
}

/* 商品列表 */
.goods-list {
  border-top: 1rpx solid #f2f2f2;
  margin-top: 10rpx;
  padding-top: 14rpx;
  display: flex;
  flex-direction: column;
  gap: 14rpx;
}

.goods {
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

.goods-tags {
  margin-top: 8rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 10rpx;
}

.badge {
  font-size: 22rpx;
  color: #18a058;
  border: 1rpx solid #18a058;
  padding: 2rpx 10rpx;
  border-radius: 999rpx;
  background: #f3fff8;
}

.goods-sku {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #999;
}

.goods-right {
  width: 150rpx;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10rpx;
  flex-shrink: 0;
}

.goods-price {
  font-size: 28rpx;
  color: #111;
  font-weight: 800;
}

.goods-qty {
  font-size: 26rpx;
  color: #999;
}

/* 实付行 */
.pay-row {
  margin-top: 10rpx;
  padding-top: 12rpx;
  border-top: 1rpx solid #f2f2f2;
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: 10rpx;
}

.pay-note {
  font-size: 22rpx;
  color: #999;
}

.pay-amount {
  font-size: 28rpx;
  color: #111;
  font-weight: 900;
}

.pay-extra {
  font-size: 24rpx;
  color: #999;
}

/* 操作按钮 */
.actions {
  margin-top: 14rpx;
  display: flex;
  justify-content: flex-end;
  gap: 12rpx;
  flex-wrap: wrap;
}

.btn {
  height: 64rpx;
  line-height: 64rpx;
  padding: 0 22rpx;
  border-radius: 12rpx;
  background: #fff;
  border: 1rpx solid #ddd;
  color: #333;
  font-size: 26rpx;
}
.btn::after {
  border: none;
}
.btn.primary {
  border-color: #ff3b30;
  color: #ff3b30;
}

/* 状态条 */
.progress {
  margin-top: 14rpx;
  background: #f5f5f5;
  border-radius: 14rpx;
  padding: 12rpx 14rpx;
  display: flex;
  align-items: center;
  gap: 10rpx;
}

.progress-text {
  font-size: 24rpx;
  color: #999;
  line-height: 34rpx;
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
