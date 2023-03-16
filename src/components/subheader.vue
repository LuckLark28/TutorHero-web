<template>
  <div class="sub-header">
    <el-link class="navi-tab" :underline="false">学业帮忙</el-link>
    <el-link class="navi-tab" :underline="false">留学资料库</el-link>
    <el-link class="navi-tab" :underline="false">官方自营</el-link>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'SubHeader',
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">
.sub-header {
  height: 100%;
  padding: 10px 15% 10px 15%;
  // box-shadow: 0px 1px 10px gray;
  border-bottom: 1px solid gray;
  display: flex;
  justify-content: space-around;
  .navi-tab {
    font-size: 18px;
  }
}
</style>
