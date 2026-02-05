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
    };
  },
  mutations: {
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
