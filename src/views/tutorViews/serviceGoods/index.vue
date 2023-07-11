<template>
  <div>
    <div class="wrapper">
      <div style="display: flex; justify-content: right">
        <el-button size="large" type="warning" :icon="CirclePlus" @click="handleAutoCreateNew">
          自动生成商品
        </el-button>
        <el-button size="large" type="primary" :icon="CirclePlus" @click="handleCreateNew">
          新增商品
        </el-button>
      </div>
      <el-tabs v-model="serviceGoodsStatus" @tab-change="renderTableData" type="card">
        <el-tab-pane :name="SERVICE_GOODS_STATUS.ON_SALE">
          <template #label>
            <span class="custom-tabs-label">
              <span>在售中</span>
              <el-badge
                v-if="serviceGoodsCount.onSale !== 0"
                :value="serviceGoodsCount.onSale"
                class="item"
                :type="serviceGoodsStatus === SERVICE_GOODS_STATUS.ON_SALE ? 'primary' : 'info'"
              />
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane :name="SERVICE_GOODS_STATUS.AUDITING">
          <template #label>
            <span class="custom-tabs-label">
              <span>审核中</span>
              <el-badge
                v-if="serviceGoodsCount.auditing !== 0"
                :value="serviceGoodsCount.auditing"
                class="item"
                :type="serviceGoodsStatus === SERVICE_GOODS_STATUS.AUDITING ? 'primary' : 'info'"
              />
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane :name="SERVICE_GOODS_STATUS.REJECTED">
          <template #label>
            <span class="custom-tabs-label">
              <span>审核驳回</span>
              <el-badge
                v-if="serviceGoodsCount.rejected !== 0"
                :value="serviceGoodsCount.rejected"
                class="item"
                :type="serviceGoodsStatus === SERVICE_GOODS_STATUS.REJECTED ? 'primary' : 'info'"
              />
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane :name="SERVICE_GOODS_STATUS.DRAFT">
          <template #label>
            <span class="custom-tabs-label">
              <span>草稿箱</span>
              <el-badge
                v-if="serviceGoodsCount.draft !== 0"
                :value="serviceGoodsCount.draft"
                class="item"
                :type="serviceGoodsStatus === SERVICE_GOODS_STATUS.DRAFT ? 'primary' : 'info'"
              />
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane :name="SERVICE_GOODS_STATUS.VIOLATION">
          <template #label>
            <span class="custom-tabs-label">
              <span>违规商品</span>
              <el-badge
                v-if="serviceGoodsCount.violation !== 0"
                :value="serviceGoodsCount.violation"
                class="item"
                :type="serviceGoodsStatus === SERVICE_GOODS_STATUS.VIOLATION ? 'primary' : 'info'"
              />
            </span>
          </template>
        </el-tab-pane>
        <el-tab-pane :name="SERVICE_GOODS_STATUS.PAUSED">
          <template #label>
            <span class="custom-tabs-label">
              <span>暂停中</span>
              <el-badge
                v-if="serviceGoodsCount.paused !== 0"
                :value="serviceGoodsCount.paused"
                class="item"
                :type="serviceGoodsStatus === SERVICE_GOODS_STATUS.PAUSED ? 'primary' : 'info'"
              />
            </span>
          </template>
        </el-tab-pane>
      </el-tabs>
      <el-table
        :data="tableData"
        stripe
        style="width: 100%"
        max-height="800"
        size="large"
        :highlight-current-row="false"
      >
        <el-table-column type="index" width="60" />
        <el-table-column label="服务商品" width="280" align="center">
          <template #default="scope">
            <div style="display: flex; align-items: center">
              <el-image :src="scope.row.image" style="min-width: 100px; max-width: 100px" />
              <span style="margin-left: 10px">{{ stringEllipsis(scope.row.title, 25) }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column
          label="专业类别"
          :filters="courseCategoryFilters"
          :filter-method="courseCategoryFilterHandler"
          prop="courseCategoryChineseName"
        >
          <template #default="scope">
            <el-tag>{{ scope.row.courseCategoryChineseName }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column label="评价数" sortable>
          <template #default="scope">
            <span>{{ scope.row.rateCount }}</span>
          </template>
        </el-table-column>
        <el-table-column label="平均评分" sortable>
          <template #default="scope">
            <el-tag type="info">
              {{ scope.row.rateCount > 0 ? scope.row.averageRate : '暂无评分' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" fixed="right">
          <template #default="scope">
            <textActionButton @click="preview(scope.row.id)">查看</textActionButton>
            <textActionButton
              type="warning"
              @click="edit(scope.row.id)"
              v-if="scope.row.status !== SERVICE_GOODS_STATUS.AUDITING"
              >修改</textActionButton
            >
            <textActionButton
              type="danger"
              @click="pause(scope.row.id)"
              v-if="scope.row.status === SERVICE_GOODS_STATUS.ON_SALE"
            >
              暂停服务
            </textActionButton>
            <textActionButton
              type="danger"
              @click="publish(scope.row.id)"
              v-if="scope.row.status === SERVICE_GOODS_STATUS.DRAFT"
            >
              立即发布
            </textActionButton>
            <textActionButton
              type="success"
              @click="onSale(scope.row.id)"
              v-if="scope.row.status === SERVICE_GOODS_STATUS.PAUSED"
            >
              恢复上架
            </textActionButton>
            <!-- <textActionButton
              type="warning"
              @click="share(scope.row.id)"
              v-if="scope.row.status === SERVICE_GOODS_STATUS.ON_SALE"
              >分享</textActionButton
            > -->
          </template>
        </el-table-column>
      </el-table>
    </div>
    <batchPublishDialog v-if="autoGenerateDialogVisible" @close-dialog="autoGenerateDialogVisible = false; loadData()" />

  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage, ElMessageBox, type TableColumnCtx } from 'element-plus'
import type { ServiceBasicInfo } from '@/model'
import { responseUnwrapper, stringEllipsis } from '@/utils'
import {
  serviceGetSelfServiceGoods,
  servicePauseGoods,
  serviceOnSaleGoods,
  servicePublishGoods,
} from '@/api'
import textActionButton from '@/components/textActionButton.vue'
import { CirclePlus } from '@element-plus/icons-vue'
import { SERVICE_GOODS_STATUS } from '@/constants'
import batchPublishDialog from './batchPublishDialog/batchPublishDialog.vue'

const allTableData = ref<ServiceBasicInfo[]>([])
const tableData = ref<ServiceBasicInfo[]>([])
const courseCategoryFilters = ref<{ text: string; value: string }[]>([])

const serviceGoodsStatus = ref(SERVICE_GOODS_STATUS.ON_SALE)
const serviceGoodsCount = ref({
  onSale: 0,
  auditing: 0,
  rejected: 0,
  draft: 0,
  violation: 0,
  paused: 0
})

const renderTableData = () => {
  tableData.value = allTableData.value.filter((item) => item.status === serviceGoodsStatus.value)
  courseCategoryFilters.value = []
  tableData.value.forEach((e) => {
    if (courseCategoryFilters.value.find((f) => f.value === e.courseCategoryChineseName)) {
      return
    }
    courseCategoryFilters.value.push({
      text: e.courseCategoryChineseName,
      value: e.courseCategoryChineseName
    })
  })
}

const courseCategoryFilterHandler = (
  value: string,
  row: ServiceBasicInfo,
  column: TableColumnCtx<ServiceBasicInfo>
) => {
  const property = column['property']
  return row[property as keyof ServiceBasicInfo] === value
}

const preview = (id: string) => {
  window.open('/service/' + id, '_blank')
}

const edit = (id: string) => {
  window.open('/tutor/publish-service?id=' + id, '_blank')
}

const pause = (id: string) => {
  ElMessageBox.confirm('确定暂停该服务商品吗？暂停后客户将不能访问到该商品', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    servicePauseGoods(id).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success(data)
        loadData()
      }
    })
  })
}

const publish = (id: string) => {
  ElMessageBox.confirm('确定发布该服务商品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    servicePublishGoods(id).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success('发布成功！审核通过之后，客户就可以看到您的商品啦～')
        loadData()
      }
    })
  })
}

const onSale = (id: string) => {
  ElMessageBox.confirm('确定恢复上架该服务商品吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    serviceOnSaleGoods(id).then((res) => {
      const data = responseUnwrapper(res)
      if (data) {
        ElMessage.success(data)
        loadData()
      }
    })
  })
}

const share = (id: string) => {
  console.log(id)
}

const handleCreateNew = () => {
  window.open('/tutor/publish-service', '_blank')
}

const autoGenerateDialogVisible = ref(false)
const handleAutoCreateNew = () => {
  autoGenerateDialogVisible.value = true
}

const resetAll = () => {
  serviceGoodsCount.value = {
    onSale: 0,
    auditing: 0,
    rejected: 0,
    draft: 0,
    violation: 0,
    paused: 0
  }
}

const loadData = () => {
  resetAll()
  serviceGetSelfServiceGoods().then((res) => {
    const data = responseUnwrapper(res)
    if (data) {
      allTableData.value = data
      renderTableData()
      data.forEach((e) => {
        switch (e.status) {
          case 0:
            serviceGoodsCount.value.draft++
            break
          case 1:
            serviceGoodsCount.value.auditing++
            break
          case 2:
            serviceGoodsCount.value.onSale++
            break
          case 3:
            serviceGoodsCount.value.rejected++
            break
          case 4:
            serviceGoodsCount.value.violation++
            break
          case 5:
            serviceGoodsCount.value.paused++
            break
        }
      })
    }
  })
}

loadData()
</script>

<style scoped lang="less">
.wrapper {
  width: 80%;
  margin: 0 auto;
  margin-top: 1rem;
}
:deep(.el-tabs__item) {
  font-size: 1.2rem;
}
</style>
./batchPublishDialog/batchPublishDialog.vue
