<template>
  <div>
    <el-dialog
      :model-value="true"
      title="新增案例"
      width="40%"
      center
      @close-dialog="handleCloseDialog"
    >
      <el-form label-width="100px" size="large" :model="form" :rules="rules">
        <el-form-item label="业务类型" prop="businessType">
          <el-select v-model="form.businessType">
            <el-option v-for="item in BUSINESS_TYPE.slice(1)" :key="item" :label="item.label" :value="item.value" />
          </el-select>
        </el-form-item>
        <el-form-item label="案例描述" prop="description">
          <el-input type="textarea" v-model="form.description" />
        </el-form-item>
        <el-form-item label="案例图片" prop="files">
          <imgUploader :max-count="5" v-model:model-value="form.files" />
        </el-form-item>
        <el-form-item label="相关院校" prop="universityId">
          <universityInput :model-value="form.universityId" />
        </el-form-item>
        <el-form-item label="专业类型" prop="courseCategoryId">
          <courseCategoryCascader :model-value="form.courseCategoryId" />
        </el-form-item>
        <el-form-item label="申请年份" prop="slot" required v-if="form.businessType === SERVICE_TYPE_NUMBER_MAP['留学申请']">
          <el-select>
            <el-option v-for="item in yearOptions" :key="item" :label="item" :value="item" />
          </el-select>
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import imgUploader from '@/components/imgUploader.vue';
import { BUSINESS_TYPE, SERVICE_TYPE_NUMBER_MAP } from '@/constants'
import universityInput from '@/views/customerViews/components/universityInput.vue';
import courseCategoryCascader from '@/views/customerViews/components/courseCategoryCascader.vue';
import moment from 'moment';

const emits = defineEmits(['closeDialog']);

const handleCloseDialog = () => {
  emits('closeDialog');
};

const form = ref({
  businessType: undefined,
  description: '',
  files: [],
  universityId: '',
  courseCategoryId: '',
  lot: ''
})
const rules = ref({
  businessType: [
    { required: true, message: '请选择业务类型', trigger: 'blur' }
  ],
  description: [
    { required: true, message: '请填写案例描述', trigger: 'blur' }
  ],
  files: [
    { required: true, message: '请上传案例图片', trigger: 'blur' }
  ],
  universityId: [
    { required: true, message: '请选择相关院校', trigger: 'blur' }
  ],
  courseCategoryId: [
    { required: true, message: '请选择专业类型', trigger: 'blur' }
  ],
})

const yearOptions: number[] = []
const currentYear = moment().year()
for (let index = currentYear - 5; index < currentYear + 2; index++) {
  yearOptions.push(index)
}

</script>

<style scoped lang="less">
:deep(.el-dialog) {
  border-radius: 20px;
}
</style>
