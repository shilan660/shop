<template>
  <view v-if="visible">
    <view class="mask" @click="$emit('close')"></view>

    <view class="bottom-box" @click.stop>
      <view class="title">
        <view class="title-text">
          <text class="titleupper">获取你的昵称、头像</text>
          <text class="titlelower">
            获取用户头像、昵称，主要用于向用户提供具有辨识度的用户中心页面。
          </text>
        </view>
        <text class="close" @click="$emit('close')">×</text>
      </view>

      <!-- content -->
      <view class="bottom-content">
        <view class="user-header">
          <view class="user-header-left">头像</view>

          <view class="user-header-right">
            <button
              class="avatar-btn"
              open-type="chooseAvatar"
              @chooseavatar="onChooseAvatar"
            >
              <!-- ✅ 选完头像就显示小头像 -->
              <image v-if="avatarUrl" class="mini-avatar" :src="avatarUrl" mode="aspectFill" />
              <view v-else class="avatar-placeholder">请选择头像</view>

              <text v-if="avatarUrl" class="avatar-change">更换</text>
            </button>
            <uni-icons type="right" size="20" color="#AFAFAF"></uni-icons>
          </view>
        </view>

        <view class="user-name">
          <input
            name="nickname"
            type="nickname"
            placeholder="请输入昵称"
            @input="onChangeNickname"
          />
        </view>
      </view>

      <view class="bottom-footer">
        <button class="save-btn" @click="saveUserInfo">保存</button>
      </view>
    </view>
  </view>
</template>

<script>
import { mapMutations, mapState } from "vuex";

export default {
  props: {
    visible: { type: Boolean, default: false },
  },
  data() {
    return {
      avatarUrl: "",
      nickName: "",
    };
  },
  computed: {
    ...mapState("m_user", ["redirectInfo"]),
  },
  methods: {
    ...mapMutations("m_user", [
      "updateUserImg",
      "updateUserName",
      "setToken",
      "setRedirectInfo",
    ]),

    onChooseAvatar(e) {
      this.avatarUrl = e.detail.avatarUrl;
      this.updateUserImg(this.avatarUrl);
    },

    onChangeNickname(e) {
      this.nickName = e.detail.value;
      this.updateUserName(this.nickName);
    },

    navigateback(redirectInfo) {
      if (redirectInfo && redirectInfo.type === "switchTab") {
        uni.switchTab({ url: redirectInfo.url });
      } else if (redirectInfo && redirectInfo.type === "navigateTo") {
        uni.navigateTo({ url: redirectInfo.url });
      }
    },

    async saveUserInfo() {
      if (!this.avatarUrl) return uni.showToast({ title: "请选择头像", icon: "none" });
      if (!this.nickName) return uni.showToast({ title: "请输入昵称", icon: "none" });

      const loginRes = await new Promise((resolve, reject) => {
        uni.login({ provider: "weixin", success: resolve, fail: reject });
      });

      const code = loginRes.code;
      if (!code) return uni.showToast({ title: "获取 code 失败", icon: "none" });

      const { data: loginResult } = await this.$http.post("/admin/user/wxlogin", { code });

      this.setToken(loginResult.data.token);

      // 关闭弹层
      this.$emit("login-success");

      // 跳回用户原来点的页面
      if (this.redirectInfo) {
        this.navigateback(this.redirectInfo);
        this.setRedirectInfo(null);
      }
    },
  },
};
</script>

<style lang="scss">
.mask {
  position: fixed;
  left: 0; right: 0; top: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 999;
}

.bottom-box {
  position: fixed;
  left: 0; right: 0; bottom: 0;
  background: #fff;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  padding: 32rpx 28rpx;
  z-index: 1000;
}

.title {
  position: relative;
  padding: 28rpx 28rpx 22rpx;
  border-bottom: 1rpx solid #ededed;
}

.title-text { padding-right: 70rpx; }

.titleupper {
  display: block;
  font-size: 34rpx;
  font-weight: 600;
  color: #111;
  line-height: 48rpx;
}

.titlelower {
  display: block;
  margin-top: 10rpx;
  font-size: 26rpx;
  color: #999;
  line-height: 38rpx;
}

.close {
  position: absolute;
  top: 22rpx;
  right: 22rpx;
  width: 56rpx;
  height: 56rpx;
  line-height: 56rpx;
  text-align: center;
  font-size: 42rpx;
  color: #999;
}

.user-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 26rpx 28rpx;
  border-bottom: 1rpx solid #ededed;
}

.user-header-right {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.avatar-btn {
  display: flex;
  align-items: center;
  gap: 12rpx;
  padding: 0;
  background: transparent;
  border: none;
}
.avatar-btn::after { border: none; }

.mini-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  background: #f2f2f2;
}

.avatar-placeholder {
  font-size: 28rpx;
  color: #999;
}

.avatar-change {
  font-size: 26rpx;
  color: #07c160;
}

.user-name {
  padding: 26rpx 28rpx;
  border-bottom: 1rpx solid #ededed;
}

.bottom-footer {
  padding: 30rpx 28rpx;
}

.save-btn {
  width: 100%;
  height: 80rpx;
  background: #07c160;
  color: #fff;
  font-size: 32rpx;
  border-radius: 8rpx;
}
.save-btn::after { border: none; }
</style>
