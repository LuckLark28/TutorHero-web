<template>
  <div>
    <div>
      <span class="title">商品主图</span>
    </div>
    <p>图片 宽高比 为 9:5, 第一张主图尤其重要噢～</p>
    <imageUploader :max-count="1000" :saved-images="images" ref="imageRef" />
    <el-divider />
    <div>
      <span class="title">商品详情</span>
      <!-- <el-button type="primary" link @click="dialogVisible = true">查看事例</el-button> -->
    </div>
    <p>详细介绍一下你要发布的服务商品吧！</p>
    <richTextEditor :max-words="1000" ref="rickTextEditorRef" v-model="description" />
    <div style="display: flex; justify-content: space-between; margin-top: 1rem">
      <el-button size="large" @click="handleLastStep">上一步</el-button>
      <el-button type="primary" size="large" @click="save"> 保存 & 下一步 </el-button>
    </div>
    <el-dialog v-model="dialogVisible" title="商品详情事例" width="50%"> 商品详情事例 </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, toRaw } from 'vue'
import richTextEditor from '@/components/richTextEditor.vue'
import { useServiceStore } from '@/store'
import type { ServiceDTO } from '@/api/service/dto'
import imageUploader from '@/components/imageUploader.vue'
import { ElMessage } from 'element-plus'
import { serviceSaveServiceGoods } from '@/api'
import { responseUnwrapper } from '@/utils'

const emits = defineEmits(['handleNextStep', 'hasChanged'])
const serviceStore = useServiceStore()

const images = ref([...serviceStore.description.images])
const rickTextEditorRef = ref()
const description = ref(serviceStore.description.description)
const imageRef = ref()
const save = () => {
  if (description.value === '') {
    ElMessage.warning('请填写商品详情')
    return
  } else if (rickTextEditorRef.value.editorPureText.length < 50) {
    ElMessage.warning('商品详情至少需要 50 字')
    console.log(rickTextEditorRef.value.editorPureText.length)
    return
  }
  imageRef.value.startUpload().then((res: string[]) => {
    if (res.length === 0) {
      ElMessage.warning('请上传商品主图')
      return
    } else {
      serviceStore.setDescription({
        description: description.value,
        images: res
      })
      const { title, courseCategoryId, searchTags, businessType } = serviceStore.basicInfo
      const servicePricePackage = serviceStore.pricePackage
      const payload: ServiceDTO = {
        title: title,
        courseCategoryId: courseCategoryId,
        searchTags: searchTags,
        businessType: businessType,
        pricePackage: toRaw(servicePricePackage),
        description: description.value,
        images: res
      }
      // 查看是不是修改
      if (serviceStore.serviceGoodsId) {
        // 修改
        payload.id = serviceStore.serviceGoodsId
        console.log(payload)
        serviceSaveServiceGoods(payload).then((res) => {
          const serviceGoodsId = responseUnwrapper(res)
          if (serviceGoodsId) {
            emits('handleNextStep', 3)
          }
        })
      } else {
        // 新增
        serviceSaveServiceGoods(payload).then((res) => {
          const serviceGoodsId = responseUnwrapper(res)
          if (serviceGoodsId) {
            serviceStore.setServiceGoodsId(serviceGoodsId)
            emits('handleNextStep', 3)
          }
        })
      }
    }
  })
}

const handleLastStep = () => {
  emits('handleNextStep', 1)
}

const dialogVisible = ref(false)
</script>

<style scoped lang="less">
.title {
  font-size: 1.3rem;
  font-weight: bold;
  margin-right: 1rem;
}
</style>
