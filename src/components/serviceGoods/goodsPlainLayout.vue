<template>
  <div style="padding: 20px 15%">
    <div style="display: flex; justify-content: space-between">
      <div style="font-size: 28px; font-weight: bold; margin-bottom: 20px">
        {{ category.category_title }}
      </div>
      <textActionButton style="font-size: 20px" type="primary" :underline="false">
        查看更多
      </textActionButton>
    </div>
    <div style="display: flex; justify-content: space-between; flex-wrap: wrap">
      <serviceGood
        v-for="(item, index) in category.services"
        :key="index"
        style="width: 270px"
        :serviceGood="item"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'GoodsPlainLayout',
  props: {
    category: {
      type: Object,
      required: true
    }
  },
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less"></style>
