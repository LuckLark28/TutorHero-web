<template>
  <div style="width: 80rem; margin: 1.8rem auto;">
    <div style="display: flex; justify-content: space-between">
      <div class="header">
        {{ category.category_title }}
      </div>
      <textActionButton style="font-size: 1.2rem" type="primary" :underline="false">
        查看更多
      </textActionButton>
    </div>
    <div style="display: flex; justify-content: space-between; flex-wrap: wrap">
      <serviceGood
        v-for="(item, index) in category.services"
        :key="index"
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
    },
  },
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less">
.header {
  font-size: 2rem; font-weight: bold; margin-bottom: 20px
}
</style>
