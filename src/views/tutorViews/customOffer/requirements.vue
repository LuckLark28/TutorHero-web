<template>
  <div>
    <el-form label-width="100px">
      <el-form-item label="需求介绍">
        <el-input type="textarea" :maxlength="500" show-word-limit :rows="3" />
      </el-form-item>
      <el-form-item v-for="item in requirementsInput" :key="item" :label="item">
        <el-upload
          class="upload-demo"
          drag
          action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
          multiple
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">Drop file here or <em>click to upload</em></div>
          <template #tip>
            <div class="el-upload__tip">jpg/png files with a size less than 500kb</div>
          </template>
        </el-upload>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
// 暂时不做，等到有需求的时候再做
import { ref } from 'vue'
import { UploadFilled } from '@element-plus/icons-vue'

const requirementsInput = ref(['简历', 'ps 原稿'])
</script>

<style scoped lang="less"></style>
