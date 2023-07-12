<template>
  <div>
    <el-dialog :model-value="true" width="500px" @close="resetAutoGenerate" center>
      <template #title>
        <div style="display: flex; justify-content: center; align-items: center;">
          <span>一键发布商品</span>
          <el-tooltip effect="dark" placement="top" content="系统将自动给您生成对应商品，如果您对自动生成的商品不满意，也可后续自行修改。">
            <el-icon style="margin-left: .5rem;"><QuestionFilled /></el-icon>
          </el-tooltip>
        </div>
      </template>
      <el-form :model="autoGenerateForm" size="large" v-loading="createLoading" element-loading-text="正在生成中，请稍后">
        <el-form-item label="业务类型">
          <el-select
            v-model="autoGenerateForm.businessTypes"
            multiple
            style="width: 100%;"
          >
            <el-option v-for="businessType in BUSINESS_TYPE.slice(1, BUSINESS_TYPE.length)" :key="businessType.value" :label="businessType.label" :value="businessType.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="专业能力">
          <el-select
            v-model="autoGenerateForm.courseCategoryIds"
            multiple
            style="width: 100%;"
          >
            <el-option v-for="ability in selfAbilities" :key="ability.id" :label="ability.chineseName" :value="ability.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="预计生成商品数量">
          {{ autoGenerateForm.businessTypes.length * autoGenerateForm.courseCategoryIds.length }} 个
        </el-form-item>
        <div style="display: flex; justify-content: center;">
          <el-button type="warning" size="large" @click="handleAutoCreate">一键生成</el-button>
        </div>
      </el-form>
    </el-dialog>
    <div style="margin-top: 1000px; width: 270px;">
      <div v-for="(item, index) in serviceGoodsImages" :id="'generate-image-' + index" :key="index" v-html="item.template"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue';
import { tutorGetSelfAbilities, ossGetToken, serviceAutoGenerateServices } from '@/api';
import { responseUnwrapper, getRandomArrayElements } from '@/utils';
import { ElMessage } from 'element-plus';
import { BUSINESS_TYPE } from '@/constants'
import html2canvas from 'html2canvas'
import { serviceGoodsTemplate } from './config'
import * as qiniu from 'qiniu-js'
import type { CourseCategory } from '@/model';

const emits = defineEmits(['closeDialog'])

const autoGenerateForm = ref({
  courseCategoryIds: [],
  businessTypes: []
})

const selfAbilities = ref<CourseCategory[]>([])
tutorGetSelfAbilities().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    selfAbilities.value = data
  }
})

watch(autoGenerateForm.value, () => {
  let businessTypesLength = autoGenerateForm.value.businessTypes.length
  let courseCategoryIdsLength = autoGenerateForm.value.courseCategoryIds.length
  if (businessTypesLength * courseCategoryIdsLength >= 20) {
    ElMessage.error('最多一次性自动生成 20 个商品噢～')
    autoGenerateForm.value.courseCategoryIds.splice(courseCategoryIdsLength-1, 1)
  }
})

const serviceGoodsImages = computed(() => {
  const businessTypesLength = autoGenerateForm.value.businessTypes.length
  const courseCategoryIdsLength = autoGenerateForm.value.courseCategoryIds.length

  const images = getRandomArrayElements(serviceGoodsTemplate, businessTypesLength * courseCategoryIdsLength)
  for (let i = 0; i < businessTypesLength; i++) {
    for (let j = 0; j < courseCategoryIdsLength; j++) {
      const index = i * courseCategoryIdsLength + j
      const businessType = autoGenerateForm.value.businessTypes[i]
      const courseCategoryId = autoGenerateForm.value.courseCategoryIds[j]
      const businessTypeStr = BUSINESS_TYPE.find(e => e.value === businessType)!.label

      if (businessTypeStr === '留学申请') {
        images[index].template = images[index].template.replace('{title}', '留学申请/文书')
      } else {
        images[index].template = images[index].template.replace('{title}', '留学' + businessTypeStr)
      }
      if (images[index].required.includes('subtitle')) {
        const tmpCourseCategory = selfAbilities.value.find(e => e.id === courseCategoryId)
        let subtitle = tmpCourseCategory!.chineseName
        if (subtitle.length <= 5) {
          subtitle = subtitle + '专业'
        }
        images[index].template = images[index].template.replace('{subtitle}', subtitle)
      }
      images[index].businessType = businessType
      images[index].courseCategoryId = courseCategoryId
    }
  }

  return images
})

const createLoading = ref(false)
let serviceGoodsCreated = false
const handleAutoCreate = () => {
  createLoading.value = true
  const toUpload: {
    businessType: number
    courseCategoryId: number
    url: string
  }[] = []
  const toCanvasPromises: Promise<HTMLCanvasElement>[] = []
  for (let i = 0; i < serviceGoodsImages.value.length; i++) {
    const dom = document.getElementById(`generate-image-${i}`)
    toCanvasPromises.push(html2canvas(dom!, { useCORS: true, scale: 900 / 270 }))
  }
  let completeCnt = 0
  Promise.all(toCanvasPromises).then(canvases => {
    canvases.forEach(canvas => {
      const context = canvas.getContext('2d');
      context!.imageSmoothingEnabled = false;
      canvas.toBlob((blob) => {
        const i = canvases.indexOf(canvas)
        const file = new File([blob!], `auto-generated-${i}.png`, { type: 'image/png' })
        ossGetToken(file.name).then((res) => {
          const data = responseUnwrapper(res)
          if (data) {
            const observable = qiniu.upload(file, data.key, data.token)
            observable.subscribe({
              next: () => { },
              error: (err) => {
                console.log(err)
              },
              complete: () => {
                toUpload.push({
                  url: import.meta.env.VITE_APP_OSS_URL + data.key,
                  businessType: serviceGoodsImages.value[i].businessType!,
                  courseCategoryId: serviceGoodsImages.value[i].courseCategoryId!
                })
                completeCnt += 1
                if (completeCnt >= toCanvasPromises.length) {
                  console.log(serviceGoodsImages.value);

                  console.log(toUpload);

                  const payload = toUpload.map(upload => {
                    return {
                      imagePath: upload.url!,
                      businessType: upload.businessType,
                      courseCategoryId: upload.courseCategoryId
                    }
                  })
                  serviceAutoGenerateServices(payload).then(res => {
                    const data = responseUnwrapper(res)
                    if (data) {
                      createLoading.value = false
                      ElMessage.success('生成成功！')
                      serviceGoodsCreated = true
                      resetAutoGenerate()
                    }
                  })
                }
              }
            })
          }
        })
      }, 'image/png')
    })
  })
}

const resetAutoGenerate = () => {
  autoGenerateForm.value = {
    courseCategoryIds: [],
    businessTypes: []
  }
  emits('closeDialog', serviceGoodsCreated)
}
</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 10px;
}
</style>
