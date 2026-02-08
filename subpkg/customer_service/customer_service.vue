<template>
  <view class="customer-container">
    <view class="customer-info">
      <view class="info-card">
        <view class="info-item">
          <uni-icons type="phone" size="24" color="#6B47E2"></uni-icons>
          <view class="info-content">
            <text class="info-label">客服电话</text>
            <text class="info-value">400-123-4567</text>
          </view>
        </view>
        <view class="info-item">
          <uni-icons type="chatbox" size="24" color="#6B47E2"></uni-icons>
          <view class="info-content">
            <text class="info-label">在线客服</text>
            <text class="info-value">工作日 9:00-18:00</text>
          </view>
        </view>
        <view class="info-item">
          <uni-icons type="mail" size="24" color="#6B47E2"></uni-icons>
          <view class="info-content">
            <text class="info-label">邮箱</text>
            <text class="info-value">service@example.com</text>
          </view>
        </view>
      </view>

      <!-- 常见问题 -->
      <view class="faq-section">
        <view class="faq-header">
          <text class="faq-title">常见问题</text>
        </view>
        <view class="faq-list">
          <view class="faq-item" @click="showFaqAnswer(0)">
            <text class="faq-question">如何修改收货地址？</text>
            <uni-icons type="arrowdown" size="16" color="#999999"></uni-icons>
          </view>
          <view class="faq-item" @click="showFaqAnswer(1)">
            <text class="faq-question">如何取消订单？</text>
            <uni-icons type="arrowdown" size="16" color="#999999"></uni-icons>
          </view>
          <view class="faq-item" @click="showFaqAnswer(2)">
            <text class="faq-question">如何申请退款？</text>
            <uni-icons type="arrowdown" size="16" color="#999999"></uni-icons>
          </view>
        </view>
      </view>

      <!-- 联系按钮 -->
      <view class="contact-buttons">
        <button class="contact-btn phone-btn">
          <uni-icons type="phone" size="20" color="#ffffff"></uni-icons>
          <text>拨打电话</text>
        </button>
        <button class="contact-btn chat-btn">
          <uni-icons type="chatbox" size="20" color="#ffffff"></uni-icons>
          <text>在线咨询</text>
        </button>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      faqAnswers: [
        '您可以在"我的"页面点击"收获地址"，选择要修改的地址进行编辑。',
        '您可以在"我的订单"页面找到对应订单，点击"取消订单"按钮进行操作。',
        '您可以在"我的订单"页面找到对应订单，点击"申请退款"按钮按照提示操作。'
      ],
      expandedFaq: -1
    };
  },
  methods: {
    // 返回上一页
    goBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    // 显示常见问题答案
    showFaqAnswer(index) {
      if (this.expandedFaq === index) {
        this.expandedFaq = -1;
      } else {
        this.expandedFaq = index;
        uni.showToast({
          title: this.faqAnswers[index],
          icon: 'none',
          duration: 3000
        });
      }
    },
    // 切换导航栏标题
    switchUpperBar() {
      uni.setNavigationBarTitle({
        title: "联系客服",
      });
    }
  },
  onLoad() {
    this.switchUpperBar();
  }
};
</script>

<style lang="scss">
.customer-container {
  min-height: 100vh;
  background-color: #f5f5f5;
}

/* 导航栏 */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 45px;
  background-color: #6B47E2;
  padding: 0 15px;
  position: sticky;
  top: 0;
  z-index: 100;

  .nav-left {
    width: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;

    &:active {
      opacity: 0.7;
    }
  }

  .nav-title {
    font-size: 16px;
    font-weight: 500;
    color: #ffffff;
  }

  .nav-right {
    width: 40px;
  }
}

/* 客服信息 */
.customer-info {
  padding: 15px;

  .info-card {
    background-color: #ffffff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .info-item {
      display: flex;
      align-items: center;
      padding: 15px 0;
      border-bottom: 1px solid #f5f5f5;

      &:last-child {
        border-bottom: none;
      }

      uni-icons {
        margin-right: 15px;
      }

      .info-content {
        flex: 1;

        .info-label {
          font-size: 14px;
          color: #666666;
          margin-bottom: 5px;
          display: block;
        }

        .info-value {
          font-size: 15px;
          color: #333333;
          font-weight: 500;
        }
      }
    }
  }

  /* 常见问题 */
  .faq-section {
    background-color: #ffffff;
    border-radius: 8px;
    margin-bottom: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .faq-header {
      padding: 15px;
      border-bottom: 1px solid #f5f5f5;

      .faq-title {
        font-size: 15px;
        font-weight: 500;
        color: #333333;
      }
    }

    .faq-list {
      .faq-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 15px;
        border-bottom: 1px solid #f5f5f5;
        cursor: pointer;

        &:last-child {
          border-bottom: none;
        }

        .faq-question {
          font-size: 14px;
          color: #666666;
          flex: 1;
          margin-right: 10px;
        }

        &:active {
          background-color: #f5f5f5;
        }
      }
    }
  }

  /* 联系按钮 */
  .contact-buttons {
    display: flex;
    gap: 15px;

    .contact-btn {
      flex: 1;
      height: 50px;
      border: none;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 15px;
      color: #ffffff;

      &.phone-btn {
        background-color: #6B47E2;
      }

      &.chat-btn {
        background-color: #4ECDC4;
      }
    }
  }
}
</style>