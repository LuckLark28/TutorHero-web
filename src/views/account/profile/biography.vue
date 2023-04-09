<template>
  <div>
    <el-card>
      <div class="block-title">个人详情</div>
      <div v-if="tutor">
        <p>{{ tutor.biography }}</p>
        <el-divider />
        <div class="block-title">可使用语言</div>
        <p v-for="item in tutor.languages" :key="item">{{ item }}</p>
        <div class="block-title">个人能力标签</div>
        <el-tag v-for="item in tutor.abilities" :key="item">{{ item }}</el-tag>
        <div class="block-title">学历背景</div>
        <div v-for="(background, index) in tutor.educationBackground" :key="index">
          <p>{{ background.degree }}-{{ background.major }}</p>
          <p>{{ background.universityName }}</p>
        </div>
      </div>
      <el-empty v-else>
        <el-button type="primary">立即完善</el-button>
      </el-empty>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Tutor } from '@/model';

defineProps({
  tutorId: {
    type: String,
    required: true,
  },
})

// TODO-API 拿到 tutor 的信息
const tutor = ref<Tutor>();

</script>

<style scoped lang="less">
.block-title {
  font-size: 1.3rem;
  font-weight: bold;
}
</style>
