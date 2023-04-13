<template>
  <div>
    <el-steps :space="0" :active="stepActive" simple>
      <el-step
        v-for="(title, index) in stepTitles"
        :key="index"
        :title="title"
        :status="stepActive === index ? 'process' : maxActive > index ? 'success' : 'wait'"
        @click.enter="stepClick(index)"
        class="step-class"
      />
    </el-steps>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus';
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: {
    type: Number,
    required: true
  },
  stepTitles: {
    type: Array<String>,
    required: true
  },
  freeze: {
    type: Boolean,
    default() {
      return false
    }
  }
})

const emits = defineEmits(['update:modelValue'])

const stepActive = ref(0)
const maxActive = ref(0)

const stepClick = (step: number) => {
  if (props.freeze) {
    ElMessage.warning('有修改还未保存，无法跳转！')
    return
  }
  if (maxActive.value > step) {
    stepActive.value = step
    emits('update:modelValue', stepActive.value)
  }
}

watch(
  () => props.modelValue,
  (val) => {
    if (maxActive.value < val) {
      maxActive.value = val
    }
    stepActive.value = val
  }
)
</script>

<style scoped lang="less">
.step-class {
  cursor: pointer;
}
</style>
