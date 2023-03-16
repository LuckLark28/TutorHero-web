<template>
  <div class="wrapper">
    <el-form
      label-width="100px"
      label-position="top"
      :rules="requestRules"
      :model="requestFormModel"
      ref="formRef"
    >
      <el-row :gutter="20">
        <el-col :span="10">
          <el-form-item label="需求类型" prop="primaryCategory">
            <el-select
              size="large"
              v-model="requestFormModel.primaryCategory"
              placeholder="请选择需求类型"
              style="width: 100%"
            >
              <el-option
                v-for="(item, index) in primaryCategoryOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="14">
          <el-form-item label="专业方向" prop="majorDirection">
            <el-cascader
              size="large"
              v-model="requestFormModel.majorDirection"
              :options="majorDirectionOptions"
              :props="{ expandTrigger: 'hover' as const }"
              style="width: 100%"
              placeholder="请选择专业方向"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="文字描述" prop="demandDetail">
        <el-input
          v-model="requestFormModel.demandDetail"
          :autosize="{ minRows: 4, maxRows: 8 }"
          type="textarea"
          :placeholder="requestDescriptionPlaceholder"
          minlength="50"
          maxlength="500"
          show-word-limit
          @on-change="handleUploadChange"
        />
      </el-form-item>
      <el-form-item
        label="上传相关文件"
        :required="requestFormModel.primaryCategory === 'resume_tutorial'"
      >
        <el-upload
          v-model:file-list="requestFormModel.attachments"
          class="upload"
          drag
          action="https://run.mocky.io/v3/9d059bf9-4660-45f2-925d-ce80ad6c4d15"
          multiple
          with-credentials
          :limit="10"
          :before-upload="beforeUpload"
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
      <el-row v-if="requestFormModel.primaryCategory" :gutter="20">
        <el-col :span="12">
          <el-form-item
            label="就读高校"
            prop="universityUuid"
            v-if="
              requestFormModel.primaryCategory !== 'statement_tutorial' &&
              requestFormModel.primaryCategory !== 'resume_tutorial'
            "
          >
            <el-select
              size="large"
              style="width: 100%"
              v-model="requestFormModel.universityUuid"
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
                :value="item.university_uuid"
                :label="item.chinese_name"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item
            label="课程编号"
            prop="courseCode"
            v-if="
              requestFormModel.primaryCategory !== 'statement_tutorial' &&
              requestFormModel.primaryCategory !== 'resume_tutorial'
            "
          >
            <el-input
              size="large"
              v-model="requestFormModel.courseCode"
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

<script lang="ts">
import { defineComponent, ref, reactive, watch } from 'vue'
import {
  primaryCategoryOptions,
  majorDirectionOptions,
  requestRules,
  primaryCategoryDescriptionMap,
  primaryCategoryAttachmentTipMap
} from './form.config'
import type { UploadProps, FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import { getAllUniversityList } from '@/service'
import { responseUnwrapper } from '@/utils/utils'
import type { University } from '@/dao'
import type { BriefInformationForm } from './model'

export default defineComponent({
  name: 'BriefDescriptionForm',
  setup(_, { emit }) {
    const requestFormModel = reactive<BriefInformationForm>({
      primaryCategory: '',
      majorDirection: [],
      demandDetail: '',
      attachments: [],
      universityUuid: '',
      courseCode: ''
    })

    const formRef = ref<FormInstance>()

    // upload 相关
    const handleUploadChange: UploadProps['onChange'] = (uploadFile, uploadFiles) => {
      console.log(uploadFile, uploadFiles);
      requestFormModel.attachments = requestFormModel.attachments.slice(-3)
    }

    const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
      if (rawFile.size / 1024 / 1024 > 100) {
        ElMessage.error('Single attachment size can not exceed 100MB!')
        return false
      }
      return true
    }

    // university 相关
    const universityOptions = ref<University[]>([])
    const universityLoading = ref(false)
    const remoteMethod = (query: string) => {
      if (query) {
        universityLoading.value = true
        getAllUniversityList(query).then((res) => {
          universityOptions.value = responseUnwrapper(res) ?? []
          universityLoading.value = false
        })
      } else {
        universityOptions.value = []
      }
    }

    const requestDescriptionPlaceholder = ref('请详细描述一下您的学业需求')
    const uploadPlaceholder = ref('别忘记上传相关文档噢～')

    watch(
      () => requestFormModel.primaryCategory,
      (newValue, oldValue) => {
        if (newValue) {
          // 文字描述相关 不同的需求类型对应不同的描述
          requestDescriptionPlaceholder.value =
            primaryCategoryDescriptionMap[newValue as keyof typeof primaryCategoryDescriptionMap]
          // 不同的需求类型对应不同的 upload 描述
          uploadPlaceholder.value =
            primaryCategoryAttachmentTipMap[newValue as keyof typeof primaryCategoryDescriptionMap]
        }
      },
      { immediate: true }
    )

    const nextStep = () => {
      if (!formRef.value) return
      formRef.value.validate((valid, fields) => {
        if (!valid) {
          return
        }
        emit('saveBriefDescription', requestFormModel)
      })
    }

    return {
      requestFormModel,
      requestRules,
      requestDescriptionPlaceholder,
      majorDirectionOptions,
      primaryCategoryOptions,
      universityLoading,
      universityOptions,
      uploadPlaceholder,
      formRef,
      nextStep,
      handleUploadChange,
      beforeUpload,
      remoteMethod
    }
  }
})
</script>

<style scoped lang="less">
.wrapper {
  margin: 20px auto;
}
.upload {
  width: 100%;
}
</style>
