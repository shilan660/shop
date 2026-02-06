<template>
  <view class="login-container">
    <view class="avatar">
      <uni-icons type="contact-filled" size="100" color="#AFAFAF"></uni-icons>
    </view>

    <button class="login-btn" @click="openUserInfoBox">完善资料</button>

    <!-- 遮罩 + 弹层 -->
    <view v-if="showUserInfoBox">
      <view class="mask" @click="closeUserInfoBox"></view>

      <view class="bottom-box" @click.stop>
        <view class="bottom-header">
          <view class="title">
            <view class="title-text">
              <text class="titleupper">获取你的昵称、头像</text>
              <text class="titlelower"
                >获取用户头像、昵称，主要用于向用户提供具有辨识度的用户中心页面。</text
              >
            </view>
            <text class="close" @click="closeUserInfoBox">×</text>
          </view>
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
                desc="选择用户头像"
              >
                <!-- <image v-if="avatarUrl" class="avatar" :src="avatarUrl" /> -->
                <view class="avatar-placeholder">请选择头像</view>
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
        <!-- 底部保存按钮 -->
        <view class="bottom-footer">
          <button class="save-btn" @click="saveUserInfo">保存</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapMutations, mapState, mapGetters } from "vuex";
export default {
  data() {
    return {
      showUserInfoBox: false,
      avatarUrl: "",
      nickName: "",
    };
  },
  methods: {

    test() {
      console.log("1");
    },
    openUserInfoBox() {
      this.showUserInfoBox = true;
    },
    closeUserInfoBox() {
      this.showUserInfoBox = false;
    },
    onChooseAvatar(e) {
      this.avatarUrl = e.detail.avatarUrl;
      this.updateUserImg(this.avatarUrl);
    },
async saveUserInfo() {

    // 1) 取 code
    const loginRes = await new Promise((resolve, reject) => {
      uni.login({
        provider: "weixin",
        success: resolve,
        fail: reject,
      });
    });

    const code = loginRes.code;
    console.log("code =", code);

    if (!code) {
      console.log("没有拿到 code:", loginRes);
      return;
    }

    // 2) 发给后端换 token（示例）
    const { data: loginResult } = await this.$http.post('/api/public/v1/users/wxlogin', { code })

    console.log("后端返回：", loginResult);
  this.setToken('Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOjIzLCJpYXQiOjE1NjQ3MzAwNzksImV4cCI6MTAwMTU2NDczMDA3OH0.YPt-XeLnjV-_1ITaXGY2FhxmCe4NvXuRnRB8OMCfnPo');
    if (this.redirectInfo) {
      this.navigateback(this.redirectInfo);
      this.setRedirectInfo(null);
    }
    // 3) 保存 token（示例）
    // uni.setStorageSync("token", reqRes.data.token)

    return code;

},
    navigateback(redirectInfo) {
      if (redirectInfo && redirectInfo.type === "switchTab") {
        uni.switchTab({
          url: redirectInfo.url,
        });
      } else if (redirectInfo && redirectInfo.type === "navigateTo") {
        uni.navigateTo({
          url: redirectInfo.url,
        });
      }
    },
        
    chooseAvatar() {
      console.log("1");
    },
    onSubmit(e) {
      e.preventDefault();
      const nickname = e.detail.value.nickname;
      console.log(nickname);
    },
    onChangeNickname(e) {
      this.nickName = e.detail.value;
      this.updateUserName(this.nickName);
    },
    ...mapMutations("m_user", ["updateUserImg", "updateUserName", "setToken","setRedirectInfo"]),
  },
  computed: {
    ...mapState("m_user", ["userImg", "userName","redirectInfo"]),
  },
};
</script>

<style lang="scss">
.mask {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 999;
}

.bottom-box {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  background: #fff;
  border-top-left-radius: 24rpx;
  border-top-right-radius: 24rpx;
  padding: 32rpx 28rpx;
  z-index: 1000;
  height: 50%;
}
.title {
  position: relative;
  padding: 28rpx 28rpx 22rpx;
  border-bottom: 1rpx solid #ededed;
}

.title-text {
  padding-right: 70rpx; // 给右侧 X 留空间
}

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
.bottom-content {
  width: 100%;
  background: #fff;
}

/* 第一行：头像 */
.user-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 26rpx 28rpx;
  border-top: 1rpx solid #ededed;
  border-bottom: 1rpx solid #ededed;
}

.user-header-left {
  font-size: 30rpx;
  color: #111;
}

/* 右侧：头像占位 + 箭头 */
.user-header-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16rpx;
}

/* 如果你后面要在 user-header-right 里加 <image> 显示头像，用这个类 */
.user-avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 12rpx;
  background: #f2f2f2;
}

/* 第二行：昵称 */
.user-name {
  padding: 26rpx 28rpx;
  border-bottom: 1rpx solid #ededed;
}

/* 输入框占满剩余空间 */
.user-name input {
  flex: 1;
  min-width: 0; // 关键：允许被压缩，否则会把按钮挤下去
  height: 48rpx;
  line-height: 48rpx;
  font-size: 30rpx;
  color: #111;
}

/* 底部保存按钮 */
.bottom-footer {
  padding: 30rpx 28rpx;
  border-top: 1rpx solid #ededed;
}

.save-btn {
  width: 100%;
  height: 80rpx;
  background: #07c160;
  color: #fff;
  font-size: 32rpx;
  font-weight: 500;
  border-radius: 8rpx;
  border: none;
}

.save-btn::after {
  border: none;
}
</style>
