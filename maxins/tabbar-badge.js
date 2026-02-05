import { mapGetters } from "vuex";
export default {
  methods: {
    setTabBarBadge() {
      uni.setTabBarBadge({
        index: 2,
        text: this.totalCount + "",
      });
    }
  },
  computed: {
    ...mapGetters("m_cart", ['totalCount']),
  },
  onShow() {
    this.setTabBarBadge();
  }
}