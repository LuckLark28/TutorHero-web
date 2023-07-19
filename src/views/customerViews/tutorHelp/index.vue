<template>
  <div>
    <subheader />
    <guarenteeAltet />
    <div class="block-in-main" style="width: 80%">
      <div class="banner">
        <div class="banner-title">{{ title }}</div>
        <div class="banner-subtitle">{{ subTitle }}</div>
        <el-button
          class="banner-btn"
          type="primary"
          @click="postDemandStore.showPostDemandDialog = true"
          >发布留学需求</el-button
        >
        <el-button
          class="banner-btn"
          type="warning"
          @click="officialApplicationVisible = true"
          >留学申请直通车</el-button>
      </div>
      <!-- <h1>您需要什么帮忙？</h1> -->
      <!-- <div style="display: flex; justify-content: space-between">
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/homework-help' })">
          作业帮忙
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          课程1对1
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          申请文书
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          简历修改/润色
        </el-card>
        <el-card class="category-card" @click="router.push({ path: '/tutor-help/one-to-one' })">
          艺术作品集
        </el-card>
      </div> -->
      <div class="search-bar">
        <el-space :size="40">
          <filterInputPopover
            :button-title="'申请方向'"
            :width="'400px'"
            v-if="pathParams.name === 'application'"
          >
            <template #popover-content>
              <h3 class="popover-subtitle">申请国家</h3>
              <el-checkbox-group v-model="searchForm.applicationCountry">
                <el-checkbox v-for="item in countryList" :key="item" :label="item" />
              </el-checkbox-group>
              <el-divider style="margin: 10px 0" />
              <h3 class="popover-subtitle">专业方向</h3>
              <el-cascader-panel
                multiple
                v-model="searchForm.courseCategoryId"
                :props="defaultProps"
                :options="treeData"
              />
              <!-- @change="handleChangeAbilities" -->
              <!-- <el-checkbox-group v-model="searchForm.courseCategoryId">
                <el-checkbox v-for="item in courseCategoryOptions" :key="item.id" :label="item">{{ item.chineseName }}</el-checkbox>
              </el-checkbox-group> -->
            </template>
          </filterInputPopover>
          <filterInputPopover
            :button-title="'专业方向'"
            :width="'400px'"
            v-if="pathParams.name !== 'application'"
          >
            <template #popover-content>
              <el-cascader-panel
                multiple
                v-model="searchForm.courseCategoryId"
                :props="defaultProps"
                :options="treeData"
              />
            </template>
          </filterInputPopover>

          <!-- <filterInputPopover :button-title="'Tutor'" :width="'300px'">
            <template #popover-content>
              <h3 class="popover-subtitle">TutorHero 等级</h3>
              <el-checkbox-group v-model="searchForm.tutorLevel">
                <el-checkbox v-for="item in ['金牌tutor', '银牌tutor', '铜牌tutor']" :key="item" :label="item" />
              </el-checkbox-group>
              <h3 class="popover-subtitle">语言能力</h3>
              <el-checkbox-group v-model="searchForm.languages">
                <el-checkbox v-for="item in langeageOptions" :key="item" :label="item" />
              </el-checkbox-group>
              <el-divider style="margin: 10px 0;" />
              <h3 class="popover-subtitle">所在国家/时区</h3>
              <el-checkbox-group v-model="searchForm.tutorCountry">
                <el-checkbox v-for="item in countryTimezoneList" :key="item" :label="item" />
              </el-checkbox-group>
            </template>
          </filterInputPopover> -->
          <filterInputPopover :button-title="'预算'" :width="'250px'">
            <template #popover-content>
              <el-row :gutter="10">
                <el-col :span="12">
                  <h4 class="popover-subtitle">最少:</h4>
                  <el-input placeholder="任意值" v-model="searchForm.budgetFrom">
                    <template #prefix>
                      <span>¥ </span>
                    </template>
                  </el-input>
                </el-col>
                <el-col :span="12">
                  <h4 class="popover-subtitle">最多:</h4>
                  <el-input placeholder="任意值" v-model="searchForm.budgetTo">
                    <template #prefix><span>¥ </span></template>
                  </el-input>
                </el-col>
              </el-row>
            </template>
          </filterInputPopover>
          <filterInputPopover :popover-title="'交付时间'" :button-title="'交付时间'">
            <template #popover-content>
              <el-radio-group v-model="searchForm.deliveryTime">
                <el-radio :label="1">24小时内</el-radio>
                <el-radio :label="3">3天内</el-radio>
                <el-radio :label="7">7天内</el-radio>
                <el-radio :label="0">任意时间</el-radio>
              </el-radio-group>
            </template>
          </filterInputPopover>
        </el-space>
        <div style="margin-top: 10px">
          <el-tag
            size="large"
            type="info"
            style="margin-right: 8px"
            v-for="(item, index) in searchTags"
            :key="index"
            closable
            @close="handleCloseTag(item)"
            >{{ item.tagName }}</el-tag
          >
        </div>
      </div>
      <div class="service-goods" v-loading="dataLoading" v-if="services.length > 0">
        <serviceGood
          v-for="(item, index) in services"
          :key="index"
          :serviceGood="item"
          style="margin: 2rem 2rem 0 0"
        />
      </div>
      <el-empty v-else description="暂无数据，换个搜索条件看看吧～" />
      <div style="display: flex; justify-content: end">
        <el-pagination
          background
          layout="total, prev, pager, next, jumper"
          :total="Number(total)"
          v-model:current-page="currentPage"
          :page-size="12"
          class="pagination"
        />
      </div>
    </div>
    <globalFullBanner />
    <globalFooter />
    <postDemand v-if="showPostDemandDialog" @closePostDemandDialog="showPostDemandDialog = false" />
    <staticQrCodeDialog v-if="officialApplicationVisible" @close-dialog="officialApplicationVisible = false" :image-path="getOssFile('TutorHero-申请全包服务.png')">
      <template #title>
        <h1>担心自己 DIY 把握不住？</h1>
        <h2>添加官方留学顾问，免费咨询全包服务吧～</h2>
      </template>
    </staticQrCodeDialog>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import filterInputPopover from '@/views/customerViews/components/filterInputPopover.vue'
import subheader from '@/views/customerViews/components/subheader.vue'
import globalFooter from '@/views/customerViews/components/globalFooter.vue'
import postDemand from '@/views/customerViews/components/postDemand/index.vue'
import globalFullBanner from '@/views/customerViews/components/globalFullBanner.vue'
import serviceGood from '@/views/customerViews/components/serviceGoods/serviceGood.vue'
import { courseGetCourseCategoriesByLevel, universityGetAllCourseCategories } from '@/api'
import { getOssFile, responseUnwrapper } from '@/utils'
import { useRouter } from 'vue-router'
import type { CourseCategory } from '@/model'
import { ElMessage } from 'element-plus'
import lodash from 'lodash'
import { useServiceStore, usePostDemandStore } from '@/store'
import { storeToRefs } from 'pinia'
import staticQrCodeDialog from '@/views/sharedViews/qrcodeDialog/staticQrCodeDialog.vue'
import guarenteeAltet from '../components/guarenteeAltert.vue'

const serviceStore = useServiceStore()
const { services, total } = storeToRefs(serviceStore)

const postDemandStore = usePostDemandStore()

const router = useRouter()
const pathParams = router.currentRoute.value

const businessType = pathParams.meta.businessType as number
const title = ref<string>(pathParams.meta.title as string)
const subTitle = ref<string>(pathParams.meta.subTitle as string)

const searchForm = ref({
  applicationCountry: [],
  courseCategoryId: [],
  tutorLevel: [],
  languages: [],
  tutorCountry: [],
  budgetFrom: '',
  budgetTo: '',
  deliveryTime: 0
})

Object.keys(searchForm.value).forEach((e) => {
  if (pathParams.query[e]) {
    searchForm.value[e].push(pathParams.query[e])
  }
})

const currentPage = ref(1)
watch(currentPage, () => {
  reloadTags(searchForm.value)
})

const dataLoading = ref(false)
const loadData = (query?: object) => {
  dataLoading.value = true
  serviceStore.loadData(currentPage.value, query || {}).then(() => {
    dataLoading.value = false
  })
}

const showPostDemandDialog = ref(false)
const officialApplicationVisible = ref(false)

interface TagType {
  tagName: string
  type: string
  value: any
}
const searchTags = ref<TagType[]>([])
watch(searchForm.value, (newVal) => {
  dataLoading.value = true
  lodash.debounce(() => {
    if (currentPage.value !== 1) {
      // 修改 currentPage 会自动触发 watch(currentPage)
      currentPage.value = 1
    } else {
      reloadTags(newVal)
    }
  }, 500)()
})

const reloadTags = (newVal: typeof searchForm.value) => {
  searchTags.value = []
  newVal.applicationCountry.forEach((e) => {
    const tagName = e + '申请'
    searchTags.value.push({
      tagName,
      type: 'applicationCountry',
      value: e
    })
  })
  newVal.courseCategoryId.forEach((e) => {
    const tagName = getAbilityName(e) + '专业方向'
    searchTags.value.push({
      tagName,
      type: 'courseCategoryId',
      value: e
    })
  })
  newVal.languages.forEach((e) => {
    searchTags.value.push(e)
  })
  newVal.tutorCountry.forEach((e) => {
    const tagName = '时区: ' + e
    searchTags.value.push({
      tagName,
      type: 'tutorCountry',
      value: e
    })
  })

  if (newVal.deliveryTime !== 0) {
    const tagName = (newVal.deliveryTime === 1 ? '24 小时' : newVal.deliveryTime + ' 天') + '交付'
    searchTags.value.push({
      tagName,
      type: 'deliveryTime',
      value: newVal.deliveryTime
    })
  }

  if (newVal.budgetFrom !== '' && newVal.budgetTo !== '') {
    if (Number(newVal.budgetFrom) >= Number(newVal.budgetTo)) {
      newVal.budgetTo = ''
      ElMessage.error('最少金额不能大于最多金额')
      return
    } else {
      searchTags.value.push({
        tagName: '预算最少: ' + newVal.budgetFrom,
        type: 'budgetFrom',
        value: newVal.budgetFrom
      })
      searchTags.value.push({
        tagName: '预算最多: ' + newVal.budgetTo,
        type: 'budgetTo',
        value: newVal.budgetTo
      })
    }
  } else if (newVal.budgetFrom !== '') {
    searchTags.value.push({
      tagName: '预算最少: ' + newVal.budgetFrom,
      type: 'budgetFrom',
      value: newVal.budgetFrom
    })
  } else if (newVal.budgetTo !== '') {
    searchTags.value.push({
      tagName: '预算最多: ' + newVal.budgetTo,
      type: 'budgetTo',
      value: newVal.budgetTo
    })
  }

  const payload = {
    businessType,
    ...searchForm.value,
    courseCategoryId: searchForm.value.courseCategoryId.map((e: string[]) => e[1])
  }
  loadData(payload)
}

reloadTags(searchForm.value)

const courseCategoryOptions = ref<CourseCategory[]>([])
courseGetCourseCategoriesByLevel(1).then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    courseCategoryOptions.value = data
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

const handleCloseTag = (tag: TagType) => {
  searchTags.value.splice(searchTags.value.indexOf(tag), 1)
  switch (tag.type) {
    case 'applicationCountry':
      searchForm.value.applicationCountry = searchForm.value.applicationCountry.filter(
        (e) => e !== tag.value
      )
      break
    case 'courseCategoryId':
      searchForm.value.courseCategoryId = searchForm.value.courseCategoryId.filter(
        (e) => e !== tag.value
      )
      break
    case 'tutorCountry':
      searchForm.value.tutorCountry = searchForm.value.tutorCountry.filter((e) => e !== tag.value)
      break
    case 'deliveryTime':
      searchForm.value.deliveryTime = 0
      break
    case 'budgetFrom':
      searchForm.value.budgetFrom = ''
      break
    case 'budgetTo':
      searchForm.value.budgetTo = ''
      break
    default:
      break
  }
}

// 专业能力多选框
const treeData = ref<CourseCategory[]>([])
universityGetAllCourseCategories().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    treeData.value = data
  }
})

const countryList = ['英国', '美国', '澳大利亚', '加拿大', '新西兰', '香港', '新加坡', '马来西亚']
const countryTimezoneList = [
  '中国/中国香港/新加坡',
  '英国',
  '美国',
  '澳大利亚',
  '加拿大',
  '马来西亚'
]
const langeageOptions = [
  '中文',
  '英语',
  '德语',
  '法语',
  '西班牙语',
  '意大利语',
  '日语',
  '韩语',
  '俄语',
  '其他语言'
]
</script>

<style scoped lang="less">
// .wrapper {
//   margin: 2rem auto;
// }
.banner {
  height: 20rem;
  min-width: 80%;
  border: solid 1px black;
  border-radius: 15px;
  text-align: center;
  // background: url(src/assets/home/banner.svg);

  .banner-title {
    margin-top: 5rem;
    font-size: 2rem;
    font-weight: bold;
  }

  .banner-subtitle {
    font-size: 1.7rem;
    margin-top: 1rem;
  }

  .banner-btn {
    width: 12rem;
    height: 3rem;
    margin-top: 2rem;
  }
}
.search-bar {
  margin: 1rem 0;
  .popover-subtitle {
    margin: 5px 0;
  }
}
.service-goods {
  display: flex;
  flex-wrap: wrap;
}
</style>
