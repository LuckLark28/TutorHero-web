<template>
  <div>
    <el-menu
      :default-active="1"
      class="el-menu-demo"
      mode="horizontal"
      @select="handleSelect"
      style="padding-left: 10%"
    >
      <el-menu-item index="#service-overview">概览</el-menu-item>
      <el-menu-item index="#service-description">详细描述</el-menu-item>
      <el-menu-item index="3">Tutor 信息</el-menu-item>
      <el-menu-item index="3">套餐比较</el-menu-item>
      <el-menu-item index="3">过往评价</el-menu-item>
    </el-menu>
    <!-- <el-link href="#service-description">概览</el-link>
    <el-link href="#service-description">详细描述</el-link>
    <el-button link @click="goAnchor('#service-description')">Tutor 信息</el-button>
    <span>套餐比较</span>
    <span>过往评价</span> -->
  </div>
</template>

<script setup lang="ts">
// import { ref } from 'vue'

const handleSelect = (selector: string) => {
  document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped lang="less"></style>
