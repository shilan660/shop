<template>
  <view>
    <!-- 地址管理标题 -->
    <view class="address-header">
      <text class="title">收货地址</text>
      <button type="primary" size="mini" @click="addNewAddress">添加新地址</button>
    </view>

    <!-- 地址列表 -->
    <view class="address-list" v-if="addressList && addressList.length > 0">
      <view
        v-for="(item, index) in addressList"
        :key="item.id"
        class="address-item"
        :class="{ default: item.isDefault }"
      >
        <!-- 地址信息（点整块=选择地址） -->
        <view class="address-content" @click="selectAddress(item)">
          <view class="row1">
            <view class="row1-left">
              <text class="label">收货人：</text>
              <text class="value">{{ item.username }}</text>
            </view>

            <!-- 右侧区域单独可点：电话 + 箭头（不会触发 selectAddress） -->
            <view class="row1-right" @click.stop="goDetail(item)">
              <text class="label">电话：</text>
              <text class="value">{{ item.phone }}</text>
              <uni-icons type="arrowright" size="16" class="arrow"></uni-icons>
            </view>
          </view>

          <view class="row2">
            <text class="label">收货地址：</text>
            <text class="value">
              {{ item.province }}{{ item.city }}{{ item.district }}{{ item.address }}
            </text>
          </view>
        </view>

        <!-- 操作按钮（阻止冒泡，避免点按钮也触发选择） -->
        <view class="address-actions" @click.stop>
          <button size="mini" @click="editAddress(item)">编辑</button>
          <button size="mini" type="warn" @click="deleteAddress(item.id)">删除</button>
          <button size="mini" v-if="!item.isDefault" @click="setDefault(item.id)">设为默认</button>
        </view>
      </view>
    </view>

    <!-- 无地址提示 -->
    <view class="no-address" v-else>
      <text>暂无收货地址</text>
      <button type="primary" size="mini" @click="addNewAddress">添加新地址</button>
    </view>
  </view>
</template>

<script>
import { mapState, mapMutations, mapGetters } from "vuex";

export default {
  name: "my-address",
  computed: {
    ...mapState("m_user", ["addressList"]),
    ...mapGetters("m_user", ["defaultAddress", "createDetailAddress"]),
  },
methods: {
  ...mapMutations("m_user", ["addAddress", "removeAddress", "setDefaultAddress", "updateAddress"]),

  // 点整条：选择地址（设为默认 + 通知父组件 + 可选返回上一页）
  selectAddress(item) {
    if (!item || !item.id) return

    // 1) 设为默认（这样购物车结算页直接用 defaultAddress 就行）
    this.setDefaultAddress(item.id)

    // 2) 通知父组件（如果父组件需要拿到选中的地址）
    this.$emit("select", item)

    // 3) 适老：给个反馈
    uni.showToast({ title: "已选择该地址", icon: "none" })

    // 4) 如果这个组件是在“选择地址页”里，用完就返回
    //    如果你是在“管理地址页”里不想返回，就把这行注释掉
    setTimeout(() => {
      uni.navigateBack({ delta: 1 })
    }, 200)
  },

  // 点右侧电话+箭头：进入详情/编辑（你需要有对应页面）
  goDetail(item) {
    if (!item || !item.id) return

    // ✅ 如果你已经有编辑页：推荐跳转（把路径换成你的实际页面）
    // uni.navigateTo({ url: `/pages/address/edit?id=${item.id}` })

    // ✅ 如果你暂时还没做编辑页：先做一个“快速编辑”占位
    // 例如：直接设为默认但不返回
    this.addNewAddress()

    // ✅ 最简单：先弹个提示，证明点得动
    uni.showToast({ title: "进入地址详情/编辑", icon: "none" })
  },

  async addNewAddress() {
    try {
      const res = await uni.chooseAddress();
      const newAddress = {
        username: res.userName,
        phone: res.telNumber,
        province: res.provinceName,
        city: res.cityName,
        district: res.countyName,
        address: res.detailInfo,
        isDefault: (this.addressList?.length || 0) === 0,
      };
      this.addAddress(newAddress);
      uni.showToast({ title: "地址添加成功", icon: "success" });
    } catch (err) {
      if (err?.errMsg !== "chooseAddress:fail cancel") {
        uni.showToast({ title: "获取地址失败，请重试", icon: "none" });
      }
    }
  },

  editAddress(item) {
    // 这里建议也走 goDetail
    this.goDetail(item)
  },

  deleteAddress(addressId) {
    uni.showModal({
      title: "确认删除",
      content: "确定要删除这个地址吗？",
      success: (res) => {
        if (res.confirm) {
          this.removeAddress(addressId);
          uni.showToast({ title: "地址删除成功", icon: "success" });
        }
      },
    });
  },

  setDefault(addressId) {
    this.setDefaultAddress(addressId);
    uni.showToast({ title: "已设为默认地址", icon: "success" });
  },
}

};
</script>

<style lang="scss">
.address-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  background-color: #f5f5f5;
  border-bottom: 1rpx solid #e0e0e0;

  .title {
    font-size: 32rpx;
    font-weight: 500;
  }
}

.address-list {
  padding: 20rpx;
}

.address-item {
  padding: 20rpx;
  margin-bottom: 20rpx;
  background-color: #ffffff;
  border: 1rpx solid #e0e0e0;
  border-radius: 8rpx;

  &.default {
    border-color: #ff4d4f;
  }

  .address-content {
    margin-bottom: 15rpx;
    padding: 10rpx 0;

    .row1 {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15rpx;

      .row1-left {
        display: flex;
        align-items: center;

        .label {
          font-size: 26rpx;
          color: #666666;
          margin-right: 8rpx;
          white-space: nowrap;
        }

        .value {
          font-size: 26rpx;
          color: #333333;
          font-weight: 500;
        }
      }

      /* 右侧可点区域：扩大点击范围（适老友好🌸） */
      .row1-right {
        display: flex;
        align-items: center;
        padding: 10rpx 8rpx; /* 增大热区 */
        border-radius: 8rpx;

        .label {
          font-size: 26rpx;
          color: #666666;
          margin-right: 8rpx;
          white-space: nowrap;
        }

        .value {
          font-size: 26rpx;
          color: #333333;
          margin-right: 8rpx;
        }

        .arrow {
          color: #999999;
        }
      }
    }

    .row2 {
      display: flex;
      align-items: flex-start;

      .label {
        font-size: 26rpx;
        color: #666666;
        margin-right: 8rpx;
        white-space: nowrap;
      }

      .value {
        font-size: 26rpx;
        color: #333333;
        line-height: 36rpx;
        flex: 1;
      }
    }
  }

  .address-actions {
    display: flex;
    gap: 10rpx;
    justify-content: flex-end;
  }
}

.no-address {
  padding: 40rpx;
  text-align: center;
  background-color: #f5f5f5;

  text {
    display: block;
    margin-bottom: 20rpx;
    font-size: 28rpx;
    color: #999999;
  }
}
</style>
