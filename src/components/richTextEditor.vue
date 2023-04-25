<template>
  <div style="border: 1px solid #ccc">
    <Toolbar
      style="border-bottom: 1px solid #ccc"
      :editor="editorRef"
      :defaultConfig="toolbarConfig"
      :mode="mode"
    />
    <Editor
      style="height: 500px; overflow-y: hidden"
      v-model="valueHtml"
      :defaultConfig="editorConfig"
      :mode="mode"
      @onCreated="handleCreated"
    />
    <div style="padding: 10px; display: flex; justify-content: right">
      <span>{{ editorPureText.length }} / {{ maxWords }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import '@wangeditor/editor/dist/css/style.css' // 引入 css
import { nextTick, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import type { IDomEditor } from '@wangeditor/editor'

const props = defineProps({
  modelValue: {
    type: String,
    required: true
  },
  maxWords: {
    type: Number,
    default() {
      return 10000
    }
  }
})
const emit = defineEmits(['update:modelValue'])

// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef()

// 内容 HTML
const valueHtml = ref(props.modelValue)

// 获取纯文本
const editorPureText = ref('')

watch(
  valueHtml,
  (newVal) => {
    if (editorRef.value.getText().length > props.maxWords) {
      nextTick(() => {
        valueHtml.value = props.modelValue
      })
      return
    }

    emit('update:modelValue', newVal)
    editorPureText.value = editorRef.value.getText()
  },
  {
    deep: true
  }
)

const toolbarKeys = [
  {
    key: 'group-title',
    title: '标题',
    menuKeys: ['header1', 'header2', 'header3', 'header4', 'header5']
  },
  'bold',
  'underline',
  'italic',
  'through',
  'color',
  'bgColor',
  'fontSize',
  'fontFamily',
  'clearStyle',
  '|',
  'numberedList',
  'bulletedList',
  'justifyLeft',
  'justifyCenter',
  'justifyRight',
  '|',
  'insertTable',
  '|',
  'code',
  'codeBlock',
  'divider',
  'blockquote',
  'undo',
  'redo'
]

const toolbarConfig = {
  toolbarKeys
}
const editorConfig = { placeholder: '请输入内容...' }

// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
  const editor = editorRef.value
  if (editor == null) return
  editor.destroy()
})

const handleCreated = (editor: IDomEditor) => {
  editorRef.value = editor // 记录 editor 实例，重要！
  editorPureText.value = editor.getText()
}

const mode = 'simple'

defineExpose({
  editorPureText
})
</script>

<style scoped lang="less"></style>
