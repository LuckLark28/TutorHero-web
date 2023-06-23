<template>
  <div>
    <el-table :data="tableData" >
      <el-table-column type="index" :index="tableIndexMethod" />
      <el-table-column label="创建时间" width="180px">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.timeCreated) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="需求详情" show-overflow-tooltip  width="200px">
        <template #default="scope">
          <span>{{ scope.row.demand.description }}</span>
        </template>
      </el-table-column>
      <el-table-column label="业务类型" width="120px">
        <template #default="scope">
          <el-tag>{{ scope.row.demand.businessType }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="专业方向" width="120px">
        <template #default="scope">
          <span>{{ scope.row.demand.ability.chineseName }}</span>
        </template>
      </el-table-column>
      <el-table-column label="期望交付时间" width="180px">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.demand.deadline) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="客户预算" width="140px">
        <template #default="scope">
          <span>{{ currencyStrFormat(scope.row.demand.budget) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="竞价金额" width="140px">
        <template #default="scope">
          <span>{{ currencyStrFormat(scope.row.biddingPrice) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="竞价内容" prop="biddingNote" show-overflow-tooltip  width="200px" />
      <el-table-column label="承诺交付时间" width="180px">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.deliveryDate) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right" width="180px">
        <template #default="scope">
          <el-button type="success" link @click="newWindowTo(`/demands/${scope.row.demand.id}`)">需求详情</el-button>
          <el-button type="primary" link @click="newWindowTo(`/chatroom?with=${scope.row.demand.userId}`)">联系ta</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useBidManageStore } from '@/store'
import { storeToRefs } from 'pinia';
import { currencyStrFormat, tsToStr } from '@/utils';

const bidManageStore = useBidManageStore()
const { currentPage, pageSize, tableData } = storeToRefs(bidManageStore)

const tableIndexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
}

const newWindowTo = (url: string) => {
  window.open(url, '_blank')
}
</script>

<style scoped lang="less">

</style>
