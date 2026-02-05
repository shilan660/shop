export default {
  // 为当前模块开启命名空间
  namespaced: true,

  // 模块的 state 数据
  state: () => ({
    // 购物车的数组，用来存储购物车中每个商品的信息对象
    // 每个商品的信息对象，都包含如下 6 个属性：
    // { goods_id, goods_name, goods_price, goods_count, goods_small_logo, goods_state }
    cart: JSON.parse(uni.getStorageSync("cart") || "[]"),
  }),

  // 模块的 mutations 方法
  mutations: {
    // 向购物车添加新的商品
    addToCart(state, goods) {
      // 检查购物车中是否已经存在该商品
      const findResult = state.cart.find(
        (item) => item.goods_id === goods.goods_id,
      );
      if (!findResult) {
        // 如果不存在，则直接将商品添加到购物车
        state.cart.push(goods);
      } else {
        // 如果存在，则更新该商品的数量
        findResult.goods_count++;
      }
      this.commit("m_cart/saveCart");
      uni.$showMsg("宝贝在购物车等你哦");
      // this.commit("m_cart/addTotal");
    },
    saveCart(state) {
      uni.setStorageSync("cart", JSON.stringify(state.cart));
    },
    // 切换商品的选中状态
    toggleGoodsState(state, e) {
      const findResult = state.cart.find(
        (item) => item.goods_id === e.goods_id,
      );
      if (findResult) {
        findResult.goods_state = e.goods_state;
      }
      this.commit("m_cart/saveCart");
    },
    // 更新购物车中商品的数量
    updateGoodsCount(state, e) {
      const findResult = state.cart.find(
        (item) => item.goods_id === e.goods_id,
      );
      if (findResult) {
        findResult.goods_count = e.goods_count;
      }
      this.commit("m_cart/saveCart");
    },
    // 删除购物车中选中的商品
    removeSelectedGoods(state, e) {
      const findResult = state.cart.find(
        (item) => item.goods_id === e.goods_id,
      );
      if (findResult) {
        state.cart = state.cart.filter((item) => item.goods_id !== e.goods_id);
      }
      this.commit("m_cart/saveCart");
    },
    // 切换全选
    toggleAll(state, newState) {
      state.cart.forEach((item) => {
        item.goods_state = newState;
      });
      this.commit("m_cart/saveCart");
    },
  },
  // 模块的 getters 属性
  getters: {
    // 计算购物车中所有商品的总数量
    totalCount(state) {
      let total = 0;
      state.cart.forEach((item) => {
        if (item.goods_state) {
          total += item.goods_count;
        }
      });
      return total;
    },
    // 计算购物车中所有选中商品的总价格
    totalPrice(state) {
      let total = 0;
      state.cart.forEach((item) => {
        if (item.goods_state) {
          total += item.goods_count * item.goods_price;
        }
      });
      return total;
    },
    totalAllPrice(state) {
      let total = 0;
      state.cart.forEach((item) => {
        total += item.goods_count * item.goods_price;
      });
      return total;
    },
    totalAllCount(state) {
      let total = 0;
      state.cart.forEach((item) => {
        total += item.goods_count;
      });
      return total;
    },
    // 检查购物车是否全选
    isAllSelected(state) {
      return state.cart.length > 0 && state.cart.every(item => item.goods_state);
    }
  },
};
