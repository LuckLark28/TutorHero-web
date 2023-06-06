<template>
  <div>
    <el-card>
      <div class="block-title">个人详情</div>
      <div v-if="currentProfileTutor">
        <p>{{ currentProfileTutor.biography }}</p>
        <el-divider />
        <div class="block-title">可使用语言</div>
        <p>
          <el-tag
            v-for="item in currentProfileTutor.languages"
            :key="item"
            size="large"
            class="language-tag"
            >{{ item }}</el-tag
          >
        </p>
        <div class="block-title">个人能力标签</div>
        <p>
          <el-tag
            v-for="item in currentProfileTutor.abilities"
            :key="item"
            size="large"
            class="language-tag"
            >{{ item.chineseName }}</el-tag
          >
        </p>
        <div class="block-title">学历背景</div>
        <div v-for="(background, index) in currentProfileTutor.educationBackground" :key="index">
          <h4>
            {{ background.universityBasicInfo.chineseName }}
            <el-tag type="warning" v-if="background.verified"> 已认证 </el-tag>
          </h4>
          <p class="tutor-item-value">
            {{ DEGREE_MAP[background.degree] }} -
            {{ background.endTime * 1000 > Date.now() ? '在读' : '毕业' }}
          </p>
        </div>
      </div>
      <el-empty v-else>
        <el-button type="primary">立即完善</el-button>
      </el-empty>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { DEGREE_MAP } from '@/constants'
import type { Tutor } from '@/model'

defineProps({
  currentProfileTutor: {
    type: Object as PropType<Tutor>
  }
})
</script>

<style scoped lang="less">
.block-title {
  font-size: 1.3rem;
  font-weight: bold;
}
.language-tag {
  margin: 0.5rem 0.5rem 0.5rem 0;
}
</style>
