<template>
  <div style="display: flex; justify-content: space-around">
    <el-image style="width: 200px; margin: 20px auto" :src="getAssetsFile('home/banner.svg')" />
  </div>
</template>

<script setup lang="ts">
import { getAssetsFile } from '@/utils'
</script>

<style scoped lang="less"></style>
