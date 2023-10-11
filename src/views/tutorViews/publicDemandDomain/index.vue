<template>
  <div class="block-in-main">
    <h2>
      公域需求池
      <el-button link type="primary" @click="$router.push('/tutor/offer-manage')"
        >查看历史报价情况</el-button
      >
    </h2>
    <el-form :model="searchForm" label-width="100px">
      <el-row>
        <el-col v-bind="layoutDisplay">
          <el-form-item label="业务类型">
            <el-select v-model="searchForm.businessType">
              <el-option
                v-for="(item, index) in BUSINESS_TYPE"
                :key="index"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-bind="layoutDisplay">
          <el-form-item label="专业类别">
            <el-select v-model="searchForm.courseCategoryId">
              <el-option
                v-for="option in courseCategoryOptions"
                :key="option.id"
                :label="option.chineseName"
                :value="option.id"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-bind="layoutDisplay">
          <el-form-item label="期望交付时间">
            <el-select v-model="searchForm.expectedDeliveryTime">
              <el-option
                v-for="(item, index) in expectedDeliveryTimeOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-bind="layoutDisplay">
          <el-form-item label="预算">
            <el-select v-model="searchForm.budget">
              <el-option
                v-for="(item, index) in budgetOptions"
                :key="index"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-divider style="margin: 10px 0" />
    <demandTableVue :store-object="globalDemandStore" v-loading="loadingTable" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import demandTableVue from '@/views/sharedViews/demand/demandTable.vue'
import { useGlobalDemandStore } from '@/store'
import { storeToRefs } from 'pinia'
import { BUSINESS_TYPE } from '@/constants'
import { tutorGetSelfAbilities } from '@/api'
import type { CourseCategory } from '@/model'
import { responseUnwrapper } from '@/utils'
import type { DemandQueryDTO } from '@/api/order/dto'

const globalDemandStore = useGlobalDemandStore()
const { currentPage, pageSize } = storeToRefs(globalDemandStore)

const searchForm = ref<{
  businessType: string
  courseCategoryId: string
  expectedDeliveryTime?: number
  budget?: number[]
}>({
  businessType: '-1',
  courseCategoryId: '-1',
  expectedDeliveryTime: undefined,
  budget: undefined
})

watch(currentPage, () => {
  loadData()
})

watch(pageSize, () => {
  loadData()
})

watch(searchForm.value, () => {
  loadData()
})

const loadingTable = ref(true)
const loadData = () => {
  loadingTable.value = true
  const payload: DemandQueryDTO = {}
  if (searchForm.value.businessType === '-1') {
    payload.businessType = undefined
  } else {
    payload.businessType = searchForm.value.businessType
  }
  // if (searchForm.value.courseCategoryId === '-1') {
  //   payload.courseCategoryId = courseCategoryOptions.value
  //     .filter((e) => e.id !== '-1')
  //     .map((e) => e.id)
  // } else {
  //   payload.courseCategoryId = [searchForm.value.courseCategoryId]
  // }
  if (searchForm.value.courseCategoryId !== '-1') {
    payload.courseCategoryId = [searchForm.value.courseCategoryId]
  }
  if (searchForm.value.expectedDeliveryTime) {
    payload.deadlineFrom = Date.now() / 1000
    payload.deadlineTo = Date.now() / 1000 + searchForm.value.expectedDeliveryTime * 86400
  }
  if (searchForm.value.budget) {
    payload.budgetFrom = searchForm.value.budget[0]
    if (searchForm.value.budget[1]) {
      payload.budgetTo = searchForm.value.budget[1]
    }
  }
  globalDemandStore.loadTableData(payload).then(() => {
    loadingTable.value = false
  })
}

// 专业能力多选框
const courseCategoryOptions = ref<CourseCategory[]>([
  {
    id: '-1',
    chineseName: '全部',
    englishName: 'all',
    description: '',
    level: 0,
    parentId: '-1',
    children: []
  }
])
tutorGetSelfAbilities().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    data.forEach((e) => {
      courseCategoryOptions.value.push(e)
    })
    loadData()
  }
})

const expectedDeliveryTimeOptions = [
  {
    label: '1天内',
    value: 1
  },
  {
    label: '3天内',
    value: 3
  },
  {
    label: '7天内',
    value: 7
  },
  {
    label: '15天内',
    value: 15
  },
  {
    label: '30天内',
    value: 30
  },
  {
    label: '30天以上',
    value: 31
  }
]

const budgetOptions = [
  {
    label: '500元以内',
    value: [0, 500]
  },
  {
    label: '500 - 1000元',
    value: [500, 1000]
  },
  {
    label: '1000 - 2000元',
    value: [1000, 2000]
  },
  {
    label: '2000 - 5000元',
    value: [2000, 5000]
  },
  {
    label: '5000元以上',
    value: [5000]
  }
]

const layoutDisplay = {
  xs: 24,
  sm: 24,
  md: 12,
  lg: 8,
  xl: 6
}
</script>

<style scoped lang="less"></style>
