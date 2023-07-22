<template>
  <div>
    <el-select
      size="large"
      style="width: 100%"
      v-model="input"
      filterable
      remote
      reserve-keyword
      :remote-method="remoteMethod"
      :loading="universityLoading"
      :placeholder="placeholder"
    >
      <el-option
        v-for="(item, index) in universityOptions"
        :key="index"
        :value="item.id"
        :label="item.chineseName"
      />
    </el-select>
  </div>
</template>

<script setup lang="ts">
import type { UniversityBasicInfo } from '@/model';
import { ref, watch } from 'vue';
import { universityGetAllUniversityList } from '@/api'
import { responseUnwrapper } from '@/utils';

const emits = defineEmits(['update:modelValue']);

const props = defineProps({
  modelValue: {
    type: String,
    required: true
  },
  placeholder: {
    type: String,
    default: '请输入您的学校'
  }
})

const input = ref(props.modelValue)

watch(input, (val) => {
  emits('update:modelValue', val)
})

// university 相关
const universityOptions = ref<UniversityBasicInfo[]>([])
const universityLoading = ref(false)
const remoteMethod = (query: string) => {
  if (query) {
    universityLoading.value = true
    universityGetAllUniversityList(query).then((res) => {
      universityOptions.value = responseUnwrapper(res) ?? []
      universityLoading.value = false
    })
  } else {
    universityOptions.value = []
  }
}

universityGetAllUniversityList('').then((res) => {
  universityOptions.value = responseUnwrapper(res) ?? []
  universityLoading.value = false
})

</script>

<style scoped lang="less">

</style>
