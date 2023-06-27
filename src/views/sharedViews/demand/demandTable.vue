<template>
  <div>
    <el-table :data="tableData" :row-class-name="tableRowClassName">
      <el-table-column type="index" :index="tableIndexMethod" />
      <el-table-column label="创建时间" width="180">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.timeCreated) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="业务类型">
        <template #default="scope">
          <el-tag :type="businessTagType(scope.row.businessType)">{{ scope.row.businessType }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="专业方向">
        <template #default="scope">
          <el-tag>{{ scope.row.ability && scope.row.ability.chineseName }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="需求描述" prop="description" show-overflow-tooltip></el-table-column>
      <el-table-column label="期望交付时间" width="180">
        <template #default="scope">
          <el-tag type="info" v-if="Number(scope.row.deadline) === 0">没有期望</el-tag>
          <span v-else>{{ tsToStr(scope.row.deadline) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="预算" width="150">
        <template #default="scope">
          <el-tag type="info" v-if="Number(scope.row.budget) === 0">没有预算</el-tag>
          <span v-else>{{ currencyStrFormat(scope.row.budget) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right">
        <template #default="scope">
          <el-button link type="success" size="small" @click="newWindowTo(scope.row.id)">
            查看详情
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <div style="display: flex; justify-content: right; margin-top: 1rem">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[15, 30, 50]"
        small
        background
        layout="total, sizes, prev, pager, next"
        :total="total"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropType } from 'vue'
import { storeToRefs } from 'pinia';
import type { Store } from 'pinia'
import { currencyStrFormat, tsToStr } from '@/utils';
import type { Demand } from '@/model';

const props = defineProps({
  storeObject: {
    type: Object as PropType<Store<string, {
      tableData: Demand[]
      currentPage: number
      pageSize: number
      total: number
    }>>,
    required: true,
  },
})

const { tableData, currentPage, pageSize, total } = storeToRefs(props.storeObject)


const newWindowTo = (id: string) => {
  window.open(`/demands/${id}`, '_blank')
}

const tableIndexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
}

const businessTagType = (businessType: string) => {
  switch (businessType) {
    case '留学申请':
      return 'success'
    case '作业辅导':
      return 'warning'
    case '课程辅导':
      return 'primary'
  }
}

const tableRowClassName = ({ row }: { row: any; rowIndex: number }) => {
  const dueTs = Date.parse(row.dueDate)
  if (dueTs - Date.now() <= 86400) {
    return 'danger-row'
  } else if (dueTs - Date.now() <= 86400 * 3) {
    return 'warning-row'
  }
  return ''
}
</script>

<style scoped lang="less">

</style>
