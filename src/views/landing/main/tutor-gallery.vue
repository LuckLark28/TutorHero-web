<template>
  <div class="our-tutor">
    <h1 class="title">TutorHero Gallery</h1>
    <el-row>
      <el-col :span="6" v-for="(tutor, index) in tutorList" :key="index">
        <tutorCard :tutor="tutor" />
      </el-col>
    </el-row>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { getTutorGallery } from '@/service'
import type { TutorObject } from '@/dao'
import tutorCard from '@/components/tutorCard.vue'
import { responseUnwrapper } from '@/utils/utils'

export default defineComponent({
  name: 'TutorGallery',
  components: {
    tutorCard
  },
  setup() {
    const tutorList = ref<TutorObject[]>([])
    getTutorGallery().then((res) => {
      console.log(res)

      tutorList.value = responseUnwrapper(res) ?? []
    })

    return {
      tutorList
    }
  }
})
</script>

<style scoped lang="less">
.our-tutor {
  background-color: #e4f5eb;
  padding: 50px 15% 100px 15%;

  .title {
    text-align: center;
    margin: 40px;
  }

  .tutor-card {
    margin: 10px;
    .tutor-nickname {
      font-size: 20px;
      font-weight: bold;
    }
    .tutor-authenticated {
      font-size: 12px;
      color: orange;
    }
  }

  .rank-wrapper {
    display: flex;
    justify-content: space-between;
    .star-filled {
      width: 24px;
      vertical-align: middle;
      color: orange;
    }
    .tutor-rate {
      margin-left: 2px;
      color: orange;
      font-size: 15px;
      line-height: 20px;
    }
    .tutor-rank {
      font-size: 14px;
      color: orange;
      padding-top: 3px;
    }
  }
  .card-footer {
    display: flex;
    justify-content: space-between;
  }
}
</style>
