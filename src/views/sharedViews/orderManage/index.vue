<template>
  <div class="block-in-main">
    <el-form :model="searchForm">
      <el-row :gutter="30">
        <el-col v-bind="columnLayout">
          <el-form-item prop="status" label="订单状态">
            <el-select v-model="searchForm.status">
              <el-option v-for="option in orderStatusOptions" :key="option.label" :label="option.label" :value="option.value" />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col v-bind="columnLayout">
          <el-form-item prop="timeCreated" label="创建时间">
            <el-date-picker
              v-model="searchForm.timeCreated"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="X"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col v-bind="columnLayout">
          <el-form-item prop="timeToDeliver" label="交付时间">
            <el-date-picker
              v-model="searchForm.timeToDeliver"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="X"
            ></el-date-picker>
          </el-form-item>
        </el-col>
        <el-col v-bind="columnLayout">
          <el-form-item>
            <el-button type="primary" @click="handleFilter">筛选</el-button>
            <el-button @click="clearFilter">清空</el-button>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-divider />
    <!-- <div style="display: flex; justify-content: right;">
      <el-button v-if="$router.currentRoute.value.path.startsWith('/tutor')" type="danger">退款审核</el-button>
    </div> -->
    <orderTable ref="tableRef" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import orderTable from './orderTable.vue';
import type { OrderQueryDTO } from '@/api/order/dto'
import { useRouter } from 'vue-router';

const router = useRouter()
const isTutorView = router.currentRoute.value.path.startsWith("/tutor")

const searchForm = ref({
  timeCreated: [],
  timeToDeliver: [],
  status: isTutorView ? 1 : -1,
});

const tableRef = ref()
const handleFilter = () => {
  if (!tableRef.value) return
  const payload: OrderQueryDTO = {
    ...searchForm.value,
    status: [],
  };
  if (searchForm.value.status !== -1) {
    payload.status = [searchForm.value.status];
  } else {
    payload.status = [1, 2, 3, 4, 6]
  }
  if (searchForm.value.status === 1) {
    payload.status.push(3);
  }
  tableRef.value.handleSearch(payload)
}

const clearFilter = () => {
  searchForm.value = {
    timeCreated: [],
    timeToDeliver: [],
    status: isTutorView ? 1 : -1,
  }
  handleFilter()
}

const orderStatusOptions = [{
  label: '全部',
  value: -1,
}, {
  label: '进行中',
  value: 1,
}, {
  label: '交付待确认',
  value: 2,
}, {
  label: '已完成',
  value: 4,
}, {
  label: '已退款',
  value: 6,
}]

if (!isTutorView) {
  orderStatusOptions.splice(1, 0, {
    label: '待支付',
    value: 0,
  })
}

const columnLayout = {
  xl: 6,
  lg: 8,
  md: 12,
  sm: 24,
  xs: 24
}
</script>

<style scoped lang="less">

</style>
