<template>
  <div>
    <div>
      <span class="title">商品主图</span>
    </div>
    <p>图片 宽高比 为 9:5, 第一张主图尤其重要噢～</p>
    <imageCropperUpload :max-count="5" v-model="images" ref="imageRef" :handle-delete="handleImageDelete" />
    <el-divider />
    <div>
      <span class="title">商品详情</span>
      <el-button type="primary" link @click="dialogVisible = true">不会写？查看示例！</el-button>
    </div>
    <p>详细介绍一下你要发布的服务商品吧！</p>
    <richTextEditor :max-words="1000" ref="rickTextEditorRef" v-model="description" />
    <div style="display: flex; justify-content: space-between; margin-top: 1rem">
      <el-button size="large" @click="handleLastStep">上一步</el-button>
      <el-button type="primary" size="large" @click="save"> 存为草稿 </el-button>
    </div>
    <el-dialog v-model="dialogVisible" title="商品详情事例" width="700px" center>
      <h2>服务流程:</h2>
      <p>1. 首先我会跟您做一小时的头脑风暴，主要深度挖掘您的经历，背景等所有跟申请有关的材料</p>
      <p>2. 然后我才会开始写您的个人陈述（Personal Statement）</p>
      <p>3. 初稿完成后，会及时发给您，通过您的反馈我们会再次进行沟通，然后进行修改和完善</p>
      <h2>服务优势</h2>
      <p>1. 头脑风暴，根据您的个人经历，定制化撰写，不存在千篇一律的文书</p>
      <p>2. 可以针对美国大学申请的要求和标准进行个性化定制</p>
      <p>3. 提供独特的故事叙述和关键信息的突出，以增加申请的竞争力</p>
      <h2>关于我自己</h2>
      <ul>
        <li>哥大商学院本科一等毕业</li>
        <li>熟悉美本美硕申请</li>
        <li>托福117，GRE337，英语语言堪比母语</li>
        <li>曾帮助学生申请到UCSD、Cornell、Chicago等美国TOP30名校</li>
      </ul>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, toRaw } from 'vue'
import richTextEditor from '@/components/richTextEditor.vue'
import { useCreateServiceStore } from '@/store'
import type { ServiceDTO } from '@/api/service/dto'
import { ElMessage, type UploadFile } from 'element-plus'
import { serviceSaveServiceGoods, ossDeleteFiles } from '@/api'
import { responseUnwrapper } from '@/utils'
import imageCropperUpload from '@/components/imageCropperUpload.vue'

const emits = defineEmits(['handleNextStep', 'hasChanged'])
const createServiceStore = useCreateServiceStore()

const toRemoveUrls: string[] = []
const handleImageDelete = (uploadFile: UploadFile) => {
  if (uploadFile.url) {
    if (createServiceStore.serviceGoodsId) {
      const fileName = uploadFile.url.replace(import.meta.env.VITE_APP_OSS_URL, '')
      if (fileName) {
        toRemoveUrls.push(fileName)
        // ossDeleteFile(fileName)
      }
    } else {
      ossDeleteFiles([uploadFile.url])
    }
  }
}

const images = ref([...createServiceStore.description.images])
const rickTextEditorRef = ref()
const description = ref(createServiceStore.description.description)
const save = () => {
  if (description.value === '') {
    ElMessage.warning('请填写商品详情')
    return
  } else if (rickTextEditorRef.value.editorPureText.length < 50) {
    ElMessage.warning('商品详情至少需要 50 字')
    console.log(rickTextEditorRef.value.editorPureText.length)
    return
  } else if (images.value.length === 0) {
    ElMessage.warning('请上传商品主图')
    return
  }
  createServiceStore.setDescription({
    description: description.value,
    images: images.value
  })
  const { title, courseCategoryId, searchTags, businessType } = createServiceStore.basicInfo
  const servicePricePackage = createServiceStore.pricePackage
  const payload: ServiceDTO = {
    title: title,
    courseCategoryId: courseCategoryId,
    searchTags: searchTags,
    businessType: businessType,
    pricePackage: toRaw(servicePricePackage),
    description: description.value,
    images: images.value
  }
  // 查看是不是修改
  if (createServiceStore.serviceGoodsId) {
    // 修改
    payload.id = createServiceStore.serviceGoodsId
    console.log(payload)
    serviceSaveServiceGoods(payload).then((res) => {
      const serviceGoodsId = responseUnwrapper(res)
      if (serviceGoodsId) {
        emits('handleNextStep', 3)
      }
    })
    // 如果有删除的图片，删除
    if (toRemoveUrls.length > 0) {
      ossDeleteFiles(toRemoveUrls)
    }
  } else {
    // 新增
    serviceSaveServiceGoods(payload).then((res) => {
      const serviceGoodsId = responseUnwrapper(res)
      if (serviceGoodsId) {
        createServiceStore.setServiceGoodsId(serviceGoodsId)
        emits('handleNextStep', 3)
      }
    })
  }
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

ul li {
  margin: 20px 0;
}
</style>
