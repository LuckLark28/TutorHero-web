<template>
  <div>
    <el-descriptions :column="columnNum" size="large" border>
      <el-descriptions-item label="id">{{ demand?.id }}</el-descriptions-item>
      <el-descriptions-item label="发布时间">{{
        tsToStr(demand?.timeCreated!)
      }}</el-descriptions-item>
      <el-descriptions-item label="发布者" v-if="!hideColumns.includes('userInfo')">
        <el-button link type="primary" @click="newWindowTo(`/chatroom?with=${demand.userBasicInfo.id}`)">
          <el-avatar :src="demand?.userBasicInfo.avatar" :size="35" />
          <span style="margin-left: 0.5rem; font-size: 1rem">{{
            demand?.userBasicInfo.nickname
          }}</span>
        </el-button>
      </el-descriptions-item>
      <el-descriptions-item label="服务类别">
        <el-tag size="large" :type="businessTagType(demand?.businessType)">{{
          demand?.businessType
        }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="专业方向">
        <el-tag size="large">{{ demand?.ability.chineseName }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="需求状态" v-if="!hideColumns.includes('userInfo')">
        <el-tag size="large" :type="statusTagType(demand?.status)">{{ demand?.status }}</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="需求详情" :span="3">
        <span>{{ demand?.description }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="相关附件" :span="3">
        <div
          style="display: flex;"
          v-if="(demand?.fileUrls?.length || 0) > 0"
        >
          <el-card
            shadow="hover"
            :body-style="{ padding: '10px' }"
            v-for="(file, index) in demand?.fileUrls"
            :key="index"
            @click="newWindowTo(file)"
            class="file-card"
          >
            <div style="width: 120px; height: 120px; margin-bottom: 10px; overflow: hidden;" :id="file" >
              <el-image :src="file" v-if="getFileType(file) === 'image'" />
              <canvas style="width: 100%" v-else-if="getFileType(file) === 'pdf'" />
              <el-image v-else :src="mapFileTypeToDefaultIcon(mapFileNameToMimeType(file))" />
            </div>
            <div style="text-align: center;">{{ fileNameEllipsis(file.split('/')[file.split('/').length - 1], 8) }}</div>
          </el-card>
        </div>
        <el-tag v-else size="large" type="info">暂无数据</el-tag>
      </el-descriptions-item>
      <el-descriptions-item label="Deadline">
        <el-tag v-if="Number(demand?.deadline!) === 0" size="large" type="info"
          >没有明确 Deadline</el-tag
        >
        <span v-else>{{ tsToStr(demand?.deadline!) }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="预算" v-if="!hideColumns.includes('budget')">
        <el-tag v-if="Number(demand?.budget!) === 0" size="large" type="info">没有预算</el-tag>
        <span v-else>{{ demandBudgetMap(demand?.budget!) }}</span>
      </el-descriptions-item>
      <el-descriptions-item label="有效期至" v-if="!hideColumns.includes('timeExpired')">
        <span>{{ tsToStr(parseInt(demand?.timeCreated!) + 86400 * 7) }}</span>
      </el-descriptions-item>
    </el-descriptions>
  </div>
</template>

<script setup lang="ts">
import type { Demand } from '@/model'
import { onMounted, type PropType } from 'vue'
import {
  tsToStr,
  getFileType,
  mapFileTypeToDefaultIcon,
  demandBudgetMap,
  newWindowTo,
  fileNameEllipsis,
  mapFileNameToMimeType,
  renderPdf
} from '@/utils'

const props = defineProps({
  demand: {
    type: Object as PropType<Demand>,
    required: true
  },
  columnNum: {
    type: Number,
    default() {
      return 3
    }
  },
  hideColumns: {
    type: Array<String>,
    default() {
      return []
    }
  }
})

const businessTagType = (businessType?: string) => {
  switch (businessType) {
    case '留学申请':
      return 'success'
    case '作业辅导':
      return 'warning'
    case '课程辅导':
    default:
      return ''
  }
}

const statusTagType = (status?: string) => {
  switch (status) {
    case 'TutorHero 竞价中':
      return 'warning'
    case '已成交':
      return 'success'
    case '已超时失效':
    default:
      return 'info'
  }
}

onMounted(() => {
  props.demand.fileUrls.forEach(e => {
    if (getFileType(e) === 'pdf') {
      renderPdf(e)
    }
  })
})
</script>

<style scoped lang="less">
.file-card {
  cursor: pointer;
  margin-right: 10px;
  max-width: 150px;
  min-width: 150px;
}
</style>
