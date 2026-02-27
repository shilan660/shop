<template>
  <view class="elder-container">
    <!-- ✅ 未登录：占位 -->
    <view v-if="!isLogin" class="login-mask">
      <view class="login-card">
        <uni-icons type="locked" size="56" color="#CFCFCF"></uni-icons>
        <text class="login-title">登录后才能查看</text>
        <text class="login-sub">请先登录/完善资料后查看老人详情</text>

        <button class="login-btn" @click="goLogin">去登录</button>
      </view>
    </view>

    <!-- ✅ 已登录：页面内容 -->
    <view v-else>
      <!-- 老人基本信息 -->
      <view class="elder-info">
        <image :src="elder.avatar" class="avatar"></image>
        <view class="info-content">
          <view class="name">{{ elder.name }}</view>
          <view class="id">ID: {{ elder.elderId }}</view>
          <view class="age">{{ elder.age }}岁 · {{ elder.genderText }}</view>
        </view>
      </view>

      <!-- 功能模块 -->
      <view class="modules">
        <!-- 用户画像 -->
        <view class="module">
          <view class="module-header">
            <view class="module-title">
              <uni-icons type="person" size="16" color="#6B47E2"></uni-icons>
              <text>用户画像</text>
            </view>
          </view>
          <view class="module-body">
            <view class="profile-item">
              <text class="label">兴趣爱好</text>
              <text class="value">{{ elder.profile.hobbies }}</text>
            </view>
            <view class="profile-item">
              <text class="label">生活习惯</text>
              <text class="value">{{ elder.profile.habits }}</text>
            </view>
            <view class="profile-item">
              <text class="label">健康状况</text>
              <text class="value">{{ elder.profile.health }}</text>
            </view>
            <view class="profile-item">
              <text class="label">性格特点</text>
              <text class="value">{{ elder.profile.personality }}</text>
            </view>
          </view>
        </view>

        <!-- 心理状态 -->
        <view class="module">
          <view class="module-header">
            <view class="module-title">
              <uni-icons type="heart" size="16" color="#FF6B6B"></uni-icons>
              <text>心理状态</text>
            </view>
          </view>
          <view class="module-body">
            <view class="mood-container">
              <view class="mood-item">
                <view class="mood-label">情绪状态</view>
                <view class="mood-value">
                  <view class="mood-bar">
                    <view
                      class="mood-fill"
                      :style="{ width: moodUI.moodPercent + '%', backgroundColor: moodUI.moodColor }"
                    ></view>
                  </view>
                  <text class="mood-text">{{ elder.psychology.moodText }}</text>
                </view>
              </view>

              <view class="mood-item">
                <view class="mood-label">孤独感</view>
                <view class="mood-value">
                  <view class="mood-bar">
                    <view
                      class="mood-fill"
                      :style="{ width: moodUI.lonelyPercent + '%', backgroundColor: moodUI.lonelyColor }"
                    ></view>
                  </view>
                  <text class="mood-text">{{ elder.psychology.lonelyText }}</text>
                </view>
              </view>

              <view class="mood-item">
                <view class="mood-label">焦虑程度</view>
                <view class="mood-value">
                  <view class="mood-bar">
                    <view
                      class="mood-fill"
                      :style="{ width: moodUI.anxietyPercent + '%', backgroundColor: moodUI.anxietyColor }"
                    ></view>
                  </view>
                  <text class="mood-text">{{ elder.psychology.anxietyText }}</text>
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 老人签到状态 -->
        <view class="module">
          <view class="module-header">
            <view class="module-title">
              <uni-icons type="checkmark-circle" size="16" color="#4CAF50"></uni-icons>
              <text>老人签到</text>
            </view>
            <view class="module-more" @click="showCheckinHistory">
              <text>查看历史</text>
              <uni-icons type="arrowright" size="14" color="#999999"></uni-icons>
            </view>
          </view>

          <view class="module-body">
            <view class="checkin-container">
              <view class="checkin-status" :class="{ checked: elderCheckedIn }">
                <uni-icons
                  :type="elderCheckedIn ? 'checkmark-circle' : 'circle'"
                  size="40"
                  :color="elderCheckedIn ? '#4CAF50' : '#E5E5E5'"
                ></uni-icons>

                <view class="checkin-info">
                  <text class="checkin-text">{{ elderCheckedIn ? "今日已签到" : "今日未签到" }}</text>
                  <text class="checkin-time" v-if="elderCheckedIn">{{ elderCheckinTime }}</text>
                  <text class="checkin-hint" v-else>老人今日尚未完成签到</text>
                </view>
              </view>

              <view class="reminder-section" v-if="!elderCheckedIn">
                <button class="reminder-btn" :loading="remindLoading" @click="remindElder">
                  提醒老人签到
                </button>
                <text class="reminder-hint">点击按钮发送提醒通知给老人</text>
              </view>

              <view class="checkin-streak" v-if="elderCheckedIn">
                <text class="streak-label">连续签到</text>
                <text class="streak-value">{{ elderCheckinStreak }}天</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 签到历史弹窗 -->
        <view class="popup" v-if="showHistoryPopup">
          <view class="popup-overlay" @click="closeCheckinHistory"></view>
          <view class="popup-content">
            <view class="popup-header">
              <text class="popup-title">签到历史</text>
              <uni-icons type="close" size="20" color="#999999" @click="closeCheckinHistory"></uni-icons>
            </view>

            <view class="popup-body">
              <view class="history-item" v-for="(item, index) in checkinHistory" :key="index">
                <view class="history-date">{{ item.date }}</view>
                <view class="history-time">{{ item.time || "-" }}</view>
                <view class="history-status" :class="{ checked: item.status === 'checked' }">
                  {{ item.statusText }}
                </view>
              </view>

              <view class="empty-history" v-if="checkinHistory.length === 0">
                <uni-icons type="calendar" size="40" color="#E5E5E5"></uni-icons>
                <text>暂无签到记录</text>
              </view>
            </view>
          </view>
        </view>

        <!-- 位置查看 -->
        <view class="module">
          <view class="module-header">
            <view class="module-title">
              <uni-icons type="map" size="16" color="#4ECDC4"></uni-icons>
              <text>位置查看</text>
            </view>
            <view class="toggle-container">
              <switch :checked="showLocation" @change="toggleLocation" color="#6B47E2"></switch>
            </view>
          </view>

          <view class="module-body" v-if="showLocation">
            <view class="location-container">
              <image :src="location.mapImage" class="location-map"></image>
              <view class="location-info">
                <view class="location-item">
                  <uni-icons type="location" size="14" color="#FF6B6B"></uni-icons>
                  <text>当前位置: {{ location.placeText }}</text>
                </view>
                <view class="location-item">
                  <uni-icons type="time" size="14" color="#6B47E2"></uni-icons>
                  <text>更新时间: {{ location.updatedAt }}</text>
                </view>
              </view>
            </view>
          </view>

          <view class="module-body empty" v-else>
            <view class="empty-location">
              <uni-icons type="map" size="40" color="#E5E5E5"></uni-icons>
              <text>开启位置查看</text>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import { mapState } from "vuex";

export default {
  data() {
    return {
      // ✅ 是否使用占位数据（你接好接口后改 false）
      useMock: true,

      showLocation: false,

      elder: {
        elderId: "2024001",
        name: "猫猫",
        age: 82,
        gender: "F",
        genderText: "女性",
        avatar:
          "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elderly%20woman%20portrait%20kind%20smile%20natural%20light&image_size=square",
        profile: {
          hobbies: "听戏、下棋、园艺",
          habits: "早睡早起、规律作息",
          health: "良好，需定期体检",
          personality: "开朗、友善、爱聊天",
        },
        psychology: {
          moodScore: 80,
          lonelyScore: 30,
          anxietyScore: 30,
          moodText: "愉快",
          lonelyText: "低",
          anxietyText: "低",
        },
      },

      elderCheckedIn: false,
      elderCheckinTime: "",
      elderCheckinStreak: 5,
      remindLoading: false,

      showHistoryPopup: false,
      checkinHistory: [
        { date: "2026-02-08", time: "", status: "unchecked", statusText: "未签到" },
        { date: "2026-02-07", time: "09:15", status: "checked", statusText: "已签到" },
        { date: "2026-02-06", time: "08:45", status: "checked", statusText: "已签到" },
      ],

      location: {
        mapImage:
          "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=simple%20map%20interface%20with%20location%20marker%20minimalist%20design&image_size=landscape_4_3",
        placeText: "养老院活动中心",
        updatedAt: "2024-02-08 14:30",
        lat: 0,
        lng: 0,
      },
    };
  },

  computed: {
    ...mapState("m_user", ["token"]),
    isLogin() {
      return !!this.token;
    },
    moodUI() {
      const clamp = (n) => Math.max(0, Math.min(100, Number(n || 0)));
      const mood = clamp(this.elder.psychology.moodScore);
      const lonely = clamp(this.elder.psychology.lonelyScore);
      const anxiety = clamp(this.elder.psychology.anxietyScore);

      const colorBy = (type, score) => {
        if (type === "mood") {
          if (score >= 70) return "#4ECDC4";
          if (score >= 40) return "#FFD166";
          return "#FF6B6B";
        } else {
          if (score <= 30) return "#4ECDC4";
          if (score <= 60) return "#FFD166";
          return "#FF6B6B";
        }
      };

      return {
        moodPercent: mood,
        lonelyPercent: lonely,
        anxietyPercent: anxiety,
        moodColor: colorBy("mood", mood),
        lonelyColor: colorBy("other", lonely),
        anxietyColor: colorBy("other", anxiety),
      };
    },
  },

  onShow() {
    // ✅ 已登录且要走接口的话，这里初始化即可（避免未登录时请求）
    if (this.isLogin && !this.useMock) {
      this.initPage();
    }
  },

  methods: {
    // ✅ 去登录：不自动跳登录页，切到 my 让它弹登录层
    goLogin() {
      uni.switchTab({ url: "/pages/my/my" });
    },

    async initPage() {
      await Promise.all([this.fetchElderDetail(), this.fetchCheckinStatus()]);
    },

    async toggleLocation(e) {
      this.showLocation = e.detail.value;
      if (this.showLocation && !this.useMock) {
        await this.fetchLocation();
      }
    },

    async remindElder() {
      if (this.remindLoading) return;
      this.remindLoading = true;
      try {
        if (!this.useMock) await this.apiRemindElder();
        uni.showToast({ title: "提醒通知已发送", icon: "success" });
      } catch (e) {
        uni.showToast({ title: "发送失败", icon: "none" });
      } finally {
        this.remindLoading = false;
      }
    },

    async showCheckinHistory() {
      this.showHistoryPopup = true;
      if (!this.useMock) {
        await this.fetchCheckinHistory();
      }
    },
    closeCheckinHistory() {
      this.showHistoryPopup = false;
    },

    // =========================
    // ✅ 接口预留（你接接口时把注释解开）
    // =========================
    async fetchElderDetail() {
      // const { data: res } = await this.$http.get('/api/elder/detail', { elderId: this.elder.elderId })
      // this.elder = res.data
    },
    async fetchCheckinStatus() {
      // const { data: res } = await this.$http.get('/api/checkin/today', { elderId: this.elder.elderId })
      // this.elderCheckedIn = !!res.data.checkedIn
      // this.elderCheckinTime = res.data.time || ''
      // this.elderCheckinStreak = res.data.streak || 0
    },
    async fetchCheckinHistory() {
      // const { data: res } = await this.$http.get('/api/checkin/history', { elderId: this.elder.elderId })
      // this.checkinHistory = res.data.list || []
    },
    async fetchLocation() {
      // const { data: res } = await this.$http.get('/api/location/latest', { elderId: this.elder.elderId })
      // this.location = res.data
    },
    async apiRemindElder() {
      // await this.$http.post('/api/checkin/remind', { elderId: this.elder.elderId })
    },
  },
};
</script>

<style lang="scss">
.elder-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

/* ✅ 未登录占位 */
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
}
.login-btn {
  margin-top: 36rpx;
  width: 100%;
  height: 84rpx;
  line-height: 84rpx;
  background: #6b47e2;
  color: #fff;
  border-radius: 12rpx;
  font-size: 30rpx;
}
.login-btn::after {
  border: none;
}

/* ===== 以下是你原样式（保持） ===== */
.elder-info {
  display: flex;
  align-items: center;
  padding: 20px;
  background-color: #ffffff;
  margin-bottom: 10px;

  .avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    margin-right: 20px;
    border: 2px solid #e5e5e5;
  }

  .info-content {
    flex: 1;

    .name {
      font-size: 18px;
      font-weight: 500;
      color: #333333;
      margin-bottom: 5px;
    }

    .id {
      font-size: 12px;
      color: #999999;
      margin-bottom: 5px;
    }

    .age {
      font-size: 14px;
      color: #666666;
    }
  }
}

.modules {
  padding: 0 10px 20px;

  .module {
    background-color: #ffffff;
    border-radius: 8px;
    margin-bottom: 15px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .module-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      border-bottom: 1px solid #f5f5f5;

      .module-title {
        display: flex;
        align-items: center;

        uni-icons {
          margin-right: 8px;
        }

        text {
          font-size: 15px;
          font-weight: 500;
          color: #333333;
        }
      }

      .toggle-container {
        display: flex;
        align-items: center;
      }

      .module-more {
        display: flex;
        align-items: center;
        cursor: pointer;

        text {
          font-size: 13px;
          color: #999999;
          margin-right: 4px;
        }

        &:active {
          opacity: 0.7;
        }
      }
    }

    .module-body {
      padding: 15px;

      &.empty {
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 150px;
      }
    }
  }
}

.profile-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }

  .label {
    font-size: 14px;
    color: #666666;
  }

  .value {
    font-size: 14px;
    color: #333333;
    text-align: right;
    flex: 1;
    margin-left: 20px;
  }
}

.mood-container {
  .mood-item {
    margin-bottom: 15px;

    &:last-child {
      margin-bottom: 0;
    }

    .mood-label {
      font-size: 14px;
      color: #666666;
      margin-bottom: 8px;
    }

    .mood-value {
      display: flex;
      align-items: center;
      justify-content: space-between;

      .mood-bar {
        flex: 1;
        height: 8px;
        background-color: #f5f5f5;
        border-radius: 4px;
        overflow: hidden;
        margin-right: 15px;

        .mood-fill {
          height: 100%;
          border-radius: 4px;
        }
      }

      .mood-text {
        font-size: 14px;
        color: #333333;
        width: 60px;
        text-align: right;
      }
    }
  }
}

.location-container {
  .location-map {
    width: 100%;
    height: 200px;
    border-radius: 8px;
    margin-bottom: 15px;
  }

  .location-info {
    .location-item {
      display: flex;
      align-items: center;
      margin-bottom: 10px;

      uni-icons {
        margin-right: 8px;
      }

      text {
        font-size: 14px;
        color: #666666;
      }
    }
  }
}

.empty-location {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  uni-icons {
    margin-bottom: 10px;
  }

  text {
    font-size: 14px;
    color: #999999;
  }
}

.checkin-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 0;

  .checkin-status {
    display: flex;
    align-items: center;
    margin-bottom: 20px;

    uni-icons {
      margin-right: 15px;
    }

    .checkin-info {
      flex: 1;

      .checkin-text {
        font-size: 16px;
        font-weight: 500;
        color: #333333;
        margin-bottom: 5px;
        display: block;
      }

      .checkin-time,
      .checkin-hint {
        font-size: 13px;
        color: #999999;
        display: block;
      }
    }

    &.checked {
      .checkin-text {
        color: #4caf50;
      }
    }
  }

  .reminder-section {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    .reminder-btn {
      width: 100%;
      height: 45px;
      background-color: #6b47e2;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: 500;
      margin-bottom: 10px;

      &:active {
        opacity: 0.85;
      }
    }

    .reminder-hint {
      font-size: 12px;
      color: #999999;
      text-align: center;
      line-height: 1.4;
    }
  }

  .checkin-streak {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 15px;
    background-color: #f8f9fa;
    border-radius: 8px;
    width: 100%;

    .streak-label {
      font-size: 13px;
      color: #666666;
      margin-bottom: 5px;
    }

    .streak-value {
      font-size: 24px;
      font-weight: bold;
      color: #4caf50;
    }
  }
}

.popup {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;

  .popup-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
  }

  .popup-content {
    position: relative;
    width: 85%;
    max-height: 70vh;
    background-color: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    overflow: hidden;

    .popup-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px 20px;
      border-bottom: 1px solid #f5f5f5;

      .popup-title {
        font-size: 16px;
        font-weight: 500;
        color: #333333;
      }
    }

    .popup-body {
      padding: 20px;
      max-height: calc(70vh - 60px);
      overflow-y: auto;

      .history-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 0;
        border-bottom: 1px solid #f5f5f5;

        &:last-child {
          border-bottom: none;
        }

        .history-date {
          font-size: 14px;
          color: #333333;
          width: 90px;
        }

        .history-time {
          font-size: 14px;
          color: #666666;
          width: 60px;
          text-align: center;
        }

        .history-status {
          font-size: 14px;
          color: #999999;
          padding: 4px 12px;
          border-radius: 12px;
          background-color: #f5f5f5;

          &.checked {
            color: #4caf50;
            background-color: #e8f5e8;
          }
        }
      }

      .empty-history {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 40px 0;

        uni-icons {
          margin-bottom: 15px;
        }

        text {
          font-size: 14px;
          color: #999999;
        }
      }
    }
  }
}
</style>
