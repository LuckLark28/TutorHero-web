<template>
  <div>
    <el-cascader
      size="large"
      v-model="input"
      :props="defaultProps"
      :options="courseCategoryTree"
      style="width: 100%"
    />
  </div>
</template>

<script setup lang="ts">
import type { CourseCategory } from '@/model';
import { ref, watch } from 'vue';
import { universityGetAllCourseCategories } from '@/api'
import { responseUnwrapper } from '@/utils';

const emits = defineEmits(['update:modelValue']);

const props = defineProps({
  modelValue: {
    type: Array<String>,
    required: true
  }
})

const input = ref(props.modelValue)

watch(input, (val) => {
  emits('update:modelValue', val)
})

// 专业能力多选框
const courseCategoryTree = ref<CourseCategory[]>([])
universityGetAllCourseCategories().then((res) => {
  const data = responseUnwrapper(res)
  if (data) {
    courseCategoryTree.value = data
  }
})
const defaultProps = {
  label: 'chineseName',
  children: 'children',
  multiple: false,
  value: 'id'
}
</script>

<style scoped lang="less">

</style>
