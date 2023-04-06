<template>
  <div class="our-tutor-wrapper">
    <div class="our-tutor">
      <div class="title">TutorHero Gallery</div>
      <el-row>
        <el-col :span="6" v-for="(tutor, index) in tutorList" :key="index">
          <tutorCard :tutor="tutor" />
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { getTutorGallery } from '@/service'
import type { Tutor } from '@/model'
import tutorCard from '@/views/customerViews/components/tutorCard.vue'
import { responseUnwrapper } from '@/utils'

export default defineComponent({
  name: 'TutorGallery',
  components: {
    tutorCard
  },
  setup() {
    const tutorList = ref<Tutor[]>([])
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
@import url('src/assets/styles/variables.less');
.our-tutor-wrapper {
  background-color: @--color-primary;

  .our-tutor {
    width: 80rem;
    margin: 0 auto;
    padding-bottom: 4rem;
  }

  .title {
    font-size: 2rem;
    font-weight: bold;
    text-align: center;
    padding: 2rem;
  }
}
</style>
