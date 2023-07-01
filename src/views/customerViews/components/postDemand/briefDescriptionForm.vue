<template>
  <div class="wrapper">
    <el-form
      label-width="100px"
      label-position="top"
      :rules="requestRules"
      :model="demandForm"
      ref="formRef"
    >
      <el-row :gutter="20">
        <el-col :span="10">
          <el-form-item label="需求类型" prop="businessType">
            <el-select
              size="large"
              v-model="demandForm.businessType"
              placeholder="请选择需求类型"
              style="width: 100%"
            >
              <el-option
                v-for="(item, index) in businessTypeOptions"
                :key="index"
                :label="item"
                :value="item"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="14">
          <el-form-item label="专业方向" prop="courseCategoryId">
            <el-cascader
              size="large"
              v-model="demandForm.courseCategoryId"
              :props="defaultProps"
              :options="courseCategoryTree"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="文字描述" prop="description">
        <el-input
          v-model="demandForm.description"
          :autosize="{ minRows: 4, maxRows: 8 }"
          type="textarea"
          :placeholder="descriptionPlaceholder"
          minlength="50"
          maxlength="500"
          show-word-limit
        />
      </el-form-item>
      <el-form-item label="上传相关文件">
        <el-upload
          v-model:file-list="uploadedFiles"
          action="https://up-cn-east-2.qiniup.com"
          class="upload"
          :data="uploadData"
          drag
          multiple
          :limit="5"
          :before-upload="beforeUpload"
          :on-remove="handleRemove"
          list-type="picture"
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">把文件拖进这里 或 <em>点击上传</em></div>
          <template #tip>
            <div class="el-upload__tip">
              {{ uploadPlaceholder }}
            </div>
          </template>
        </el-upload>
      </el-form-item>
      <el-row :gutter="20" v-if="demandForm.businessType && demandForm.businessType !== '留学申请'">
        <el-col :span="12">
          <el-form-item label="就读高校" prop="universityId">
            <el-select
              size="large"
              style="width: 100%"
              v-model="demandForm.universityId"
              filterable
              remote
              reserve-keyword
              :remote-method="remoteMethod"
              :loading="universityLoading"
              placeholder="请输入您的学校"
            >
              <el-option
                v-for="(item, index) in universityOptions"
                :key="index"
                :value="item.id"
                :label="item.chineseName"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="课程编号" prop="courseCode">
            <el-input
              size="large"
              v-model="demandForm.courseCode"
              placeholder="请输入课程编号, 比如 COMP2331"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <div style="display: flex; justify-content: space-around">
        <el-button size="large" type="primary" style="width: 200px" @click="nextStep">
          下一步
        </el-button>
      </div>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import {
  businessTypeOptions,
  requestRules,
  primaryCategoryDescriptionMap,
  businessTypeAttachmentTipMap
} from './form.config'
import type { UploadProps, FormInstance, UploadFile, UploadUserFile } from 'element-plus'
import { ElMessage } from 'element-plus'
import {
  universityGetAllUniversityList,
  universityGetAllCourseCategories,
  ossGetToken,
  ossDeleteFiles
} from '@/api'
import { responseUnwrapper } from '@/utils'
import type { UniversityBasicInfo, CourseCategory } from '@/model'
import { usePostDemandStore } from '@/store'
import { storeToRefs } from 'pinia'

const postDemandStore = usePostDemandStore()
const { demandForm } = storeToRefs(postDemandStore)

const uploadedFiles = reactive<UploadUserFile[]>([])

const formRef = ref<FormInstance>()

const uploadData = reactive({
  token: '',
  key: ''
})
const beforeUpload: UploadProps['beforeUpload'] = async (rawFile) => {
  if (rawFile.size / 1024 / 1024 > 200) {
    ElMessage.error('单个文件最大 200MB 噢～尝试压缩一下再上传吧～')
    return false
  }
  const data = responseUnwrapper(await ossGetToken(rawFile.name))
  if (data) {
    uploadData.token = data.token
    uploadData.key = data.key
  } else {
    ElMessage.error('上传失败，请重试')
    return false
  }
  return true
}

const handleRemove = (uploadFile: UploadFile) => {
  const fileName = uploadFile.url!.replace(import.meta.env.VITE_APP_OSS_URL, '')
  if (fileName) {
    ossDeleteFiles([fileName])
  }
}

// watch(
//   () => uploadedFiles,
//   (newValue) => {
//     demandForm.value.fileUrl = newValue.map((element: string): string => {
//       const fileNameArr = element.split('/')
//       const fileName = fileNameArr[fileNameArr.length - 1]
//       return fileName
//     })
//   },
//   { immediate: true }
// )

// university 相关
const universityOptions = ref<UniversityBasicInfo[]>([])
const universityLoading = ref(false)
const remoteMethod = (query: string) => {
  if (query) {
    universityLoading.value = true
    universityGetAllUniversityList(query).then((res) => {
      universityOptions.value = responseUnwrapper(res) ?? []
      universityLoading.value = false
    })
  } else {
    universityOptions.value = []
  }
}

const descriptionPlaceholder = ref('请详细描述一下您的学业需求')
const uploadPlaceholder = ref('别忘记上传相关文档噢～')

watch(
  () => demandForm.value.businessType,
  (newValue) => {
    if (newValue) {
      // 文字描述相关 不同的需求类型对应不同的描述
      descriptionPlaceholder.value =
        primaryCategoryDescriptionMap[newValue as keyof typeof primaryCategoryDescriptionMap]
      // 不同的需求类型对应不同的 upload 描述
      uploadPlaceholder.value =
        businessTypeAttachmentTipMap[newValue as keyof typeof primaryCategoryDescriptionMap]
    }
  },
  { immediate: true }
)

const nextStep = () => {
  if (!formRef.value) return
  formRef.value.validate((valid) => {
    if (valid) {
      uploadedFiles.forEach((e) => {
        if (e.percentage !== 100) {
          ElMessage.warning('有文件还在上传中，请等待上传完成后再进行下一步吧～')
          return
        }
      })
      postDemandStore.demandForm.fileUrl = uploadedFiles.map(
        (e) => import.meta.env.VITE_APP_OSS_URL + (e.response! as any).key
      )
      postDemandStore.currentStep = 1
    }
  })
}

// 专业能力多选框
const courseCategoryTree = ref<CourseCategory[]>([])
universityGetAllCourseCategories().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    courseCategoryTree.value = data
  }
})
const defaultProps = {
  label: 'chineseName',
  children: 'children',
  multiple: false,
  value: 'id'
}
</script>

<style scoped lang="less">
.wrapper {
  margin: 20px auto;
}
.upload {
  width: 100%;
}
</style>
