<template>
  <div>
    <el-card :body-style="{ 'padding': 0, 'padding-bottom': '20px' }" shadow="hover" class="case-card">
      <div @click="handleShowCaseDetail">
        <div class="case-card-images">
          <el-image
            :src="image"
            v-for="image in item.files"
            :key="image"
            :class="item.files.length === 1 ? 'full-case-card-image' : 'half-case-card-image'"
            fit="contain"
          />
        </div>
        <div style="margin: 0 10px;">
          <p style="word-wrap: break-word;">{{ stringEllipsis(item.description, 50) }}</p>
          <el-tag class="case-card-tag">{{ item.universityBasicInfo.chineseName }}</el-tag>
          <el-tag class="case-card-tag">{{ item.courseCategory.chineseName }}</el-tag>
          <el-tag class="case-card-tag" v-if="item.lot">{{ item.lot }}年入学</el-tag>
        </div>
      </div>
      <el-divider style="margin: 15px 0;" v-if="showButton" />
      <div class="justfify-center" v-if="showButton">
        <el-button type="warning" @click="handleEditCase">修改案例</el-button>
        <el-button type="danger" @click="handleRemoveCase">删除案例</el-button>
      </div>
    </el-card>
    <caseDialog v-if="caseDialogVisible" @close-dialog="caseDialogVisible = false" :mode="'edit'" :current-row-data="item" />
    <el-dialog v-model="caseDetailDialogVisible" title="案例详情" center top="5vh" style="height: 800px; overflow-y: scroll;" :lock-scroll="true">
      <p style="word-wrap: break-word;">{{ item.description }}</p>
      <div class="tag-section">
        <el-tag class="case-card-tag">{{ item.universityBasicInfo.chineseName }}</el-tag>
        <el-tag class="case-card-tag">{{ item.courseCategory.chineseName }}</el-tag>
        <el-tag class="case-card-tag" v-if="item.lot">{{ item.lot }}年入学</el-tag>
      </div>
      <el-image
        :src="image"
        v-for="image in item.files"
        :key="image"
        fit="contain"
        :preview-src-list="item.files"
        :hide-on-click-modal="true"
      />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type {PropType} from 'vue'
import type { Case } from '@/model';
import { stringEllipsis } from '@/utils';
import caseDialog from '@/views/tutorViews/cases/caseDialog.vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useCaseManageStore } from '@/store';
import { caseDelete } from '@/api'

const props = defineProps({
  item: {
    type: Object as PropType<Case>,
    required: true
  },
  showButton: {
    type: Boolean,
    default: false
  }
})

const caseDialogVisible = ref(false)

const caseManageStore = useCaseManageStore()

const handleEditCase = () => {
  caseDialogVisible.value = true
}
const handleRemoveCase = () => {
  ElMessageBox.confirm('此操作将删除该案例, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    caseDelete(props.item.id!).then(() => {
      ElMessage.success('删除成功')
      caseManageStore.loadTableData({})
    })
  }).catch(() => { })
}

const caseDetailDialogVisible = ref(false)
const handleShowCaseDetail = () => {
  caseDetailDialogVisible.value = true
}


</script>

<style scoped lang="less">
.case-card {
  width: 300px;
  // height: 22.5rem;
  margin: 0 10px 20px 0;
  cursor: pointer;
}
.case-card-images {
  .full-case-card-image {
    width: 100%;
    max-height: 10rem;
    min-height: 10rem;
  }
  .half-case-card-image {
    width: 50%;
    max-height: 5rem;
    min-height: 5rem;
  }
}
.case-card-tag {
  margin-right: .5rem;
}

:deep(.el-dialog__body) {
  padding-top: 0
}
:deep(.el-dialog) {
  border-radius: 20px;
}

.tag-section {
  margin-bottom: 1rem;
}
</style>
