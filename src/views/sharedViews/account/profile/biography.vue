<template>
  <div>
    <el-card>
      <div class="block-title">个人详情</div>
      <div v-if="currentProfileTutor">
        <p style="white-space: pre-wrap; line-height: 24px;">{{ currentProfileTutor.biography }}</p>
        <el-divider />
        <div class="block-title">语言能力</div>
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
        <div v-for="(background, index) in educationBackgrounds" :key="index">
          <h4>
            {{ background.universityBasicInfo.chineseName }}
            <el-tag :type="background.verified ? 'warning' : 'info'">
              {{ background.verified ? '已认证' : '未认证' }}
            </el-tag>
          </h4>
          <p class="tutor-item-value">
            {{ background.degree }} -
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
import { ref } from 'vue'
import type { PropType } from 'vue'
import type { Tutor, TutorEducation } from '@/model'
import { tutorGetTutorEducation } from '@/api'
import { responseUnwrapper } from '@/utils'

const props = defineProps({
  currentProfileTutor: {
    type: Object as PropType<Tutor>,
    required: true
  }
})

const educationBackgrounds = ref<TutorEducation[]>([])
tutorGetTutorEducation(props.currentProfileTutor.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    educationBackgrounds.value = data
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
