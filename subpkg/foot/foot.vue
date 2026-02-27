<template>
  <view class="page">
    <!-- 顶部栏 -->
    <view class="top-bar">
      <text class="tip">为您展示最多200个足迹商品哦</text>

      <view class="top-actions" v-if="flatCount > 0">
        <text class="action" @click="onClearAll">清空</text>
        <text class="action edit" @click="toggleEdit">{{ editMode ? "完成" : "编辑" }}</text>
      </view>
    </view>

    <!-- 空状态 -->
    <view v-if="groups.length === 0" class="empty">
      <view class="empty-icon">
        <uni-icons type="eye" size="72" color="#fff"></uni-icons>
      </view>
      <text class="empty-title">空空如也~</text>
      <text class="empty-sub">你浏览过的商品会出现在这里</text>
      <button class="empty-btn" @click="goHome">去逛逛</button>
    </view>

    <!-- 分组列表 -->
    <view v-else class="group-list" :class="{ 'has-bottom-bar': editMode }">
      <block v-for="g in groups" :key="g.key">
        <view class="group">
          <view class="group-title">{{ g.title }}</view>

          <view class="grid">
            <view
              v-for="item in g.items"
              :key="item.id"
              class="card"
              @click="onTapItem(item)"
            >
              <!-- 编辑勾选 -->
              <view v-if="editMode" class="check" @click.stop="toggleSelect(item.id)">
                <view class="check-circle" :class="{ checked: selectedSet.has(item.id) }">
                  <text v-if="selectedSet.has(item.id)" class="check-mark">✓</text>
                </view>
              </view>

              <image class="img" :src="item.cover" mode="aspectFill"></image>

              <view class="title">{{ item.title }}</view>

              <view class="price-row">
                <text class="price">¥{{ item.price }}</text>
                <text v-if="item.extraPrice" class="extra">{{ item.extraPrice }}</text>
              </view>
            </view>
          </view>
        </view>
      </block>

      <!-- 底部提示 -->
      <view class="footer-tip">
        <text v-if="loading">加载中...</text>
        <text v-else-if="finished">已经到底啦</text>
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
export default {
  data() {
    return {
      editMode: false,
      selectedSet: new Set(),

      // ✅ 样品数据：按日期分组（你接接口后替换）
      // 结构：[{ key, title, items:[{id,cover,title,price,extraPrice}] }]
      groups: [
        {
          key: "today",
          title: "今天",
          items: [
            {
              id: 1,
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/222063/14/13624/134296/63f593b2F4cf2e47b/34c9ac43a6fdb9b0.jpg",
              title: "丸子家【米哈游/崩坏：星穹铁道】…",
              price: "1257.11",
              extraPrice: "到手价",
            },
          ],
        },
        {
          key: "yesterday",
          title: "昨天",
          items: [
            {
              id: 2,
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/212089/2/27063/115779/64b6b431F19a6a2b4/7d50a7a0c0df3af7.jpg",
              title: "安耳悠 德国耳塞防噪音睡觉睡眠专…",
              price: "39.00",
            },
            {
              id: 3,
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/165990/4/35088/106333/64b6b43aF9c3e6132/3fd2ec91b0b69082.jpg",
              title: "安耳悠 德国进口隔音耳塞防噪音睡…",
              price: "62.00",
            },
          ],
        },
        {
          key: "2025-02-25",
          title: "2月25日",
          items: [
            {
              id: 4,
              cover:
                "https://img10.360buyimg.com/mobilecms/s360x360_jfs/t1/220214/15/17714/121285/6541b7c6F9adf0e2f/0b65f6b07f10b04d.jpg",
              title: "AUSDOM H87 电竞键盘鼠标套装…",
              price: "199.00",
            },
          ],
        },
      ],

      // 分页预留
      page: 1,
      pageSize: 20,
      loading: false,
      finished: true, // 样品先默认到底

      // 最多展示数量提示（接口也可以用它来截断）
      maxCount: 200,
    };
  },

  computed: {
    flatCount() {
      return this.groups.reduce((sum, g) => sum + (g.items?.length || 0), 0);
    },
    selectedCount() {
      return this.selectedSet.size;
    },
    allIds() {
      const ids = [];
      this.groups.forEach((g) => g.items.forEach((it) => ids.push(it.id)));
      return ids;
    },
    isAllSelected() {
      return this.allIds.length > 0 && this.selectedSet.size === this.allIds.length;
    },
  },

  onLoad() {
    // ✅ 预留：进入页面拉接口
    // this.fetchFootprints(true);
  },

  async onPullDownRefresh() {
    // await this.fetchFootprints(true);
    uni.stopPullDownRefresh();
  },

  onReachBottom() {
    // this.fetchFootprints(false);
  },

  methods: {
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
      else this.selectedSet = new Set(this.allIds);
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

    async deleteSelected() {
      if (this.selectedCount === 0) return;

      const ok = await new Promise((resolve) => {
        uni.showModal({
          title: "提示",
          content: `确定删除选中的 ${this.selectedCount} 个足迹吗？`,
          success: (res) => resolve(res.confirm),
          fail: () => resolve(false),
        });
      });
      if (!ok) return;

      const ids = Array.from(this.selectedSet);

      // ✅ 预留：批量删除足迹接口
      // await this.apiBatchDelete(ids);

      // 本地删除
      this.groups = this.groups
        .map((g) => ({
          ...g,
          items: g.items.filter((it) => !this.selectedSet.has(it.id)),
        }))
        .filter((g) => g.items.length > 0);

      this.selectedSet = new Set();
      if (this.groups.length === 0) this.editMode = false;

      uni.showToast({ title: "删除成功", icon: "success" });
    },

    async onClearAll() {
      const ok = await new Promise((resolve) => {
        uni.showModal({
          title: "提示",
          content: "确定清空全部足迹吗？",
          success: (res) => resolve(res.confirm),
          fail: () => resolve(false),
        });
      });
      if (!ok) return;

      // ✅ 预留：清空足迹接口
      // await this.apiClearAll();

      this.groups = [];
      this.selectedSet = new Set();
      this.editMode = false;

      uni.showToast({ title: "已清空", icon: "success" });
    },

    goHome() {
      uni.switchTab({ url: "/pages/home/home" });
    },

    /**
     * ✅ 预留：拉足迹接口
     * 期望接口返回：[{dateKey:'today', dateTitle:'今天', list:[...]}]
     */
    async fetchFootprints(refresh = true) {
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
        // const { data: res } = await this.$http.get('/admin/user/footprint/list', {
        //   page: this.page,
        //   pageSize: this.pageSize,
        //   maxCount: this.maxCount,
        // })

        // const serverGroups = res.data.groups || []
        // const mapped = serverGroups.map(g => ({
        //   key: g.dateKey,
        //   title: g.dateTitle,
        //   items: (g.list || []).map(x => ({
        //     id: x.id,
        //     cover: x.cover,
        //     title: x.title,
        //     price: x.price,
        //     extraPrice: x.extraPrice,
        //   }))
        // }))

        const mapped = []; // 占位

        if (refresh) this.groups = mapped;
        else this.groups = this.mergeGroups(this.groups, mapped);

        // this.finished = mapped.length === 0
        this.finished = true; // 占位
      } catch (e) {
        uni.showToast({ title: "加载失败", icon: "none" });
      } finally {
        this.loading = false;
      }
    },

    /**
     * ✅ 预留：分页合并分组（后端分页可能会把同一天拆开）
     */
    mergeGroups(oldGroups, newGroups) {
      const map = new Map();
      oldGroups.forEach((g) => map.set(g.key, { ...g, items: [...g.items] }));
      newGroups.forEach((g) => {
        if (!map.has(g.key)) map.set(g.key, { ...g, items: [...g.items] });
        else {
          const cur = map.get(g.key);
          cur.items = cur.items.concat(g.items || []);
          map.set(g.key, cur);
        }
      });
      return Array.from(map.values());
    },

    // ✅ 预留接口
    async apiBatchDelete(ids) {
      // await this.$http.post('/admin/user/footprint/batchDelete', { ids })
    },
    async apiClearAll() {
      // await this.$http.post('/admin/user/footprint/clear')
    },
  },
};
</script>

<style lang="scss">
.page {
  min-height: 100vh;
  background: #f6f6f6;
}

/* 顶部提示栏 */
.top-bar {
  background: #fff;
  padding: 18rpx 20rpx;
  border-bottom: 1rpx solid #eee;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.tip {
  font-size: 24rpx;
  color: #999;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 22rpx;
}

.action {
  font-size: 28rpx;
  color: #666;
}
.action.edit {
  color: #e64340;
  font-weight: 600;
}

/* 空状态 */
.empty {
  padding-top: 200rpx;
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

/* 分组区域 */
.group-list {
  padding: 18rpx 20rpx 20rpx;
}
.group-list.has-bottom-bar {
  padding-bottom: 130rpx;
}

.group {
  background: #fff;
  border-radius: 18rpx;
  padding: 18rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.04);
}

.group-title {
  font-size: 34rpx;
  font-weight: 800;
  color: #222;
  margin-bottom: 14rpx;
}

/* 网格 */
.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.card {
  width: calc(50% - 8rpx);
  position: relative;
}

.check {
  position: absolute;
  left: 10rpx;
  top: 10rpx;
  z-index: 2;
}

/* 勾选圈 */
.check-circle {
  width: 40rpx;
  height: 40rpx;
  border-radius: 50%;
  border: 2rpx solid #d9d9d9;
  background: rgba(255, 255, 255, 0.85);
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

.img {
  width: 100%;
  height: 240rpx;
  border-radius: 14rpx;
  background: #f2f2f2;
}

.title {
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

.price-row {
  margin-top: 8rpx;
  display: flex;
  align-items: baseline;
  gap: 10rpx;
}

.price {
  font-size: 28rpx;
  color: #e64340;
  font-weight: 800;
}

.extra {
  font-size: 22rpx;
  color: #e64340;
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
