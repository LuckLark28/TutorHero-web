<template>
  <div>
    <div>
      <h1>学历背景</h1>
      <p>完善你的学历背景</p>
    </div>
    <el-divider></el-divider>

    <el-form
      label-width="50%"
      :model="educationBackground"
      :rules="formRules"
      ref="formRef"
      class="form"
    >
      <el-form-item class="form-item" prop="name">
        <template #label>
          <el-col>
            <div class="form-item-label required">姓名</div>
            <p class="form-item-tip">
              需要填写真实姓名(隐私数据，其他用户不可见)，在给您结算账单时会核对，请正确填写～
            </p>
          </el-col>
        </template>
        <el-input class="form-item-input" size="large" v-model="educationBackground.name" />
      </el-form-item>
      <el-form-item class="form-item" required>
        <template #label>
          <el-col>
            <div class="form-item-label required">学历背景</div>
            <p class="form-item-tip">填写您的学历背景，用户会更信任你噢！</p>
            <p class="form-item-tip">
              学历证明可以是：在校学生证，毕业证，即将入学的 offer 等
            </p>
            <p class="form-item-tip">
              平台会对学历证明进行认证，要求与姓名一致，且图片清晰，内容完整
            </p>
          </el-col>
        </template>
        <!-- 已经保存的学历背景 -->
        <el-card
          v-for="(item, index) in tutorEducationBackground"
          :key="index"
          style="width: 100%; margin-bottom: 1rem"
        >
          <el-descriptions
            :title="item.degree + '-' + item.universityBasicInfo.chineseName"
            :column="1"
            border
          >
            <template #extra>
              <el-button type="danger" @click="removeTutorEducation(item.id)">移除</el-button>
            </template>
            <el-descriptions-item label="专业" label-align="center" width="50px">{{
              item.major
            }}</el-descriptions-item>
            <el-descriptions-item label="起止时间" label-align="center">
              {{
                tsToStr(item.startTime).substring(0, 7) +
                '至' +
                tsToStr(item.endTime).substring(0, 7)
              }}
            </el-descriptions-item>
            <el-descriptions-item label="学历证书" label-align="center">
              <el-image
                style="width: 100px"
                v-for="image in item.certificate"
                :src="image"
                :key="image"
              />
            </el-descriptions-item>
          </el-descriptions>
        </el-card>
        <el-button
          size="large"
          @click="showNewBackground = true"
          v-if="!showNewBackground && tutorEducationBackground.length > 0"
          >添加新的学历背景</el-button
        >

        <el-card class="sub-form" v-else>
          <el-form
            label-width="80px"
            label-position="left"
            :model="backgroundSubForm"
            :rules="subFormRules"
            ref="subFormRef"
          >
            <el-form-item label="高校" prop="universityId" class="form-item">
              <el-select
                v-model="backgroundSubForm.universityId"
                filterable
                remote
                reserve-keyword
                :remote-method="queryUniversity"
                :loading="loading"
                class="form-item-input"
                placeholder="请输入高校名称"
              >
                <el-option
                  v-for="item in universityOptions"
                  :key="item.id"
                  :label="item.chineseName + ' ( ' + item.englishName + ' ) '"
                  :value="item.id"
                >
                  <span style="float: left">{{ item.chineseName }}</span>
                  <span style="float: right; color: var(--el-text-color-secondary)">{{
                    item.englishName
                  }}</span>
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="学位" prop="degree" class="form-item">
              <el-select v-model="backgroundSubForm.degree" placeholder="请选择">
                <el-option label="本科" :value="3" />
                <el-option label="硕士" :value="2" />
                <el-option label="博士" :value="1" />
              </el-select>
            </el-form-item>
            <el-form-item label="专业方向" prop="major" class="form-item">
              <el-input v-model="backgroundSubForm.major" />
            </el-form-item>
            <el-form-item label="就读时间" prop="timeDuration" class="form-item">
              <el-date-picker
                v-model="backgroundSubForm.timeDuration"
                type="monthrange"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="毕业时间"
                :unlink-panels="true"
              />
            </el-form-item>
            <el-form-item label="学历证明" prop="certificate">
              <imgUploader v-model="backgroundSubForm.certificate" :max-count="2" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" size="large" @click="addBackground(subFormRef)"
                >添加</el-button
              >
              <el-button
                v-if="tutorEducationBackground.length > 0"
                type="warning"
                size="large"
                @click="showNewBackground = false"
                >取消</el-button
              >
            </el-form-item>
          </el-form>
        </el-card>
      </el-form-item>
      <el-form-item class="form-item" prop="abilities">
        <template #label>
          <el-col>
            <div class="form-item-label required">专业能力</div>
            <p class="form-item-tip">选择最合适的专业能力，客户会更容易找到你噢～</p>
          </el-col>
        </template>
        <div style="width: 100%; margin-bottom: 5px">
          <el-tag
            v-for="item in educationBackground.abilities"
            :key="item"
            size="large"
            style="margin: 5px"
          >
            {{ getAbilityName(item) }}
          </el-tag>
        </div>
        <br />
        <el-cascader-panel
          multiple
          v-model="educationBackground.abilities"
          :props="defaultProps"
          :options="treeData"
          @change="handleChangeAbilities"
        />
      </el-form-item>
      <div style="display: flex; justify-content: center">
        <el-button size="large" @click="lastStep()">上一步</el-button>
        <el-button type="primary" size="large" @click="save(formRef)">保存 & 下一步</el-button>
      </div>
    </el-form>
    <div style="width: 100%; height: 100px"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type {
  EducationBackgroundForm,
  TutorEducation,
  UniversityBasicInfo,
  CourseCategory
} from '@/model'
import { ElMessage, type FormRules, type FormInstance, ElMessageBox } from 'element-plus'
import {
  universityGetAllUniversityList,
  tutorGetTutorEducation,
  tutorSaveTutorEducation,
  tutorRemoveTutorEducation,
  universityGetAllCourseCategories,
  tutorSaveTutorNameAndAbilities,
  tutorGetAbilities,
  tutorGetTutorName
} from '@/api'
import { responseUnwrapper, tsToStr } from '@/utils'
import imgUploader from '@/components/imgUploader.vue'
import type { TutorEducationDTO } from '@/api/user/dto'
import { useLoginStore } from '@/store'

const emits = defineEmits(['lastStep', 'nextStep'])

const loginStore = useLoginStore()

// 表单信息
const formRef = ref<FormInstance>()
const educationBackground = reactive<{
  name: string
  abilities: string[][]
}>({
  name: '',
  abilities: []
})
const formRules = reactive<FormRules>({
  name: [
    // name 由 汉字和空格组成，长度为 2-10 个字符
    {
      pattern: /^[\u4e00-\u9fa5\s]{2,10}$/,
      message: '姓名只能由汉字和空格组成，长度为 2-10 个字符',
      trigger: 'blur'
    },
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  abilities: [{ required: true, message: '请选择至少一个专业能力', trigger: 'blur' }]
})

// 学历背景子表单
const backgroundSubForm = reactive<EducationBackgroundForm>({
  universityId: undefined,
  degree: undefined,
  major: '',
  timeDuration: [],
  certificate: []
})
const subFormRef = ref<FormInstance>()
const subFormRules = reactive<FormRules>({
  universityId: [{ required: true, message: '请选择高校', trigger: 'blur' }],
  degree: [{ required: true, message: '请选择学位', trigger: 'blur' }],
  major: [{ required: true, message: '请输入专业方向', trigger: 'blur' }],
  timeDuration: [{ required: true, message: '请选择就读时间', trigger: 'blur' }],
  certificate: [{ required: true, message: '请上传学位证书', trigger: 'blur' }]
})

const tutorEducationBackground = ref<TutorEducation[]>([])

// 加载用户已经填写的用户名
tutorGetTutorName().then((res) => {
  if (res.success) {
    const data = responseUnwrapper(res)
    if (data) {
      educationBackground.name = data
    }
  }
})
// 加载已经填写的学历背景
tutorGetTutorEducation(loginStore.userInfo.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    tutorEducationBackground.value = data
  }
})

tutorGetAbilities(loginStore.userInfo.id).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    educationBackground.abilities = data.map((item) => {
      return [item.parentId, item.id]
    })
  }
})

const removeTutorEducation = (tutorEducationId: string) => {
  ElMessageBox.confirm('此操作将删除该学历背景, 是否继续?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    tutorRemoveTutorEducation(tutorEducationId).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success('删除成功')
        tutorEducationBackground.value = tutorEducationBackground.value.filter(
          (item) => item.id !== tutorEducationId
        )
      }
    })
  })
}

// 新增学历背景
const showNewBackground = ref(false)
const addBackground = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.validate((valid) => {
    if (valid) {
      const payload: TutorEducationDTO = {
        universityId: backgroundSubForm.universityId!,
        degree: backgroundSubForm.degree!,
        major: backgroundSubForm.major,
        startTime: backgroundSubForm.timeDuration[0].getTime() / 1000,
        endTime: backgroundSubForm.timeDuration[1].getTime() / 1000,
        certificate: backgroundSubForm.certificate
      }

      tutorSaveTutorEducation(payload).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          ElMessage.success('保存成功')
          tutorEducationBackground.value.push(data)
          showNewBackground.value = false
          backgroundSubForm.universityId = undefined
          backgroundSubForm.degree = undefined
          backgroundSubForm.major = ''
          backgroundSubForm.timeDuration = []
          backgroundSubForm.certificate = []
        }
      })
    } else {
      ElMessage.error('保存失败, 请检查填写是否正确')
      return false
    }
  })
}

// 学校的下拉框远程搜索
const universityOptions = ref<UniversityBasicInfo[]>([])
const loading = ref(false)
const queryUniversity = (query: string) => {
  loading.value = true
  universityGetAllUniversityList(query).then((res) => {
    universityOptions.value = responseUnwrapper(res) ?? []
    loading.value = false
  })
}

// 专业能力多选框
const treeData = ref<CourseCategory[]>([])
universityGetAllCourseCategories().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    treeData.value = data
  }
})

const defaultProps = {
  label: 'chineseName',
  children: 'children',
  multiple: true,
  value: 'id'
}
// 最多两级目录
const getAbilityName = (id: string[]) => {
  const parent = treeData.value.find((item) => item.id === id[0])
  if (parent) {
    const child = parent.children.find((item) => item.id === id[1])
    if (child) {
      return `${parent.chineseName} > ${child.chineseName}`
    } else {
      return parent.chineseName
    }
  }
}
const handleChangeAbilities = () => {
  if (educationBackground.abilities.length > 8) {
    ElMessage.error('最多只能选择8个专业能力')
    educationBackground.abilities = educationBackground.abilities.slice(0, 8)
  }
}

const lastStep = () => {
  emits('lastStep')
}

// 最后的完成按钮
const save = (formRef: any) => {
  if (tutorEducationBackground.value.length === 0) {
    ElMessage.error('请至少填写一条学历背景, 如果已经填写，记得按「添加」保存噢～')
    return
  }
  formRef.validate((valid: boolean) => {
    if (valid) {
      const payload = {
        name: educationBackground.name,
        abilities: educationBackground.abilities.map((item) =>
          item.length > 1 ? item[1] : item[0]
        )
      }
      tutorSaveTutorNameAndAbilities(payload).then((res) => {
        const data = responseUnwrapper(res)
        if (data) {
          ElMessage.success('保存成功')
          emits('nextStep')
        }
      })
    } else {
      ElMessage.error('保存失败, 请检查填写是否正确')
      return false
    }
  })
}
</script>

<style scoped lang="less">
@import url('./form.less');
</style>
