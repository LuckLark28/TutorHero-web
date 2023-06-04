<template>
  <div style="border-bottom: 1px solid gray">
    <div class="sub-header block-in-main">
      <el-link class="navi-tab" :underline="false" href="/application">留学申请</el-link>
      <el-link class="navi-tab" :underline="false" href="/homework">作业辅导</el-link>
      <el-link class="navi-tab" :underline="false" href="/tutorial">课程辅导</el-link>
      <!-- <el-link class="navi-tab" :underline="false">求职规划</el-link> -->
    </div>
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
  margin: 0.8rem auto;
  display: flex;
  justify-content: space-around;
  .navi-tab {
    font-size: 1.2rem;
  }
}
</style>
