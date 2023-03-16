<template>
  <div>
    <globalHeader />
    <subheader />
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import globalHeader from '@/components/globalHeader.vue'
import subheader from '@/components/subheader.vue'

export default defineComponent({
  name: 'TutorHelp',
  components: {
    globalHeader,
    subheader
  },
  setup() {
    return {}
  }
})
</script>

<style scoped lang="less"></style>
