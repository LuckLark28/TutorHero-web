<template>
  <div style="border-bottom: 1px solid gray;">
    <div class="sub-header">
      <el-link class="navi-tab" :underline="false" href="/tutor-help">作业/学业帮忙</el-link>
      <el-link class="navi-tab" :underline="false">留学资料库</el-link>
      <el-link class="navi-tab" :underline="false">官方自营</el-link>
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
  width: 80rem;
  margin: .8rem auto;
  display: flex;
  justify-content: space-around;
  .navi-tab {
    font-size: 1.2rem;
  }
}
</style>
