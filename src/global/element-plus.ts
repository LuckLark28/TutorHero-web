import 'element-plus/theme-chalk/base.css'
import { ElButton, ElForm, ElFormItem, ElAlert } from 'element-plus'
import type { App } from 'vue'

const elementComponents = [ElButton, ElForm, ElFormItem, ElAlert]

export function registerElementPlus(app: App): void {
    for (const component of elementComponents) {
        app.component(component.name, component)
    }
}
