<template>
  <div>
    <globalHeader />
    <el-container style="width: 80rem; margin: 0 auto">
      <el-aside width="20rem">
        <leftTopTutorInfo />
        <messageBox />
      </el-aside>
      <el-main width="50rem" style="padding: 0; margin: 2rem 0 0 1rem">
        <orderTable />
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import globalHeader from '../components/globalHeader.vue'
import leftTopTutorInfo from './leftTopTutorInfo.vue'
import messageBox from './messageBox.vue'
import orderTable from './orderTable.vue'
</script>

<style scoped lang="less"></style>
