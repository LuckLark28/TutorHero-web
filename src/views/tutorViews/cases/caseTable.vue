<template>
  <div>
    <el-table :data="tableData">
      <el-table-column type="index" :index="tableIndexMethod" />
      <el-table-column label="创建时间" width="180px">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.timeCreated) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="详细描述" prop="description" show-overflow-tooltip width="300px" />
      <el-table-column label="业务类型" width="120px">
        <template #default="scope">
          <el-tag>{{ scope.row.businessType }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="约定交付时间" width="180px">
        <template #default="scope">
          <span>{{ tsToStr(scope.row.timeToDeliver) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="报价金额" width="140px">
        <template #default="scope">
          <span>{{ currencyStrFormat(scope.row.price) }}</span>
        </template>
      </el-table-column>
      <el-table-column label="报价场景">
        <template #default="scope">
          <el-tag :type="scope.row.demandId !== '0' ? 'warning' : 'primary'">{{
            scope.row.demandId !== '0' ? '需求报价' : '自定义报价'
          }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" fixed="right" width="180px">
        <template #default="scope">
          <el-button
            v-if="scope.row.demandId !== '0'"
            type="success"
            link
            @click="newWindowTo(`/demands/${scope.row.demandId}`)"
            >查看需求</el-button
          >
          <el-button
            v-if="scope.row.status === '已接受'"
            type="primary"
            link
            @click="handleOpenOrder(scope.row)"
            >查看订单</el-button
          >
          <el-button
            type="warning"
            link
            @click="newWindowTo(`/chatroom?with=${scope.row.targetUserId}`)"
            >联系ta</el-button
          >
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { useCustomOfferManageStore } from '@/store'
import { storeToRefs } from 'pinia'
import { currencyStrFormat, responseUnwrapper, tsToStr, newWindowTo } from '@/utils'
import type { CustomOffer } from '@/model'
import { orderGetOrderByOffer } from '@/api'

const customOfferManageStore = useCustomOfferManageStore()
const { currentPage, pageSize, tableData } = storeToRefs(customOfferManageStore)

const tableIndexMethod = (index: number) => {
  return (currentPage.value - 1) * pageSize.value + index + 1
}

const handleOpenOrder = (customOffer: CustomOffer) => {
  orderGetOrderByOffer(customOffer.id!).then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      window.open(`/order-detail/${data.id}`, '_blank')
    }
  })
}
</script>

<style scoped lang="less"></style>
