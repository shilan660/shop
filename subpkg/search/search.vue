<template>
  <view class="search-box">
    <uni-search-bar
      v-model="searchText"
      placeholder="搜索"
      @input="handleInput"
      class="search-input"
      :radius="100"
      cancelButton="none"
    />
  </view>

  <view class="fore-search-list" v-if="this.searchText.trim().length === 0">
    <view class="fore-search-title">
      搜索历史
      <uni-icons type="trash" size="20" @click="clearSearchHistory" />
    </view>

    <view class="search-history-container">
      <view
        @click="handleClick(item)"
        v-for="(item, index) in reverse_foreSearchList"
        :key="index"
        class="search-history-item"
      >
        {{ item }}
      </view>
    </view>
  </view>
  <view class="search-list" v-else>
    <view
      v-for="item in searchList"
      :key="item.goods_id"
      class="search-item"
      @click="goToDetail(item)"
    >
      <view class="goods_name">
        {{ item.goods_name }}
      </view>
      <uni-icons type="right" size="20" />
    </view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      searchText: "",
      timer: null,
      searchList: [],
      foreSearchList: ["hello"],
    };
  },
  methods: {
    handleInput(e) {
      // 处理输入事件，例如触发搜索操作
      if (this.timer) {
        clearTimeout(this.timer);
      }

      this.timer = setTimeout(() => {
        if (
          this.searchText.trim().length === 0 &&
          this.searchText.trim() !== ""
        ) {
          uni.$showMsg("请输入正确关键词");
          return;
        }
        this.getSearchList();
      }, 500);
    },
    async getSearchList() {
      if (this.searchText.trim().length !== 0) {
        const res = await this.$http.get("/api/public/v1/goods/qsearch", {
          query: this.searchText.trim(),
        });
        if (res.statusCode !== 200) return uni.$showMsg();
        this.foreSearchList.push(this.searchText);
        this.searchList = res.data.message;
        this.saveSearchHistory();
      }
    },
    saveSearchHistory() {
      const set = new Set(
        this.foreSearchList
          .map((item) => item.trim()) // Trim whitespace
          .filter((item) => item !== ""), // Remove empty strings
      );

      const trimmedSearchText = this.searchText.trim();
      // 处理并清除输入中的无效字符
      if (trimmedSearchText === "") return; // 如果输入为空，则不保存
      // 删除相同搜索词，并添加新的
      set.delete(trimmedSearchText);
      set.add(trimmedSearchText);
      this.foreSearchList = Array.from(set);
      uni.setStorageSync("foreSearchList", JSON.stringify(this.foreSearchList));
    },

    clearSearchHistory() {
      this.foreSearchList = [];
      uni.setStorageSync("foreSearchList", []);
    },
    goToDetail(item) {
      uni.navigateTo({
        url: "/subpkg/goods_list_spec/goods_list_spec?query=" + this.searchText,
      });
    },
    handleClick(item) {
      this.searchText = item;
      this.handleInput();
    },
  },
  computed: {
    reverse_foreSearchList() {
      return [...this.foreSearchList].reverse();
    },
  },
  onLoad() {
    // 确保从本地存储获取的数据是正确的数组
    const storedSearchList = uni.getStorageSync("foreSearchList") || [];
    // 将存储的字符串数组解析为真正的数组
    this.foreSearchList = JSON.parse(storedSearchList);
  },
};
</script>

<style lang="scss">
.search-box {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background-color: white;
  padding: 10px;
}



.search-item:last-child {
  border-bottom: none;
}
.goods_name {
  flex: 1;
}
.search-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 0;
  font-size: 30rpx;
  color: #333;
  border-bottom: 1rpx solid #f0f0f0;
  // 文字不允许换行（单行文本）
  white-space: nowrap;
  // 溢出部分隐藏
  overflow: hidden;
  text-overflow: ellipsis;
}
.goods_name {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
}
.fore-search-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 20rpx;
  font-size: 30rpx;
  color: #333;
  border-bottom: 1rpx solid #f0f0f0;
}

.search-history-container {
  padding: 20rpx;
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.search-history-item {
  padding: 16rpx 24rpx;
  font-size: 30rpx;
  color: #333;
  border: 1rpx solid #f0f0f0;
  border-radius: 20rpx;
  background-color: #f9f9f9;
}
</style>
