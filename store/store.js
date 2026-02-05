import { createStore } from "vuex";
import moduleCart from "./cart.js";
import moduleUser from "./user.js";

const store = createStore({
  state() {
    return {
      total: 0,
    }
  },
  modules: {
    m_user: moduleUser,
    m_cart : moduleCart
  },
  mutations: {
    // addTotal(state) {
    //   state.total++;
    // }
  },
});
export default store;