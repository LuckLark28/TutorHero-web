<template>
  <el-link
    :type="type"
    :disabled="disabled"
    :underline="underline"
    :class="{ 'text-action-button': true, [color]: true }"
    :style="{ 'font-size': size }"
    @click="$emit('click')"
  >
    <slot></slot>
  </el-link>
</template>
<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'TextActionButton',
  props: {
    type: {
      default: function () {
        return 'primary'
      },
      type: String
    },
    underline: {
      default: function () {
        return true
      },
      type: Boolean
    },
    disabled: {
      default: function () {
        return false
      },
      type: Boolean
    },
    color: {
      default: function () {
        return 'green'
      },
      type: String
    },
    size: {
      default: function () {
        return '12px'
      },
      type: String
    }
  },
  setup() {
    return {}
  }
})
</script>
<style scoped lang="less">
.text-action-button {
  &.el-link {
    font-size: 12px;
    padding: 0 4px;
  }
  &.gray {
    &.el-link {
      color: #c0c4cc;
    }
  }
}
</style>
