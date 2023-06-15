<template>
  <div>
    <div>
      <span class="title">商品主图</span>
    </div>
    <p>图片 宽高比 为 9:5, 第一张主图尤其重要噢～</p>
    <imageCropperUpload
      :max-count="5"
      v-model="images"
      ref="imageRef"
      :handle-delete="handleImageDelete"
    />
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
    <el-dialog v-model="dialogVisible" title="商品详情示例" width="700px" center>
      <div v-html="descriptionDemo" />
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
    console.log(payload);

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
let descriptionDemo = ''
if (createServiceStore.basicInfo.businessType === '留学申请') {
  descriptionDemo = `<h2>服务流程:</h2>
      <p>1. 首先我会跟您做一小时的头脑风暴，主要深度挖掘您的经历，背景等所有跟申请有关的材料</p>
      <p>2. 然后我才会开始写您的个人陈述（Personal Statement）</p>
      <p>3. 初稿完成后，会及时发给您，通过您的反馈我们会再次进行沟通，然后进行修改和完善</p>
      <h2>服务优势</h2>
      <p>1. 头脑风暴，根据您的个人经历，定制化撰写，不存在千篇一律的文书</p>
      <p>2. 可以针对美国大学申请的要求和标准进行个性化定制</p>
      <p>3. 提供独特的故事叙述和关键信息的突出，以增加申请的竞争力</p>
      <h2>关于我自己</h2>
      <ul>
        <li>哥大商学院本科 honor degree</li>
        <li>熟悉美本美硕申请</li>
        <li>托福117，GRE337，英语语言堪比母语</li>
        <li>曾帮助学生申请到UCSD、Cornell、Chicago等美国TOP30名校</li>
      </ul>`
} else if (createServiceStore.basicInfo.businessType === '作业辅导') {
  descriptionDemo = `<h2>服务流程:</h2>
      <p>1. 成交之前确定需要辅导的课程大概内容以及大概的课时方案</p>
      <p>2. 可以试听一小时，试听课不讲习题/作业，需要提前 2 - 3 天给我发需要讲的东西，我提前备课</p>
      <p>3. 课程中我更注重交互，因为是一对一，我讲的时候不懂请一定要打断我，同时我也会给你不定时给你抛问题，看你有没有理解</p>
      <p>4. 课后我可能会布置一些习题，需要在下一节课至少前 1 天给到我</p>
      <p>5. 课后作业讲解，如果问题比较大，我会占用课时时间，如果是小问题，我简单回复就 pass 的话，不占用课时时间</p>
      <h2>服务优势</h2>
      <p>1. 100% 1 对 1 的定制化备课，你的课程内容我也会学（如果有内容我不熟悉）</p>
      <p>2. 交互性强，确保你懂，再往下讲，而且会要求你有一定的举一反三</p>
      <p>3. 如果包整个学期的某一个课程辅导，我可以附带讲解课程的作业和最后的 past paper</p>
      <p>4. 我的课程主要根据学校课内的上课节奏，希望功夫花在平时，而不是最后临时抱佛脚。(临时抱佛脚我收费贵)</p>
      <h2>关于我自己</h2>
      <ul>
        <li>哥大计算机硕士，大学绩点 3.9</li>
        <li>阿里、腾讯、华为 offer holder</li>
        <li>对知识理解深入浅出，代码能力强。</li>
      </ul>`
} else if (createServiceStore.basicInfo.businessType === '课程辅导') {
  descriptionDemo = `<h2>服务流程:</h2>
      <p>1. 成交之前确定需要辅导的课程大概内容以及大概的课时方案</p>
      <p>2. 可以试听一小时，试听课不讲习题/作业，需要提前 2 - 3 天给我发需要讲的东西，我提前备课</p>
      <p>3. 课程中我更注重交互，因为是一对一，我讲的时候不懂请一定要打断我，同时我也会给你不定时给你抛问题，看你有没有理解</p>
      <p>4. 课后我可能会布置一些习题，需要在下一节课至少前 1 天给到我</p>
      <p>5. 课后作业讲解，如果问题比较大，我会占用课时时间，如果是小问题，我简单回复就 pass 的话，不占用课时时间</p>
      <h2>服务优势</h2>
      <p>1. 100% 1 对 1 的定制化备课，你的课程内容我也会学（如果有内容我不熟悉）</p>
      <p>2. 交互性强，确保你懂，再往下讲，而且会要求你有一定的举一反三</p>
      <p>3. 如果包整个学期的某一个课程辅导，我可以附带讲解课程的作业和最后的 past paper</p>
      <p>4. 我的课程主要根据学校课内的上课节奏，希望功夫花在平时，而不是最后临时抱佛脚。(临时抱佛脚我收费贵)</p>
      <h2>关于我自己</h2>
      <ul>
        <li>哥大计算机硕士，大学绩点 3.9</li>
        <li>阿里、腾讯、华为 offer holder</li>
        <li>对知识理解深入浅出，代码能力强。</li>
      </ul>`
}
</script>

<style scoped lang="less">
.title {
  font-size: 1.3rem;
  font-weight: bold;
  margin-right: 1rem;
}

ul li {
  margin: 10px 0;
}
</style>
