<template>
  <view class="addr-page">
    <!-- 未登录：不跳转，只提示 -->
    <view v-if="!isLogin" class="login-mask">
      <view class="login-card">
        <uni-icons type="locked" size="56" color="#CFCFCF"></uni-icons>
        <text class="login-title">登录后才能查看</text>
        <text class="login-sub">请先登录后再管理收货地址</text>
        <button class="login-btn" @click="goLogin">去登录</button>
      </view>
    </view>

    <!-- 已登录 -->
    <view v-else class="content">
      <!-- 顶部标题（如果你用自带导航栏可删） -->
      <view class="nav">
        <view class="nav-left" @click="goBack">
          <uni-icons type="arrowleft" size="22" color="#333"></uni-icons>
        </view>
        <text class="nav-title">收货地址</text>
        <view class="nav-right"></view>
      </view>

      <!-- 顶部分栏（占位：你可改成真正分类/筛选） -->
      <view class="tabs">
        <view
          class="tab"
          v-for="t in tabs"
          :key="t.key"
          :class="{ active: activeTab === t.key }"
          @click="activeTab = t.key"
        >
          <text>{{ t.text }}</text>
          <text v-if="t.badge" class="badge">{{ t.badge }}</text>
        </view>
      </view>

      <!-- 地址列表 -->
      <view class="list">
        <view class="addr-card" v-for="item in filteredList" :key="item.id">
          <view class="addr-top">
            <view class="name-line">
              <text class="name">{{ item.name }}</text>
              <text class="phone">{{ item.phone }}</text>

              <view v-if="item.isDefault" class="tag tag-red">默认</view>
              <view v-if="item.tag" class="tag tag-gold">{{ item.tag }}</view>
            </view>

            <view class="addr-text">
              {{ item.province }} {{ item.city }} {{ item.area }} {{ item.detail }}
            </view>
          </view>

          <view class="addr-bottom">
            <view class="left" @click="toggleDefault(item)">
              <view class="checkbox" :class="{ checked: item.isDefault }">
                <uni-icons
                  v-if="item.isDefault"
                  type="checkmarkempty"
                  size="16"
                  color="#fff"
                ></uni-icons>
              </view>
              <text class="default-text">
                {{ item.isDefault ? "已默认" : "设为默认" }}
              </text>
            </view>

            <view class="right">
              <text class="action" @click="onDelete(item)">删除</text>
              <text class="sep">|</text>
              <text class="action" @click="onCopy(item)">复制</text>
              <text class="sep">|</text>
              <text class="action" @click="onEdit(item)">修改</text>
            </view>
          </view>
        </view>

        <!-- 空状态 -->
        <view v-if="filteredList.length === 0" class="empty">
          <uni-icons type="location" size="56" color="#E5E5E5"></uni-icons>
          <text class="empty-text">暂无收货地址</text>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view class="bottom-bar">
        <button class="btn ghost" @click="onWechatImport">微信导入</button>
        <button class="btn primary" @click="onAdd">新增收货地址</button>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from "vuex";

export default {
  data() {
    return {
      // ✅ 是否使用占位数据（接好接口后改 false）
      useMock: true,

      // ✅ 顶部分类（占位，你也可以删掉整个 tabs）
      tabs: [
        { key: "recommend", text: "推荐" },
        { key: "shopping", text: "购物" },
        { key: "service", text: "服务" },
        { key: "payment", text: "缴费" },
      ],
      activeTab: "recommend",

      // ✅ 占位地址（示例数据我自己写的，不用你图里的）
      addressList: [
        {
          id: "a1",
          name: "王小雨",
          phone: "138****2607",
          province: "湖北省",
          city: "武汉市",
          area: "洪山区",
          detail: "珞喻路 88 号 光谷广场旁 1 栋 1203",
          isDefault: true,
          tag: "公司",
          scene: "shopping", // 用来做顶部筛选（可选）
        },
        {
          id: "a2",
          name: "陈北辰",
          phone: "156****1149",
          province: "广东省",
          city: "深圳市",
          area: "南山区",
          detail: "科技园科苑路 16 号 A 座 6 楼 前台",
          isDefault: false,
          tag: "家",
          scene: "recommend",
        },
        {
          id: "a3",
          name: "赵然",
          phone: "177****9093",
          province: "四川省",
          city: "成都市",
          area: "武侯区",
          detail: "人民南路四段 3 号 附 2 号 2 单元 501",
          isDefault: false,
          tag: "",
          scene: "service",
        },
      ],
    };
  },

  computed: {
    ...mapState("m_user", ["token"]),
    isLogin() {
      return !!this.token;
    },

    // ✅ 顶部筛选（不需要就直接 return this.addressList）
    filteredList() {
      const key = this.activeTab;
      // 推荐：全部展示
      if (key === "recommend") return this.addressList;
      return this.addressList.filter((x) => x.scene === key);
    },
  },

  onShow() {
    // ✅ 已登录时：拉接口 / 读本地
    if (this.isLogin) {
      if (!this.useMock) {
        this.fetchAddressList();
      } else {
        // 也可以改成从本地缓存读取
        // const cache = uni.getStorageSync("address_list") || []
        // this.addressList = cache
      }
    }
  },

  methods: {
    ...mapMutations("m_user", ["setRedirectInfo"]),

    goBack() {
      uni.navigateBack({ delta: 1 });
    },

    // ✅ 不自动跳登录页：去我的tab触发你已有的登录弹层
    goLogin() {
      this.setRedirectInfo({
        type: "navigateTo",
        url: "/subpkg/all_address/all_address", // ✅ 改成你本页真实路径
      });
      uni.switchTab({ url: "/pages/my/my" });
    },

    // 设为默认：本地先切换（接接口后替换）
    async toggleDefault(item) {
      // 本地切换
      this.addressList = this.addressList.map((x) => ({
        ...x,
        isDefault: x.id === item.id,
      }));

      // ✅ 预留：调用设置默认接口
      if (!this.useMock) {
        await this.apiSetDefault(item.id);
      }

      uni.showToast({ title: "已设为默认", icon: "success" });
    },

    onDelete(item) {
      uni.showModal({
        title: "提示",
        content: "确定删除该地址吗？",
        success: async (res) => {
          if (!res.confirm) return;

          // 本地删除
          this.addressList = this.addressList.filter((x) => x.id !== item.id);

          // ✅ 预留：删除接口
          if (!this.useMock) {
            await this.apiDeleteAddress(item.id);
          }

          uni.showToast({ title: "已删除", icon: "success" });
        },
      });
    },

    onCopy(item) {
      const text = `${item.name} ${item.phone} ${item.province}${item.city}${item.area}${item.detail}`;
      uni.setClipboardData({
        data: text,
        success() {
          uni.showToast({ title: "已复制", icon: "success" });
        },
      });

      // ✅ 预留：埋点/接口
      // this.apiTrackCopy(item.id)
    },

    onEdit(item) {
      // ✅ 预留：跳转编辑页，带 id
      uni.navigateTo({
        url: `/subpkg/edit_address/edit_address?id=${item.id}`,
      });
    },

    onAdd() {
      // ✅ 预留：新增页
      uni.navigateTo({ url: "/subpkg/edit_address/edit_address" });
    },

    onWechatImport() {
      // ✅ 预留：微信导入地址（可对接微信 chooseAddress）
      // uni.chooseAddress({ success: (res) => { ... } })
      uni.showToast({ title: "微信导入（预留）", icon: "none" });
    },

    // =========================
    // ✅ 接口预留区（你接好接口后把 useMock 改 false）
    // =========================
    async fetchAddressList() {
      // const { data: res } = await this.$http.get('/api/address/list')
      // this.addressList = res.data.list || []
    },
    async apiSetDefault(addressId) {
      // await this.$http.post('/api/address/setDefault', { id: addressId })
    },
    async apiDeleteAddress(addressId) {
      // await this.$http.post('/api/address/delete', { id: addressId })
    },
  },
};
</script>

<style lang="scss">
.addr-page {
  min-height: 100vh;
  background: #f3f4f6;
}

/* 未登录占位 */
.login-mask {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 30rpx;
}
.login-card {
  width: 100%;
  background: #fff;
  border-radius: 16rpx;
  padding: 60rpx 40rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.06);
}
.login-title {
  margin-top: 18rpx;
  font-size: 34rpx;
  font-weight: 600;
  color: #333;
}
.login-sub {
  margin-top: 14rpx;
  font-size: 26rpx;
  color: #999;
  text-align: center;
}
.login-btn {
  margin-top: 36rpx;
  width: 100%;
  height: 84rpx;
  line-height: 84rpx;
  background: #e1251b;
  color: #fff;
  border-radius: 12rpx;
  font-size: 30rpx;
}
.login-btn::after {
  border: none;
}

/* 顶部导航 */
.nav {
  height: 92rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24rpx;
  background: #f3f4f6;
}
.nav-left {
  width: 80rpx;
  display: flex;
  align-items: center;
}
.nav-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #333;
}
.nav-right {
  width: 80rpx;
}

/* tabs */
.tabs {
  display: flex;
  align-items: center;
  gap: 34rpx;
  padding: 10rpx 24rpx 18rpx;
  background: #fff;
}
.tab {
  position: relative;
  font-size: 30rpx;
  color: #333;
  padding: 14rpx 0;
}
.tab.active {
  color: #e1251b;
  font-weight: 700;
}
.tab.active::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 2rpx;
  width: 64rpx;
  height: 6rpx;
  border-radius: 999rpx;
  background: #e1251b;
}
.badge {
  margin-left: 8rpx;
  font-size: 22rpx;
  padding: 2rpx 10rpx;
  border-radius: 10rpx;
  background: #ffe9a9;
  color: #333;
}

/* list */
.list {
  padding: 18rpx 24rpx 140rpx;
}

.addr-card {
  background: #fff;
  border-radius: 18rpx;
  padding: 22rpx 22rpx 10rpx;
  margin-bottom: 18rpx;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.04);
}

.addr-top {
  padding-bottom: 14rpx;
}
.name-line {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12rpx;
}
.name {
  font-size: 34rpx;
  font-weight: 700;
  color: #222;
}
.phone {
  font-size: 32rpx;
  font-weight: 700;
  color: #222;
}

.tag {
  font-size: 22rpx;
  padding: 4rpx 10rpx;
  border-radius: 10rpx;
}
.tag-red {
  color: #e1251b;
  background: rgba(225, 37, 27, 0.1);
}
.tag-gold {
  color: #a06a00;
  background: rgba(255, 233, 169, 0.9);
}

.addr-text {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #666;
  line-height: 38rpx;
}

.addr-bottom {
  border-top: 1rpx solid #f0f0f0;
  padding: 16rpx 0 8rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.left {
  display: flex;
  align-items: center;
  gap: 12rpx;
}
.checkbox {
  width: 34rpx;
  height: 34rpx;
  border-radius: 8rpx;
  border: 1rpx solid #d8d8d8;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
}
.checkbox.checked {
  border-color: #e1251b;
  background: #e1251b;
}
.default-text {
  font-size: 26rpx;
  color: #666;
}

.right {
  display: flex;
  align-items: center;
  gap: 14rpx;
}
.action {
  font-size: 26rpx;
  color: #666;
}
.sep {
  color: #ddd;
  font-size: 26rpx;
}

/* empty */
.empty {
  margin-top: 100rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.empty-text {
  margin-top: 18rpx;
  font-size: 26rpx;
  color: #999;
}

/* bottom bar */
.bottom-bar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 18rpx 24rpx 30rpx;
  background: #fff;
  display: flex;
  gap: 18rpx;
  box-shadow: 0 -6rpx 18rpx rgba(0, 0, 0, 0.05);
}

.btn {
  flex: 1;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 16rpx;
  font-size: 30rpx;
}
.btn::after {
  border: none;
}
.btn.ghost {
  background: #fff;
  border: 1rpx solid #d8d8d8;
  color: #333;
}
.btn.primary {
  background: linear-gradient(90deg, #ff4d4f, #e1251b);
  color: #fff;
}
</style>
