<template>
  <div style="width: 80%; margin: 1.8rem auto">
    <el-carousel trigger="click" style="margin: 3rem 0">
      <el-carousel-item v-for="item in 4" :key="item">
        <el-image style="width: 80%; height: 20rem" :src="getAssetsFile('home/banner.svg')" />
      </el-carousel-item>
    </el-carousel>
  </div>
</template>

<script setup lang="ts">
import { getAssetsFile } from '@/utils'
</script>

<style scoped lang="less"></style>
