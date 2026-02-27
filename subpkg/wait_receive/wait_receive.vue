<template>
  <view class="page">
    <!-- 列表 -->
    <view v-if="orders.length > 0" class="list">
      <block v-for="order in orders" :key="order.id">
        <view class="order-card" @click="goDetail(order)">
          <!-- 店铺头部 -->
          <view class="order-header">
            <view class="shop">
              <image v-if="order.shopLogo" :src="order.shopLogo" class="shop-logo" mode="aspectFill" />
              <view v-else class="shop-logo ph"></view>

              <view class="shop-meta">
                <view class="shop-top">
                  <text class="shop-name">{{ order.shopName }}</text>
                  <text
                    v-if="order.tags?.length"
                    class="shop-tag"
                    v-for="(t, i) in order.tags"
                    :key="i"
                  >
                    {{ t }}
                  </text>
                  <uni-icons type="arrowright" size="16" color="#C0C0C0"></uni-icons>
                </view>

                <view v-if="order.subStatus" class="shop-sub">
                  {{ order.subStatus }}
                </view>
              </view>
            </view>

            <view class="status">
              <text class="status-text">待收货</text>
            </view>
          </view>

          <!-- 商品列表（按你图：通常一单一件；也支持多件） -->
          <view class="goods-list">
            <view class="goods" v-for="item in order.items" :key="item.id">
              <image class="goods-img" :src="item.cover" mode="aspectFill"></image>

              <view class="goods-info">
                <view class="goods-title">
                  {{ item.title }}
                </view>

                <view class="goods-sku" v-if="item.sku">{{ item.sku }}</view>

                <view class="goods-tags" v-if="item.badges?.length">
                  <text class="badge" v-for="(b, bi) in item.badges" :key="bi">{{ b }}</text>
                </view>
              </view>

              <view class="goods-right">
                <text class="goods-price">¥{{ item.price }}</text>
                <text class="goods-qty">x{{ item.qty }}</text>
              </view>
            </view>
          </view>

          <!-- 实付行 -->
          <view class="pay-row">
            <view class="avatars" v-if="order.avatars?.length">
              <image
                v-for="(a, ai) in order.avatars"
                :key="ai"
                class="avatar"
                :src="a"
                mode="aspectFill"
              ></image>
            </view>
            <view class="pay-right">
              <text v-if="order.couponText" class="coupon-pill">{{ order.couponText }}</text>
              <text class="pay-amount">实付：¥{{ order.paidAmount }}</text>
              <text class="pay-extra" v-if="order.freeShip">（免运费）</text>
            </view>
          </view>

          <!-- 操作按钮 -->
          <view class="actions" @click.stop>
            <button class="btn" @click="more(order)">更多</button>
            <button class="btn" @click="applyRefund(order)">申请退款</button>
            <button class="btn" @click="viewLogistics(order)">查看物流</button>
            <button class="btn primary" @click="confirmReceive(order)">确认收货</button>
          </view>

          <!-- 底部物流条 -->
          <view v-if="order.logisticsText" class="progress">
            <uni-icons type="truck" size="16" color="#B0B0B0"></uni-icons>
            <text class="progress-text">{{ order.logisticsText }}</text>
          </view>
        </view>
      </block>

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
      <text class="empty-title">暂无待收货订单</text>
      <text class="empty-sub">商家发货后，待你确认收货会出现在这里</text>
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

      // ✅ 样品数据：待收货
      orders: [
        {
          id: "O20260227111",
          shopName: "元正红茶旗舰店",
          shopLogo: "",
          tags: ["品牌认证", "回头客好店"],
          subStatus: "",
          items: [
            {
              id: "G1",
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/220024/2/19456/126395/65019a0cF4c2c6a1f/9f5f1d5a6a6b3a1e.jpg",
              title: "元正茶票小种红茶特级茶叶正宗武夷山小种红茶自饮口粮茶罐装50g",
              sku: "50g",
              badges: ["完好送达", "7天无理由退货"],
              price: "38.00",
              qty: 1,
            },
          ],
          avatars: [
            "https://img.yzcdn.cn/vant/cat.jpeg",
            "https://img.yzcdn.cn/vant/cat.jpeg",
            "https://img.yzcdn.cn/vant/cat.jpeg",
          ],
          couponText: "券",
          paidAmount: "33.00",
          freeShip: true,
          logisticsText: "派件中｜申通快递：（武汉市） 湖北武汉江夏区经济学...",
        },

        {
          id: "O20260227112",
          shopName: "壳敏数码",
          shopLogo: "",
          tags: ["38节"],
          subStatus: "",
          items: [
            {
              id: "G2",
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/183951/5/37844/110537/656ad3b0F2c3d4b5a/ae7d6dd9a8c4a4a3.jpg",
              title: "夏日菲伦芙莉连手机壳适用于苹果OPPO华为vivo小米15荣耀IQOO...",
              sku: "透明壳N06332, 红米型号下单联系...",
              badges: ["7天无理由退货"],
              price: "9.91",
              qty: 1,
            },
          ],
          avatars: ["https://img.yzcdn.cn/vant/cat.jpeg"],
          couponText: "券",
          paidAmount: "7.52",
          freeShip: true,
          logisticsText: "待取件｜申通快递：快件已到达妈妈驿站|双鹤乡 南崖...",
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
    // ✅ 预留：加载待收货订单
    // this.fetchWaitReceiveOrders(true)
    // ✅ 预留：加载推荐
    // this.fetchRecommendGoods()
  },

  async onPullDownRefresh() {
    // await this.fetchWaitReceiveOrders(true)
    uni.stopPullDownRefresh();
  },

  onReachBottom() {
    // this.fetchWaitReceiveOrders(false)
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

    more(order) {
      // ✅ 预留：更多菜单
      uni.showActionSheet({
        itemList: ["联系商家（预留）", "删除订单（预留）"],
        success: (res) => {
          if (res.tapIndex === 0) {
            uni.showToast({ title: "联系商家（预留）", icon: "none" });
          } else if (res.tapIndex === 1) {
            uni.showToast({ title: "删除订单（预留）", icon: "none" });
          }
        },
      });
    },

    applyRefund(order) {
      // ✅ 预留：跳申请退款页/接口
      // uni.navigateTo({ url: `/subpkg/refund/refund?order_id=${order.id}` })
      uni.showToast({ title: "申请退款（预留）", icon: "none" });
    },

    viewLogistics(order) {
      // ✅ 预留：查看物流
      // uni.navigateTo({ url: `/subpkg/logistics/logistics?order_id=${order.id}` })
      uni.showToast({ title: "查看物流（预留）", icon: "none" });
    },

    confirmReceive(order) {
      // ✅ 预留：确认收货接口
      // await this.$http.post('/admin/order/confirmReceive', { orderId: order.id })
      uni.showModal({
        title: "确认收货",
        content: "确认已收到商品？",
        success: async (res) => {
          if (!res.confirm) return;

          // 这里先用 mock：直接从列表移除
          if (this.useMock) {
            this.orders = this.orders.filter((o) => o.id !== order.id);
            uni.showToast({ title: "收货成功", icon: "success" });
            return;
          }

          try {
            // await this.$http.post('/admin/order/confirmReceive', { orderId: order.id })
            uni.showToast({ title: "收货成功", icon: "success" });
            // this.fetchWaitReceiveOrders(true)
          } catch (e) {
            uni.showToast({ title: "操作失败", icon: "none" });
          }
        },
      });
    },

    // =========================
    // ✅ 接口预留（把注释解开换你的真实接口）
    // =========================
    async fetchWaitReceiveOrders(refresh = true) {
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
        //   status: 'WAIT_RECEIVE',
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
        //   avatars: o.avatars || [],
        //   couponText: o.couponText,
        //   paidAmount: o.paidAmount,
        //   freeShip: !!o.freeShip,
        //   logisticsText: o.logisticsText,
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
        // const { data: res } = await this.$http.get('/api/recommend/goods', { scene:'order_wait_receive' })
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
  border-radius: 10rpx;
  background: #f2f2f2;
  flex-shrink: 0;
}
.shop-logo.ph {
  width: 56rpx;
  height: 56rpx;
  border-radius: 10rpx;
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
  color: #666;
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

.goods-sku {
  margin-top: 6rpx;
  font-size: 24rpx;
  color: #999;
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
  justify-content: space-between;
  align-items: center;
  gap: 12rpx;
}

.avatars {
  display: flex;
  align-items: center;
}
.avatar {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
  border: 2rpx solid #fff;
  margin-left: -10rpx;
  background: #f2f2f2;
}
.avatar:first-child {
  margin-left: 0;
}

.pay-right {
  display: flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 10rpx;
  flex: 1;
}

.coupon-pill {
  font-size: 22rpx;
  color: #fff;
  background: #ff3b30;
  padding: 2rpx 10rpx;
  border-radius: 8rpx;
  flex-shrink: 0;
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

/* 按钮 */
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
  background: #ff3b30;
  border-color: #ff3b30;
  color: #fff;
}

/* 物流条 */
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
