<template>
  <view class="page">
    <!-- 顶部信息栏 -->
    <view class="top">
      <view class="top-left">
        <image v-if="user.avatar" :src="user.avatar" class="user-avatar" mode="aspectFill" />
        <view v-else class="user-avatar ph"></view>

        <view class="user-meta">
          <text class="user-name">{{ user.name || "未登录" }}</text>
          <view class="stats">
            <view class="stat">
              <text class="stat-num">{{ stats.written }}</text>
              <text class="stat-text">已写评价</text>
            </view>
            <view class="stat">
              <text class="stat-num">{{ stats.beans }}</text>
              <text class="stat-text">已获晚安币</text>
            </view>
            <view class="stat">
              <text class="stat-num">{{ stats.views }}</text>
              <text class="stat-text">浏览数</text>
            </view>
            <view class="stat">
              <text class="stat-num">{{ stats.likes }}</text>
              <text class="stat-text">获赞数</text>
            </view>
          </view>
        </view>
      </view>

      <view class="top-right" @click="goRules">
        <text class="rules-text">评价规则</text>
      </view>
    </view>

    <!-- tabs：待评价 / 已评价可追评 -->
    <view class="tabs">
      <view class="tab" :class="{ active: tab === 'todo' }" @click="switchTab('todo')">
        待评价
      </view>
      <view class="tab" :class="{ active: tab === 'done' }" @click="switchTab('done')">
        已评价/可追评
      </view>
    </view>

    <!-- 筛选条：全部/购物/秒送外卖 + 引综合 -->
    <view class="filters">
      <view class="chips">
        <view class="chip" :class="{ on: cate === 'all' }" @click="cate='all'; reload()">
          全部 <text v-if="tab === 'todo' && counts.all"> {{ counts.all }}</text>
        </view>
        <view class="chip" :class="{ on: cate === 'shopping' }" @click="cate='shopping'; reload()">
          购物 <text v-if="tab === 'todo' && counts.shopping"> {{ counts.shopping }}</text>
        </view>
      </view>

      <view class="sort" @click="openSort">
        <text>引综合</text>
        <uni-icons type="arrowdown" size="14" color="#999"></uni-icons>
      </view>
    </view>

    <!-- 列表：待评价 -->
    <view v-if="tab === 'todo'">
      <view v-if="list.length > 0" class="list">
        <block v-for="item in list" :key="item.id">
          <view class="row">
            <image class="goods-img" :src="item.cover" mode="aspectFill"></image>

            <view class="mid">
              <view class="title">{{ item.title }}</view>

              <view class="gift" v-if="item.giftText">
                <text class="gift-icon">🎁</text>
                <text class="gift-text">{{ item.giftText }}</text>
              </view>

              <!-- 一键评分 -->
              <view class="rate" @click.stop>
                <text class="rate-label">一键评分</text>
                <view class="stars">
                  <text
                    v-for="s in 5"
                    :key="s"
                    class="star"
                    :class="{ on: s <= (item.quickStar || 0) }"
                    @click="setQuickStar(item, s)"
                  >★</text>
                </view>
              </view>
            </view>

            <view class="right">
              <view class="reward" v-if="item.rewardTag">{{ item.rewardTag }}</view>
              <button class="btn" @click.stop="goComment(item)">去评价</button>
            </view>
          </view>

          <view class="divider"></view>
        </block>
      </view>

      <!-- 空状态 -->
      <view v-else class="empty">
        <view class="empty-icon">
          <uni-icons type="compose" size="64" color="#fff"></uni-icons>
        </view>
        <text class="empty-title">空空如也~</text>
        <text class="empty-sub">暂时没有待评价的订单</text>
      </view>
    </view>

    <!-- 列表：已评价/可追评（先占位） -->
    <view v-else>
      <view v-if="doneList.length > 0" class="list">
        <block v-for="item in doneList" :key="item.id">
          <view class="row">
            <image class="goods-img" :src="item.cover" mode="aspectFill"></image>

            <view class="mid">
              <view class="title">{{ item.title }}</view>
              <view class="done-meta">
                <text class="done-text">已评价</text>
                <text class="done-star">★ {{ item.star }}/5</text>
              </view>
            </view>

            <view class="right">
              <button class="btn ghost" @click.stop="goAppend(item)">追评</button>
            </view>
          </view>
          <view class="divider"></view>
        </block>
      </view>

      <view v-else class="empty">
        <view class="empty-icon gray">
          <uni-icons type="chat" size="64" color="#fff"></uni-icons>
        </view>
        <text class="empty-title">暂无已评价</text>
        <text class="empty-sub">写评价还能领奖励哦</text>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      useMock: true, // ✅ 接口接好后改 false

      tab: "todo", // todo | done
      cate: "all", // all | shopping | delivery

      user: {
        avatar: "https://img.yzcdn.cn/vant/cat.jpeg",
        name: "猫猫",
      },

      stats: {
        written: 8,
        beans: 0,
        views: 0,
        likes: 0,
      },

      counts: {
        all: 13,
        shopping: 10,
        delivery: 3,
      },

      // ✅ 待评价 mock
      list: [
        {
          id: "C1",
          cover:
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/209579/33/23548/129684/63d0f1e1F0de8e2d9/8f0be5cb3afc16f0.jpg",
          title: "效未来手柄收纳包/硬壳保护盒 PS5/XBOX/NS ...",
          giftText: "评价有礼·先到先得",
          rewardTag: "2.0元红包",
          quickStar: 0,
          bizType: "shopping",
          orderId: "O111",
          goodsId: "G111",
        },
        {
          id: "C2",
          cover:
            "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/178806/12/33471/122202/64f96f56Fbc1d9f5c/4b4c0c9d2c2db2a8.jpg",
          title: "维特丝泡沫发蜡弹力素卷发保湿持久定型护卷...",
          giftText: "评价有礼·先到先得",
          rewardTag: "80店铺积分",
          quickStar: 0,
          bizType: "shopping",
          orderId: "O112",
          goodsId: "G112",
        },
      ],

      // ✅ 已评价 mock
      doneList: [
        // {
        //   id:"D1",
        //   cover:"https://img.yzcdn.cn/vant/cat.jpeg",
        //   title:"已评价商品示例",
        //   star:5,
        //   orderId:"O201",
        //   goodsId:"G201"
        // }
      ],
    };
  },

  onLoad() {
    // ✅ 预留：拉数据
    // this.fetchCommentCenter()
    // this.fetchList(true)
  },

  methods: {
    switchTab(t) {
      this.tab = t;
      this.reload();
    },

    reload() {
      // ✅ 预留：按 tab/cate 重新请求
      // this.fetchList(true)
      if (this.useMock) {
        // mock 只做简单过滤演示
        if (this.tab === "todo") {
          const all = [
            ...this.list,
          ];
          if (this.cate === "all") this.list = all;
          else this.list = all.filter((x) => x.bizType === this.cate);
        }
      }
    },

    setQuickStar(item, s) {
      item.quickStar = s;
      // ✅ 预留：一键评分接口（只打分，不提交评价内容）
      // await this.$http.post('/comment/quickRate', { orderId:item.orderId, goodsId:item.goodsId, star:s })
    },

    goComment(item) {
      // ✅ 预留：去评价页面
      // uni.navigateTo({ url:`/subpkg/comment_write/comment_write?orderId=${item.orderId}&goodsId=${item.goodsId}` })
      uni.showToast({ title: "去评价（预留）", icon: "none" });
    },

    goAppend(item) {
      // ✅ 预留：追评页面
      // uni.navigateTo({ url:`/subpkg/comment_append/comment_append?orderId=${item.orderId}&goodsId=${item.goodsId}` })
      uni.showToast({ title: "追评（预留）", icon: "none" });
    },

    goRules() {
      // ✅ 预留：规则页
      // uni.navigateTo({ url:'/subpkg/comment_rules/comment_rules' })
      uni.showToast({ title: "评价规则（预留）", icon: "none" });
    },

    openSort() {
      // ✅ 预留：排序
      uni.showActionSheet({
        itemList: ["引综合", "最新待评", "奖励最高"],
        success: (res) => {
          // res.tapIndex
          uni.showToast({ title: "排序（预留）", icon: "none" });
        },
      });
    },

    // =========================
    // ✅ 接口预留（把注释解开换你的真实接口）
    // =========================
    async fetchCommentCenter() {
      if (this.useMock) return;
      try {
        // const { data: res } = await this.$http.get('/comment/center')
        // this.user = res.data.user
        // this.stats = res.data.stats
        // this.counts = res.data.counts
      } catch (e) {}
    },

    async fetchList(refresh = true) {
      if (this.useMock) return;
      try {
        // const { data: res } = await this.$http.get('/comment/list', {
        //   tab: this.tab, // todo/done
        //   cate: this.cate, // all/shopping/delivery
        // })
        // if (this.tab === 'todo') this.list = res.data.list || []
        // else this.doneList = res.data.list || []
      } catch (e) {
        uni.showToast({ title: "加载失败", icon: "none" });
      }
    },
  },
};
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background: #f7f7f7;
}

/* 顶部 */
.top {
  padding: 24rpx 24rpx 18rpx;
  background: linear-gradient(180deg, #fff6ef 0%, #ffffff 70%);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.top-left {
  display: flex;
  gap: 18rpx;
  flex: 1;
  min-width: 0;
}

.user-avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  background: #f2f2f2;
  flex-shrink: 0;
}
.user-avatar.ph {
  background: #e9e9e9;
}

.user-meta {
  flex: 1;
  min-width: 0;
}

.user-name {
  font-size: 34rpx;
  font-weight: 800;
  color: #222;
  display: block;
  margin-top: 6rpx;
}

.stats {
  margin-top: 14rpx;
  display: flex;
  gap: 24rpx;
}

.stat {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.stat-num {
  font-size: 30rpx;
  font-weight: 900;
  color: #111;
}

.stat-text {
  font-size: 22rpx;
  color: #999;
  margin-top: 4rpx;
}

.top-right {
  flex-shrink: 0;
  padding-top: 10rpx;
}
.rules-text {
  font-size: 26rpx;
  color: #666;
}

/* tabs */
.tabs {
  display: flex;
  gap: 12rpx;
  padding: 0 24rpx;
  margin-top: 10rpx;
}
.tab {
  padding: 16rpx 22rpx;
  border-radius: 999rpx;
  background: #ffffff;
  color: #666;
  font-size: 28rpx;
  border: 1rpx solid #f0f0f0;
}
.tab.active {
  color: #ff3b30;
  font-weight: 800;
  border-color: #ffd0cd;
  background: #fff5f4;
}

/* filters */
.filters {
  margin-top: 16rpx;
  padding: 0 24rpx;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.chips {
  display: flex;
  gap: 12rpx;
  flex-wrap: wrap;
}
.chip {
  padding: 14rpx 18rpx;
  border-radius: 14rpx;
  background: #ffffff;
  border: 1rpx solid #f0f0f0;
  color: #666;
  font-size: 26rpx;
}
.chip.on {
  color: #ff3b30;
  border-color: #ffd0cd;
  background: #fff5f4;
  font-weight: 800;
}
.badge-mini {
  margin-left: 8rpx;
  font-size: 20rpx;
  padding: 2rpx 8rpx;
  border-radius: 8rpx;
  background: #ffe8a3;
  color: #7a4b00;
}

.sort {
  display: flex;
  align-items: center;
  gap: 6rpx;
  font-size: 26rpx;
  color: #666;
}

/* list rows */
.list {
  margin-top: 12rpx;
  background: #fff;
}

.row {
  padding: 22rpx 24rpx;
  display: flex;
  gap: 16rpx;
}

.goods-img {
  width: 130rpx;
  height: 130rpx;
  border-radius: 16rpx;
  background: #f2f2f2;
  flex-shrink: 0;
}

.mid {
  flex: 1;
  min-width: 0;
}

.title {
  font-size: 28rpx;
  color: #222;
  line-height: 38rpx;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.gift {
  margin-top: 10rpx;
  display: inline-flex;
  align-items: center;
  gap: 8rpx;
  background: #fff1e8;
  border: 1rpx solid #ffd8c6;
  color: #ff5a3d;
  padding: 6rpx 12rpx;
  border-radius: 999rpx;
  font-size: 24rpx;
}
.gift-icon {
  font-size: 24rpx;
}
.gift-text {
  font-size: 24rpx;
}

.rate {
  margin-top: 14rpx;
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.rate-label {
  color: #999;
  font-size: 24rpx;
}

.stars {
  display: flex;
  gap: 6rpx;
}
.star {
  font-size: 30rpx;
  color: #ddd;
}
.star.on {
  color: #ffb400;
}

.right {
  width: 170rpx;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  flex-shrink: 0;
}

.reward {
  font-size: 22rpx;
  color: #fff;
  background: #ff3b30;
  padding: 6rpx 12rpx;
  border-radius: 999rpx;
}

.btn {
  width: 150rpx;
  height: 66rpx;
  line-height: 66rpx;
  border-radius: 14rpx;
  background: #ffecec;
  color: #ff3b30;
  font-size: 28rpx;
  font-weight: 800;
}
.btn::after {
  border: none;
}
.btn.ghost {
  background: #fff;
  border: 1rpx solid #ddd;
  color: #333;
  font-weight: 600;
}

.divider {
  height: 1rpx;
  background: #f2f2f2;
  margin-left: 24rpx;
}

/* done list meta */
.done-meta {
  margin-top: 12rpx;
  display: flex;
  align-items: center;
  gap: 14rpx;
}
.done-text {
  font-size: 24rpx;
  color: #999;
}
.done-star {
  font-size: 24rpx;
  color: #ffb400;
  font-weight: 700;
}

/* empty */
.empty {
  padding: 160rpx 0 60rpx;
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
.empty-icon.gray {
  background: linear-gradient(135deg, #9aa3ad, #b8c0c8);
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

/* （可选）你要推荐区的话，之后我也能按你项目的推荐组件补上 */
</style>
