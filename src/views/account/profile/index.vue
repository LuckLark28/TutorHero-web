<template>
  <div>
    <globalHeader />
    <subheader />
    <div style="width: 80rem; margin: 2rem auto;">
      <el-container>
        <el-aside width="30%">
          <basicProfile />
          <caseGallery style="margin-top: 2rem;" />
          <biography :tutor-id="userId" style="margin-top: 2rem;" />
        </el-aside>
        <el-main>

        </el-main>
      </el-container>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import globalHeader from '@/views/customerViews/components/globalHeader.vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import basicProfile from './basicProfile.vue'
import caseGallery from './caseGallery.vue'
import biography from './biography.vue'

const userId = ref('123')

</script>

<style scoped lang="less">


</style>
