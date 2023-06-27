import { ElMessage } from 'element-plus'

export * from './timeUtils'
export * from './cache'
export * from './common'
export * from './file'
export * from './validatorUtils'
export * from './service'
export * from './demand'

export function developingNow() {
  ElMessage.warning('该功能正在开发中, 敬请期待！')
}
