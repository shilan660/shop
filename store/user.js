const STORAGE_KEY = "addressList";

function loadList() {
  try {
    return JSON.parse(uni.getStorageSync(STORAGE_KEY) || "null");
  } catch (e) {
    return null;
  }
}

function saveList(list) {
  uni.setStorageSync(STORAGE_KEY, JSON.stringify(list));
}

export default {
  namespaced: true,

  state() {
    const list = loadList();
    return {
      addressList: list || [
        {
          id: "default_1", // 使用固定 ID
          username: "张三",
          phone: "13800138000", // 使用更合理的电话号码
          province: "广东省",
          city: "广州市",
          district: "海珠区",
          address: "新港中路397号", // 使用更具体的地址
          isDefault: true,
        },
      ],
      token: JSON.parse(uni.getStorageSync("token") || "null"),
      userImg: JSON.parse(uni.getStorageSync("userImg") || "null"),
      userName: JSON.parse(uni.getStorageSync("userName") || "null"),
      redirectInfo: null,
    };
  },
  mutations: {
    // 设置重定向信息
    setRedirectInfo(state, info) {
      state.redirectInfo = info;
    },
    // 退出登录
    logout(state) {
      this.commit("m_user/setToken", "");
      this.commit("m_user/updateUserImg", "");
      this.commit("m_user/updateUserName", "");
    },
    updateUserImg(state, avatarUrl) {
      state.userImg = avatarUrl;
      // } else if (content_style === "name") {
      //   state.userName = userInfo.nickName;
      // }
      this.commit("m_user/saveUserInfoToStorage", "img");
      console.log(state.userImg);
    },
    updateUserName(state, userName) {
      state.userName = userName;
      this.commit("m_user/saveUserInfoToStorage", "name");
      console.log(state.userName);
    },
    saveUserInfoToStorage(state, content_style) {
      if (content_style === "img") {
        uni.setStorageSync("userImg", JSON.stringify(state.userImg));
      } else if (content_style === "name") {
        uni.setStorageSync("userName", JSON.stringify(state.userName));
      }
    },
    addAddress(state, address) {
      const newAddr = { ...address, id: Date.now().toString() };

      // 如果是第一个，或显式要设为默认
      const shouldDefault =
        state.addressList.length === 0 || newAddr.isDefault === true;
      if (shouldDefault) {
        state.addressList.forEach((a) => (a.isDefault = false));
        newAddr.isDefault = true;
      } else {
        newAddr.isDefault = false;
      }

      state.addressList.push(newAddr);
      saveList(state.addressList);
    },

    removeAddress(state, addressId) {
      const removedWasDefault = state.addressList.some(
        (a) => a.id === addressId && a.isDefault,
      );
      state.addressList = state.addressList.filter((a) => a.id !== addressId);

      if (removedWasDefault && state.addressList.length > 0) {
        state.addressList.forEach((a) => (a.isDefault = false));
        state.addressList[0].isDefault = true;
      }

      saveList(state.addressList);
    },

    setDefaultAddress(state, addressId) {
      state.addressList.forEach((a) => (a.isDefault = a.id === addressId));
      saveList(state.addressList);
    },

    updateAddress(state, updatedAddress) {
      const idx = state.addressList.findIndex(
        (a) => a.id === updatedAddress.id,
      );
      if (idx === -1) return;

      if (updatedAddress.isDefault) {
        state.addressList.forEach((a) => (a.isDefault = false));
      }

      state.addressList[idx] = { ...updatedAddress };
      // 如果更新后没有默认（防呆）
      if (
        !state.addressList.some((a) => a.isDefault) &&
        state.addressList.length > 0
      ) {
        state.addressList[0].isDefault = true;
      }

      saveList(state.addressList);
    },
    setToken(state, token) {
      state.token = token;
      this.commit("m_user/saveToken");
      console.log(state.token);
      console.log(JSON.stringify(state.token));
    },
    saveToken(state) {
      uni.setStorageSync("token", JSON.stringify(state.token));
    },
  },

  getters: {
    defaultAddress(state) {
      return state.addressList.find((a) => a.isDefault) || null;
    },
    createDetailAddress(state) {
      const defaultAddress = state.addressList.find((a) => a.isDefault);
      console.log(defaultAddress);
      if (!defaultAddress) return "";
      return `${defaultAddress.province}${defaultAddress.city}${defaultAddress.district}${defaultAddress.address}`;
    },
  },
};
