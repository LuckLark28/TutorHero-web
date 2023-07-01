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
          <el-tag :type="businessTagType(scope.row.businessType)">{{
            scope.row.businessType
          }}</el-tag>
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
          <el-tag type="info" v-if="parseInt(scope.row.budget) === 0">没有预算</el-tag>
          <span v-else>{{ demandBudgetMap(scope.row.budget) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right">
        <template #default="scope">
          <el-button
            link
            type="success"
            size="small"
            @click="newWindowTo(`/demands/${scope.row.id}`)"
          >
            查看详情
          </el-button>
          <el-button
            v-if="scope.row.status === '等待支付'"
            link
            type="warning"
            size="small"
            @click="handlePayment(scope.row)"
          >
            现在发布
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
    <paymentDialog
      :demand-id="toPayDemand?.id!"
      v-if="showPaymentDialog"
      @close-dialog="handleClosePaymentDialog"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { PropType } from 'vue'
import { storeToRefs } from 'pinia'
import type { Store } from 'pinia'
import { demandBudgetMap, tsToStr, newWindowTo, responseUnwrapper } from '@/utils'
import type { Demand } from '@/model'
import paymentDialog from '@/views/customerViews/components/postDemand/paymentDialog.vue'
import { demandPublishDemand } from '@/api'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps({
  storeObject: {
    type: Object as PropType<
      Store<
        string,
        {
          tableData: Demand[]
          currentPage: number
          pageSize: number
          total: number
        }
      >
    >,
    required: true
  }
})

const { tableData, currentPage, pageSize, total } = storeToRefs(props.storeObject)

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
      return ''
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

const showPaymentDialog = ref(false)
const toPayDemand = ref<Demand>()
const handlePayment = (demand: Demand) => {
  demandPublishDemand(demand.id).then((res) => {
    const data = responseUnwrapper(res)
    if (data === true) {
      ElMessage.success('发布成功！')
      location.reload()
    } else if (data === false) {
      ElMessageBox.confirm(
        '为了保证每个同学都能收到 TutorHero 的关注，一天只可以免费发布两个需求噢～额外发布需要 20元/次',
        '发布提醒',
        {
          confirmButtonText: '还要发布',
          cancelButtonText: '明天再来',
          type: 'warning',
          appendTo: '#dialog'
        }
      )
        .then(() => {
          toPayDemand.value = demand
          showPaymentDialog.value = true
        })
        .catch(() => {})
    }
  })
}
const handleClosePaymentDialog = () => {
  showPaymentDialog.value = false
}
</script>

<style scoped lang="less"></style>
