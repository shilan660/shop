<template>
  <view class="page">
    <!-- 未登录：显示占位（不自动跳转） -->
    <view v-if="!isLogin" class="login-mask">
      <view class="login-card">
        <uni-icons type="locked" size="56" color="#CFCFCF"></uni-icons>
        <text class="login-title">登录后才能查看</text>
        <text class="login-sub">请先登录/完善资料后再进入账户设置</text>
        <button class="login-btn" @click="goLogin">去登录</button>
      </view>
    </view>

    <!-- 已登录：账户设置 -->
    <view v-else class="content">
      <!-- 顶部栏（可选，不用可删） -->
      <view class="nav">
        <view class="nav-left" @click="goBack">
          <uni-icons type="arrowleft" size="22" color="#333"></uni-icons>
        </view>
        <text class="nav-title">账户设置</text>
        <view class="nav-right" @click="goHelp">
          <uni-icons type="help" size="18" color="#ff3b30"></uni-icons>
          <text class="nav-right-text">账户小百科</text>
        </view>
      </view>

      <!-- 管理我的账户 -->
      <view class="section">
        <view class="section-title">管理我的账户</view>

        <!-- 当前登录账号卡片 -->
        <view class="account-card active">
          <image :src="userImg || defaultAvatar" class="avatar"></image>

          <view class="account-info">
            <view class="row1">
              <text class="name">{{ userName || "未设置昵称" }}</text>
              <view class="tag red">正式账户</view>
            </view>
            <view class="row2">
              <text class="sub">用户名：{{ userAccount || "-" }}</text>
            </view>
          </view>

          <view class="account-actions">
            <view class="current-badge">当前登录</view>
            <view class="edit-btn" @click="editProfile">
              <uni-icons type="compose" size="18" color="#999"></uni-icons>
            </view>
          </view>
        </view>

        <!-- 其他账号（占位示例：你接接口后用 v-for 渲染） -->
        <view
          class="account-card"
          v-for="acc in otherAccounts"
          :key="acc.id"
        >
          <image :src="acc.avatar" class="avatar"></image>

          <view class="account-info">
            <view class="row1">
              <text class="name">{{ acc.name }}</text>
              <view class="tag blue">临时账户</view>
            </view>
            <view class="row2">
              <text class="mini">优惠券 {{ acc.coupon || 0 }}</text>
              <text class="dot">·</text>
              <text class="mini">晚安币 {{ acc.bean || 0 }}</text>
              <text class="dot">·</text>
              <text class="mini">未完成订单 {{ acc.unfinished || 0 }}</text>
            </view>
          </view>

          <view class="switch-btn" @click="switchAccount(acc)">
            切换账号
          </view>
        </view>
      </view>

      <!-- 账户设置 -->
      <view class="section">
        <view class="section-title">账户设置</view>

        <view class="list">
          <view class="list-item" @click="goAddress">
            <view class="left">
              <uni-icons type="location" size="18" color="#333"></uni-icons>
              <text>我的收货地址</text>
            </view>
            <view class="right">
              <text class="hint">管理我的地址</text>
              <uni-icons type="arrowright" size="16" color="#bbb"></uni-icons>
            </view>
          </view>

          <view class="list-item" @click="goInvoice">
            <view class="left">
              <uni-icons type="paperplane" size="18" color="#333"></uni-icons>
              <text>发票抬头管理</text>
            </view>
            <view class="right">
              <text class="hint">添加增票资质</text>
              <uni-icons type="arrowright" size="16" color="#bbb"></uni-icons>
            </view>
          </view>

          <view class="list-item" @click="goSecurity">
            <view class="left">
              <uni-icons type="locked" size="18" color="#333"></uni-icons>
              <text>账户与安全</text>
            </view>
            <view class="right">
              <text class="hint">密码/实名等管理</text>
              <uni-icons type="arrowright" size="16" color="#bbb"></uni-icons>
            </view>
          </view>

          <view class="list-item" @click="goWechatPay">
            <view class="left">
              <uni-icons type="wallet" size="18" color="#333"></uni-icons>
              <text>微信免密支付</text>
              <view class="i-badge">i</view>
            </view>
            <view class="right">
              <text class="hint">抢购快人一步</text>
              <view class="red-dot"></view>
              <uni-icons type="arrowright" size="16" color="#bbb"></uni-icons>
            </view>
          </view>

          <view class="list-item" @click="goJdPayPwd">
            <view class="left">
              <uni-icons type="money" size="18" color="#333"></uni-icons>
              <text>支付密码</text>
            </view>
            <view class="right">
              <text class="hint">{{ payPwdSet ? "已设置" : "未设置" }}</text>
              <uni-icons type="arrowright" size="16" color="#bbb"></uni-icons>
            </view>
          </view>
        </view>
      </view>

      <!-- 功能设置（你截图里还有更多，先给你一个块位） -->
      <view class="section">
        <view class="section-title">功能设置</view>
        <view class="list">
          <view class="list-item" @click="goPrivacy">
            <view class="left">
              <uni-icons type="eye" size="18" color="#333"></uni-icons>
              <text>隐私设置</text>
            </view>
            <view class="right">
              <uni-icons type="arrowright" size="16" color="#bbb"></uni-icons>
            </view>
          </view>

          <view class="list-item" @click="goDefaultHome">
            <view class="left">
              <uni-icons type="home" size="18" color="#333"></uni-icons>
              <text>默认主页</text>
            </view>
            <view class="right">
              <uni-icons type="arrowright" size="16" color="#bbb"></uni-icons>
            </view>
          </view>
        </view>
      </view>

      <!-- 退出登录 -->
      <view class="footer">
        <button class="logout-btn" @click="onLogout">退出登录</button>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations } from "vuex";

export default {
  data() {
    return {
      defaultAvatar:
        "https://img12.360buyimg.com/img/s100x100_jfs/t1/153025/18/41032/10816/650189b5F9b1a1f9a/1c5c5d1c2cfb5b5d.png",

      // ✅ 占位：其他账号（接接口后替换）
      otherAccounts: [
        {
          id: "temp_1",
          name: "18781y1w8s6oic",
          avatar:
            "https://img12.360buyimg.com/img/s100x100_jfs/t1/139023/10/37444/12314/64f0fe8aFf0f0e0f0/1a2b3c4d5e6f7g8h.png",
          coupon: 0,
          bean: 0,
          unfinished: 0,
        },
      ],

      // ✅ 占位：支付密码是否设置（接接口后替换）
      payPwdSet: true,
    };
  },

  computed: {
    ...mapState("m_user", ["token", "userImg", "userName"]),
    isLogin() {
      return !!this.token;
    },

    // ✅ 预留：用户名/账号字段（你后端如果有 userAccount）
    userAccount() {
      // 你可以改成：return this.$store.state.m_user.userAccount
      return uni.getStorageSync("user_account") || "";
    },
  },

  onShow() {
    // ✅ 已登录：这里预留接口拉取
    if (this.isLogin) {
      // this.fetchAccountSetting()
    }
  },

  methods: {
    ...mapMutations("m_user", ["logout"]),

    goBack() {
      uni.navigateBack({ delta: 1 });
    },

    goLogin() {
      // ✅ 不自动跳登录页：去我的页触发弹层（和你购物车逻辑一致）
      uni.switchTab({ url: "/pages/my/my" });
    },

    editProfile() {
      // ✅ 预留：编辑资料页
      uni.navigateTo({ url: "/subpkg/edit_profile/edit_profile" });
    },

    switchAccount(acc) {
      // ✅ 预留：切换账号接口
      // await this.$http.post('/api/account/switch', { accountId: acc.id })
      uni.showToast({ title: "这里接切换账号接口", icon: "none" });
    },

    goHelp() {
      // ✅ 预留：账户小百科
      uni.showToast({ title: "账户小百科（预留）", icon: "none" });
    },

    goAddress() {
      uni.navigateTo({ url: "/subpkg/all_address/all_address" });
    },
    goInvoice() {
      uni.showToast({ title: "发票抬头管理（预留）", icon: "none" });
    },
    goSecurity() {
      uni.showToast({ title: "账户与安全（预留）", icon: "none" });
    },
    goWechatPay() {
      uni.showToast({ title: "微信免密支付（预留）", icon: "none" });
    },
    goJdPayPwd() {
      uni.showToast({ title: "支付密码（预留）", icon: "none" });
    },
    goPrivacy() {
      uni.showToast({ title: "隐私设置（预留）", icon: "none" });
    },
    goDefaultHome() {
      uni.showToast({ title: "默认主页（预留）", icon: "none" });
    },

    onLogout() {
      this.logout();
      uni.showToast({ title: "已退出", icon: "success" });
      // 退出后留在本页会自动显示未登录占位
    },

    // =========================
    // ✅ 接口预留区（你接接口时打开）
    // =========================
    async fetchAccountSetting() {
      // const { data: res } = await this.$http.get('/api/user/account-setting')
      // this.payPwdSet = !!res.data.payPwdSet
      // this.otherAccounts = res.data.otherAccounts || []
      // uni.setStorageSync('user_account', res.data.userAccount)
    },
  },
};
</script>

<style lang="scss">
.page {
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
  display: flex;
  align-items: center;
}
.nav-right-text {
  margin-left: 8rpx;
  font-size: 24rpx;
  color: #ff3b30;
}

/* 区块 */
.section {
  padding: 16rpx 24rpx 0;
}
.section-title {
  font-size: 26rpx;
  color: #999;
  margin: 12rpx 0;
}

/* 账号卡片 */
.account-card {
  background: #fff;
  border-radius: 18rpx;
  padding: 22rpx;
  display: flex;
  align-items: center;
  margin-bottom: 18rpx;
  position: relative;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.04);
}

.account-card.active {
  border: 1rpx solid rgba(225, 37, 27, 0.25);
}

.avatar {
  width: 84rpx;
  height: 84rpx;
  border-radius: 50%;
  margin-right: 18rpx;
  background: #f2f2f2;
}

.account-info {
  flex: 1;
}
.row1 {
  display: flex;
  align-items: center;
}
.name {
  font-size: 32rpx;
  font-weight: 700;
  color: #333;
}
.tag {
  margin-left: 12rpx;
  padding: 4rpx 10rpx;
  border-radius: 10rpx;
  font-size: 22rpx;
}
.tag.red {
  color: #e1251b;
  background: rgba(225, 37, 27, 0.08);
}
.tag.blue {
  color: #1677ff;
  background: rgba(22, 119, 255, 0.08);
}

.row2 {
  margin-top: 10rpx;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}
.sub {
  font-size: 24rpx;
  color: #666;
}
.mini {
  font-size: 24rpx;
  color: #666;
}
.dot {
  margin: 0 10rpx;
  color: #bbb;
}

.account-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.current-badge {
  position: absolute;
  right: 16rpx;
  top: 14rpx;
  padding: 6rpx 12rpx;
  border-radius: 12rpx;
  font-size: 22rpx;
  color: #fff;
  background: #e1251b;
}
.edit-btn {
  margin-top: 34rpx;
  padding: 10rpx;
}

/* 切换账号按钮 */
.switch-btn {
  padding: 12rpx 18rpx;
  border-radius: 14rpx;
  font-size: 24rpx;
  background: #f2f3f5;
  color: #333;
}

/* 列表 */
.list {
  background: #fff;
  border-radius: 18rpx;
  overflow: hidden;
  box-shadow: 0 6rpx 18rpx rgba(0, 0, 0, 0.04);
}
.list-item {
  height: 96rpx;
  padding: 0 22rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1rpx solid #f2f2f2;
}
.list-item:last-child {
  border-bottom: none;
}
.left {
  display: flex;
  align-items: center;
  gap: 14rpx;
  font-size: 28rpx;
  color: #333;
}
.right {
  display: flex;
  align-items: center;
  gap: 10rpx;
}
.hint {
  font-size: 24rpx;
  color: #999;
}

.i-badge {
  margin-left: 8rpx;
  width: 28rpx;
  height: 28rpx;
  border-radius: 50%;
  border: 1rpx solid #ccc;
  color: #999;
  font-size: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.red-dot {
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: #ff3b30;
}

/* 底部 */
.footer {
  padding: 28rpx 24rpx 40rpx;
}
.logout-btn {
  width: 100%;
  height: 88rpx;
  line-height: 88rpx;
  border-radius: 16rpx;
  background: #fff;
  color: #e1251b;
  font-size: 30rpx;
  border: 1rpx solid rgba(225, 37, 27, 0.25);
}
.logout-btn::after {
  border: none;
}
</style>
