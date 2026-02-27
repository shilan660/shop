<template>
  <view>
    <view v-for="(item, index) in goods_list" :key="index">
      <my-goods :item="item"></my-goods>
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      queryObj: {
        query: "",
        cat_id: "",
        page: 1,
        pageSize: 10,
      },
      goods_list: [],
      total: 0,
      isLoading: false,
    };
  },
  methods: {
    async getGoodsList(cb) {
      this.isLoading = true;
      const res = await this.$http.get(
        "/api/public/v1/goods/search",
        this.queryObj,
        {
          baseUrl: 'https://api-hmugo-web.itheima.net',
        }
      );
      cb && cb()
      console.log(res);
      if (res.statusCode !== 200) return uni.$http.showMsg("获取商品列表失败");
      this.goods_list = [...this.goods_list, ...res.data.message.goods];
      this.total = res.data.message.total;
      console.log(this.goods_list);
      this.isLoading = false;
    },
  },
  onLoad(option) {
    this.queryObj.query = option.query || "";
    this.queryObj.cat_id = option.cat_id || "";
    this.getGoodsList();
  },
  onReachBottom() {
    if(this.isLoading) return
    if (this.queryObj.page * this.queryObj.pageSize >= this.total) {
      uni.$http.showMsg("没有更多商品了");
      return;
    }
    this.queryObj.page++;
    this.getGoodsList();
  },
  onPullDownRefresh() {
    this.queryObj.page = 1;
    this.total = 0;
    this.isLoading = false;
    this.goods_list = [];
    this.getGoodsList(() => {
      uni.stopPullDownRefresh();
    });
  },
};
</script>

<style lang="scss">

</style>
