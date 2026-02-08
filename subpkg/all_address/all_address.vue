<template>
  <view class="address-container">

    <!-- 地址列表 -->
    <view class="address-list">
      <!-- 地址项 -->
      <view class="address-item" v-for="(item, index) in addressList" :key="index">
        <view class="address-header">
          <view class="address-name">{{ item.name }}</view>
          <view class="address-phone">{{ item.phone }}</view>
          <view class="address-tag" v-if="item.isDefault">默认</view>
        </view>
        <view class="address-content">
          <text>{{ item.address }}</text>
        </view>
        <view class="address-footer">
          <button class="address-btn edit-btn">编辑</button>
          <button class="address-btn delete-btn">删除</button>
        </view>
      </view>

      <!-- 空地址 -->
      <view class="empty-address" v-if="addressList.length === 0">
        <uni-icons type="location" size="60" color="#E5E5E5"></uni-icons>
        <text class="empty-text">暂无收获地址</text>
        <button class="add-btn">添加地址</button>
      </view>
    </view>

    <!-- 添加地址按钮 -->
    <view class="add-address-btn" v-if="addressList.length > 0">
      <button class="add-btn" @click="addAddress">+ 添加新地址</button>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      addressList: [
        {
          id: '1',
          name: '王奶奶',
          phone: '13800138000',
          address: '广东省广州市海珠区新港中路397号养老院',
          isDefault: true
        },
        {
          id: '2',
          name: '王奶奶',
          phone: '13800138000',
          address: '广东省广州市天河区天河路385号',
          isDefault: false
        }
      ]
    };
  },
  methods: {
    // 返回上一页
    goBack() {
      uni.navigateBack({
        delta: 1
      });
    },
    // 添加地址
    addAddress() {
      uni.showToast({
        title: '添加地址功能开发中',
        icon: 'none',
        duration: 2000
      });
    },
    switchUpperBar() {
      uni.setNavigationBarTitle({
        title: "收货地址",
      });
    }
  },
  onLoad() {
    this.switchUpperBar();
  }
};
</script>

<style lang="scss">
.address-container {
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

/* 地址列表 */
.address-list {
  padding: 10px;

  .address-item {
    background-color: #ffffff;
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 10px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);

    .address-header {
      display: flex;
      align-items: center;
      margin-bottom: 10px;

      .address-name {
        font-size: 15px;
        font-weight: 500;
        color: #333333;
        margin-right: 15px;
      }

      .address-phone {
        font-size: 14px;
        color: #666666;
        margin-right: 10px;
      }

      .address-tag {
        font-size: 12px;
        color: #6B47E2;
        padding: 2px 8px;
        border: 1px solid #6B47E2;
        border-radius: 10px;
      }
    }

    .address-content {
      font-size: 14px;
      color: #666666;
      line-height: 1.5;
      margin-bottom: 15px;
    }

    .address-footer {
      display: flex;
      justify-content: flex-end;
      gap: 10px;

      .address-btn {
        padding: 6px 16px;
        border: 1px solid #E5E5E5;
        border-radius: 4px;
        font-size: 13px;
        background-color: #ffffff;

        &.edit-btn {
          color: #666666;
        }

        &.delete-btn {
          color: #FF6B6B;
          border-color: #FF6B6B;
        }
      }
    }
  }

  .empty-address {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 60px 0;

    uni-icons {
      margin-bottom: 20px;
    }

    .empty-text {
      font-size: 14px;
      color: #999999;
      margin-bottom: 30px;
    }

    .add-btn {
      padding: 10px 30px;
      background-color: #6B47E2;
      color: #ffffff;
      border: none;
      border-radius: 4px;
      font-size: 14px;
    }
  }
}

/* 添加地址按钮 */
.add-address-btn {
  padding: 10px;
  margin-bottom: 20px;

  .add-btn {
    width: 100%;
    height: 45px;
    background-color: #6B47E2;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    font-size: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
}
</style>