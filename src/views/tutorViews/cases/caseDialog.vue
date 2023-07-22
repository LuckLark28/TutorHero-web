<template>
  <div>
    <el-dialog
      :model-value="true"
      :title="mode === 'add' ? '新增案例' : '修改案例'"
      width="40%"
      center
      @close="handleCloseDialog"
    >
      <el-form label-width="100px" size="large" :model="form" :rules="rules" ref="formRef">
        <el-form-item label="业务类型" prop="businessType">
          <el-select v-model="form.businessType" class="form-input" :disabled="mode === 'edit'">
            <el-option v-for="item in BUSINESS_TYPE.slice(1)" :key="item" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="案例描述" prop="description">
          <el-input type="textarea" v-model="form.description" show-word-limit maxlength="1000" :rows="3" />
        </el-form-item>
        <el-form-item label="案例图片" prop="files">
          <imgUploader :max-count="4" v-model:model-value="form.files" :handle-delete="imageDelete" />
        </el-form-item>
        <el-form-item label="相关院校" prop="universityId">
          <universityInput v-model="form.universityId" class="form-input" :placeholder="'请输入相关院校'" />
        </el-form-item>
        <el-form-item label="专业类型" prop="courseCategoryId">
          <courseCategoryCascader v-model="form.courseCategoryId" class="form-input" />
        </el-form-item>
        <el-form-item label="申请年份" prop="lot" required v-if="form.businessType === SERVICE_TYPE_NUMBER_MAP['留学申请']">
          <el-select v-model="form.lot">
            <el-option v-for="item in yearOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button size="large" type="primary" @click="handlePublishCase">立即发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, type PropType } from 'vue';
import imgUploader from '@/components/imgUploader.vue';
import { BUSINESS_TYPE, SERVICE_TYPE_NUMBER_MAP } from '@/constants'
import universityInput from '@/views/customerViews/components/universityInput.vue';
import courseCategoryCascader from '@/views/customerViews/components/courseCategoryCascader.vue';
import moment from 'moment';
import { ElMessage, type UploadFile } from 'element-plus';
import { ossDeleteFiles, caseCreateNew, caseUpdate } from '@/api'
import type { OrderCaseDTO } from '@/api/university/dto';
import { responseUnwrapper } from '@/utils';
import type { Case } from '@/model';
import { useCaseManageStore } from '@/store';

const props = defineProps({
  mode: {
    type: String,
    required: true
  },
  currentRowData: {
    type: Object as PropType<Case>,
    default: () => ({})
  }
})

const emits = defineEmits(['closeDialog']);

const handleCloseDialog = () => {
  emits('closeDialog');
};

interface CaseForm {
  businessType: number | undefined;
  description: string;
  files: string[];
  universityId: string;
  courseCategoryId: string[];
  lot: string;
}

const form = ref<CaseForm>({
  businessType: undefined,
  description: '',
  files: [],
  universityId: '',
  courseCategoryId: [],
  lot: ''
})
if (props.mode === 'edit') {
  form.value = {
    businessType: props.currentRowData.businessType,
    description: props.currentRowData.description,
    files: props.currentRowData.files,
    universityId: props.currentRowData.universityBasicInfo.id,
    courseCategoryId: [props.currentRowData.courseCategory.parentId, props.currentRowData.courseCategory.id],
    lot: props.currentRowData.lot
  }
}
const rules = ref({
  businessType: [
    { required: true, message: '请选择业务类型', trigger: 'change' }
  ],
  description: [
    { min: 20, required: true, message: '请填写案例描述, 最少20字～', trigger: 'blur' }
  ],
  files: [
    { required: true, message: '请上传案例图片', trigger: 'blur' }
  ],
  universityId: [
    { required: true, message: '请选择相关院校', trigger: 'change' }
  ],
  courseCategoryId: [
    { required: true, message: '请选择专业类型', trigger: 'blur' }
  ],
})
const formRef = ref()

const toRemoveFiles = ref<UploadFile[]>([])
const imageDelete = (uploadFile: UploadFile) => {
  if (props.mode === 'add') {
    if (uploadFile.url) {
      const fileName = uploadFile.url.replace(import.meta.env.VITE_APP_OSS_URL, '')
      if (fileName) {
        ossDeleteFiles([fileName])
      }
    }
  } else if (props.mode === 'edit') {
    toRemoveFiles.value.push(uploadFile)
  }
}

const caseManageStore = useCaseManageStore()
const handlePublishCase = () => {
  if (formRef.value) {
    formRef.value.validate((valid) => {
      if (valid) {
        const payload: OrderCaseDTO = {
          ...form.value,
          businessType: form.value.businessType!,
          courseCategoryId: form.value.courseCategoryId[form.value.courseCategoryId.length - 1]
        }
        if (props.mode === 'add') {
          caseCreateNew(payload).then(res => {
            const data = responseUnwrapper(res)
            if (data) {
              ElMessage.success('发布成功！')
              caseManageStore.loadTableData({})
              emits('closeDialog')
            }
          })
        } else {
          payload.id = props.currentRowData.id
          caseUpdate(payload).then(res => {
            const data = responseUnwrapper(res)
            if (data) {
              if (toRemoveFiles.value.length > 0) {
                ossDeleteFiles(toRemoveFiles.value.map(item => item.url!.replace(import.meta.env.VITE_APP_OSS_URL, '')))
              }
              ElMessage.success('发布成功！')
              caseManageStore.loadTableData({})
              emits('closeDialog')
            }
          })
        }
      }
    })
  }
}

const yearOptions: number[] = []
const currentYear = moment().year()
for (let index = currentYear - 5; index < currentYear + 2; index++) {
  yearOptions.push(index)
}

</script>

<style scoped lang="less">
.form-input {
  width: 20rem;
}

:deep(.el-dialog) {
  border-radius: 20px;
}
</style>
