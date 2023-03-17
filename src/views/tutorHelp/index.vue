<template>
  <div>
    <globalHeader />
    <subheader />
    <div style="margin:0 15%;">
      <div class="banner">

      </div>

    </div>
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

<style scoped lang="less">
.banner {
  height: 200px;
  min-height: 200px;
  width: 900px;
  min-width: 900px;
  border: solid 1px black;
}
</style>
