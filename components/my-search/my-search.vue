<template>
  <view
    class="my-search-container"
    :style="{ backgroundColor: bgColor }"
    @click="handleClick"
  >
    <!-- 使用 view 组件模拟 input 输入框的样式 -->
    <view class="my-search-box" :style="{ borderRadius: radius + 'px' }">
      <uni-icons type="search" size="17"></uni-icons>
      <text class="placeholder">搜索</text>
    </view>
  </view>
</template>
<script>
export default {
  name: "my-search",
  data() {
    return {
      searchText: "",
    };
  },
  props: {
    bgColor: {
      type: String,
      default: "white",
    },
    radius: {
      type: Number,
      default: 18,
    },
  },
  methods: {
    handleInput() {
      // 处理输入事件，例如触发搜索操作
    },
    handleCancel() {
      // 处理取消事件，例如清空搜索内容
      this.searchText = "";
    },
    handleClick() {
      // 处理点击事件，例如触发搜索操作
      this.$emit("click");
    },
  },
};
</script>

<style lang="scss">
.my-search-container {
  height: 50px;
  padding: 0 10px;
  display: flex;
  align-items: center;
}

.my-search-box {
  height: 36px;
  background-color: #f7f7f7;

  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;

  .placeholder {
    font-size: 15px;
    margin-left: 5px;
  }
}
</style>
