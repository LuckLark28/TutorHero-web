<template>
  <div>
    <el-card shadow="never">
      <h1 class="block-title">ta 的案例</h1>
      <div class="case-container">
        <el-card shadow="hover" v-for="(item, index) in cases" :key="index" class="case-item" @click="handleOpenCaseDialog(item)">
          <el-image :src="item.files[0]" style="width: 200px; height: 200px;" fit="cover" />
          <p class="ellipse">{{ item.description }}</p>
        </el-card>
        <div class="justify-center" style="width: 100%;" v-if="cases.length === 0">
          <el-empty description="暂时没有案例，直接跟 ta 沟通吧！" />
        </div>
      </div>
    </el-card>
    <el-dialog v-model="caseDialogVisible" title="案例详情" center width="600px" top="5vh" style="height: 800px; overflow-y: scroll; border-radius: 10px;" :lock-scroll="true">
      <p style="word-wrap: break-word; margin-top: 0;">{{ currentCaseItem.description }}</p>
      <div class="tag-section">
        <el-tag class="case-card-tag">{{ currentCaseItem.universityBasicInfo.chineseName }}</el-tag>
        <el-tag class="case-card-tag">{{ currentCaseItem.courseCategory.chineseName }}</el-tag>
        <el-tag class="case-card-tag" v-if="currentCaseItem.lot">{{ currentCaseItem.lot }}年入学</el-tag>
      </div>
      <el-image
        :src="image"
        v-for="image in currentCaseItem.files"
        :key="image"
        fit="contain"
        :preview-src-list="currentCaseItem.files"
        :hide-on-click-modal="true"
      />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Case } from '@/model'
import { responseUnwrapper } from '@/utils'
import { caseGetPageByTutorId } from '@/api'


const props = defineProps({
  tutorId: {
    type: String,
    required: true
  }
})

const cases = ref<Case[]>([])

caseGetPageByTutorId(1, 20, {
  tutorId: props.tutorId
}).then(res => {
  const data = responseUnwrapper(res)
  if (data) {
    cases.value = data.list
  }
})

const caseDialogVisible = ref(false)
const currentCaseItem = ref()
const handleOpenCaseDialog = (caseItem: Case) => {
  currentCaseItem.value = caseItem
  caseDialogVisible.value = true
}


</script>

<style scoped lang="less">
.block-title {
  // font-size: 1.3rem;
  margin: 0 0 10px;
}
.case-container {
  display: flex;
  .case-item {
    cursor: pointer;
    margin: 10px;
    width: 33%;
    height: 300px;
  }
}
.ellipse {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
}

.tag-section {
  margin-bottom: 1rem;
  .case-card-tag {
    margin-right: .5rem;
  }
}
</style>
