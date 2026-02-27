<template>
  <view class="page">
    <!-- 顶部：搜索（可选，你不想要也可以删） -->
    <view class="search-wrap">
      <view class="search">
        <uni-icons type="search" size="18" color="#999"></uni-icons>
        <input
          class="search-input"
          v-model="keyword"
          placeholder="搜索订单"
          confirm-type="search"
          @confirm="onSearch"
        />
      </view>
    </view>

    <!-- 顶部导航：只负责跳转，不做本页筛选 -->
    <view class="nav-tabs">
      <view class="nav-item active">全部</view>
      <view class="nav-item" @click="goStatus('wait_pay')">待付款</view>
      <view class="nav-item" @click="goStatus('wait_send')">待发货</view>
      <view class="nav-item" @click="goStatus('wait_receive')">待收货</view>
      <view class="nav-item" @click="goStatus('finish')">已完成</view>
      <view class="nav-item" @click="goStatus('comment')">待评价</view>
      <view class="nav-item" @click="goStatus('after')">退款/售后</view>
    </view>

    <!-- 列表 -->
    <view v-if="orders.length" class="list">
      <block v-for="order in orders" :key="order.id">
        <view class="card">
          <!-- 店铺行 -->
          <view class="card-header">
            <view class="shop">
              <text class="WQJ">WQJ</text>
              <text class="shop-name">{{ order.shopName }}</text>
            </view>

            <view class="right">
              <text class="status">{{ order.statusText }}</text>
              <!-- 右上角垃圾桶（可选） -->
              <uni-icons
                v-if="order.canDelete"
                type="trash"
                size="18"
                color="#BDBDBD"
                @click="deleteOrder(order)"
              ></uni-icons>
            </view>
          </view>

          <!-- 商品行（这里只做 1 个展示，想展示多件你可改成 v-for） -->
          <view class="goods-row" @click="goOrderDetail(order)">
            <image class="goods-img" :src="order.goods.cover" mode="aspectFill"></image>

            <view class="goods-mid">
              <view class="goods-title">
                {{ order.goods.title }}
              </view>

              <view class="goods-spec" v-if="order.goods.spec">
                {{ order.goods.spec }}
              </view>
            </view>
          </view>

          <!-- 金额 -->
          <view class="money-row">
            <text>共{{ order.totalCount }}件</text>
            <text class="dot">·</text>
            <text>{{ order.payLabel }}</text>
            <text class="money">￥{{ order.payAmount }}</text>
          </view>

          <!-- 提示条（可选） -->
          <view class="hint" v-if="order.hint">
            {{ order.hint }}
          </view>

          <!-- 操作按钮 -->
          <view class="actions">
            <button
              v-for="(btn, idx) in order.actions"
              :key="idx"
              class="btn"
              :class="{ primary: btn.primary }"
              @click="onAction(btn, order)"
            >
              {{ btn.text }}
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
        <uni-icons type="cart-filled" size="64" color="#fff"></uni-icons>
      </view>
      <text class="empty-title">没有订单哦</text>
      <text class="empty-sub">快去逛逛吧~</text>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      useMock: true, // ✅ 接口接好后改 false
      keyword: "",

      orders: [],

      // 分页预留
      page: 1,
      pageSize: 10,
      loading: false,
      finished: false,
    };
  },

  onLoad() {
    this.fetchAllOrders(true);
  },

  onPullDownRefresh() {
    this.fetchAllOrders(true).finally(() => uni.stopPullDownRefresh());
  },

  onReachBottom() {
    this.fetchAllOrders(false);
  },

  methods: {
    // 顶部tab跳转：你说的“自动跳转页面”
    goStatus(type) {
      // 你项目里对应的子包页面路径（按你之前的命名）
      const map = {
        wait_pay: "/subpkg/wait_settle/wait_settle",
        wait_send: "/subpkg/wait_send/wait_send",
        wait_receive: "/subpkg/wait_receive/wait_receive",
        finish: "/subpkg/finish/finish",
        comment: "/subpkg/comment/comment", // 你如果叫 evaluate，就改这里
        after: "/subpkg/after/after",
      };

      const url = map[type];
      if (!url) return;
      uni.navigateTo({ url });
    },

    onSearch() {
      this.fetchAllOrders(true);
    },

    goOrderDetail(order) {
      // ✅ 预留：订单详情页
      // uni.navigateTo({ url: `/subpkg/order_detail/order_detail?order_id=${order.id}` })
      uni.showToast({ title: "订单详情（预留）", icon: "none" });
    },

    deleteOrder(order) {
      uni.showModal({
        title: "提示",
        content: "确定删除这条订单记录吗？",
        success: (res) => {
          if (!res.confirm) return;

          // ✅ 预留：调用删除接口
          // await this.$http.post('/admin/order/delete', { id: order.id })

          this.orders = this.orders.filter((x) => x.id !== order.id);
          uni.showToast({ title: "已删除", icon: "none" });
        },
      });
    },

    onAction(btn, order) {
      // ✅ 这里把按钮行为都集中管理，后续接接口很方便
      switch (btn.key) {
        case "pay":
          uni.showToast({ title: "去支付（预留）", icon: "none" });
          break;
        case "buyAgain":
          uni.showToast({ title: "再次购买（预留）", icon: "none" });
          break;
        case "similar":
          uni.showToast({ title: "看相似（预留）", icon: "none" });
          break;
        case "invoice":
          uni.showToast({ title: "查看发票（预留）", icon: "none" });
          break;
        case "afterSale":
          uni.navigateTo({ url: "/subpkg/after_sale/after_sale" });
          break;
        default:
          uni.showToast({ title: "操作（预留）", icon: "none" });
      }
    },

    async fetchAllOrders(refresh = true) {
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
        if (this.useMock) {
          // ✅ mock：模拟“全部订单”数据（按你截图的卡片结构）
          const mock = [
            {
              id: "O1",
              shopName: "三顿半（SATURNBIRD）自营旗舰店",
              statusText: "已取消",
              canDelete: true,
              goods: {
                cover:
                  "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/220024/2/19456/126395/65019a0cF4c2c6a1f/9f5f1d5a6a6b3a1e.jpg",
                title: "三顿半澎湃装精品黑咖啡 拿铁美式冷萃风味速溶咖啡混合装60颗*2g",
                spec: "",
              },
              totalCount: 1,
              payLabel: "应付",
              payAmount: "189.00",
              hint: "",
              actions: [
                { key: "similar", text: "看相似", primary: false },
                { key: "buyAgain", text: "再次购买", primary: true },
              ],
            },
            {
              id: "O2",
              shopName: "安耳悠自营旗舰店",
              statusText: "请上门自提",
              canDelete: false,
              goods: {
                cover:
                  "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/183951/5/37844/110537/656ad3b0F2c3d4b5a/ae7d6dd9a8c4a4a3.jpg",
                title: "安耳悠 德国耳塞防噪音睡觉睡眠专用工作学习降噪隔音耳塞 blue5副装",
                spec: "",
              },
              totalCount: 1,
              payLabel: "实付",
              payAmount: "29.06",
              hint: "当笔订单返现成功到账，点击领取",
              actions: [
                { key: "invoice", text: "查看发票", primary: false },
                { key: "buyAgain", text: "再次购买", primary: true },
              ],
            },
          ];

          // 简单分页占位
          const pageData = refresh ? mock : [];
          this.orders = refresh ? pageData : this.orders.concat(pageData);
          this.finished = true;
          return;
        }

        // =========================
        // ✅ 接口预留：全部订单列表
        // =========================
        // const { data: res } = await this.$http.get('/admin/order/list', {
        //   keyword: this.keyword,
        //   page: this.page,
        //   pageSize: this.pageSize,
        // })
        // const list = res.data.list || []
        // const mapped = list.map(o => ({
        //   id: o.id,
        //   shopName: o.shopName,
        //   statusText: o.statusText,
        //   canDelete: !!o.canDelete,
        //   goods: {
        //     cover: o.goodsCover,
        //     title: o.goodsTitle,
        //     spec: o.goodsSpec
        //   },
        //   totalCount: o.totalCount,
        //   payLabel: o.payLabel,
        //   payAmount: o.payAmount,
        //   hint: o.hint,
        //   actions: o.actions // [{key,text,primary}]
        // }))
        // if (refresh) this.orders = mapped
        // else this.orders = this.orders.concat(mapped)
        // this.finished = mapped.length < this.pageSize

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

/* search */
.search-wrap {
  background: #fff;
  padding: 18rpx 18rpx 10rpx;
}
.search {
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

/* nav tabs */
.nav-tabs {
  background: #fff;
  display: flex;
  padding: 10rpx 18rpx 18rpx;
  gap: 20rpx;
  overflow-x: auto;
  white-space: nowrap;
}
.nav-item {
  font-size: 30rpx;
  color: #666;
  padding: 12rpx 18rpx;
  border-radius: 999rpx;
  background: #f5f5f5;
  flex-shrink: 0;
}
.nav-item.active {
  color: #ff3b30;
  background: #fff0ef;
  font-weight: 800;
}

/* list */
.list {
  padding: 14rpx 18rpx 30rpx;
}
.card {
  background: #fff;
  border-radius: 20rpx;
  padding: 18rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

/* header */
.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.shop {
  display: flex;
  align-items: center;
  gap: 10rpx;
  min-width: 0;
}
.WQJ {
  font-size: 22rpx;
  padding: 4rpx 10rpx;
  border-radius: 10rpx;
  background: #f1f1f1;
  color: #666;
}
.shop-name {
  font-size: 28rpx;
  color: #333;
  font-weight: 800;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.right {
  display: flex;
  align-items: center;
  gap: 12rpx;
}
.status {
  font-size: 26rpx;
  color: #999;
}

/* goods */
.goods-row {
  display: flex;
  gap: 16rpx;
  padding-top: 16rpx;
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
.goods-spec {
  margin-top: 10rpx;
  font-size: 24rpx;
  color: #999;
}

/* money */
.money-row {
  display: flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: 10rpx;
  padding-top: 12rpx;
  font-size: 26rpx;
  color: #666;
}
.dot {
  color: #ddd;
}
.money {
  color: #111;
  font-size: 34rpx;
  font-weight: 900;
}

/* hint */
.hint {
  margin-top: 14rpx;
  background: #fff2f0;
  color: #ff3b30;
  font-size: 24rpx;
  padding: 12rpx 14rpx;
  border-radius: 14rpx;
}

/* actions */
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 12rpx;
  padding-top: 16rpx;
}
.btn {
  height: 68rpx;
  line-height: 68rpx;
  padding: 0 26rpx;
  border-radius: 14rpx;
  background: #fff;
  border: 1rpx solid #ddd;
  color: #333;
  font-size: 28rpx;
}
.btn::after {
  border: none;
}
.btn.primary {
  background: #ff3b30;
  border-color: #ff3b30;
  color: #fff;
  font-weight: 800;
}

/* footer */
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
  font-weight: 900;
}
.empty-sub {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #999;
}
</style>
