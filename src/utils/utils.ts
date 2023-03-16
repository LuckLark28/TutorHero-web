import type { ResponseWrapper } from '@/dao'
import { ElMessage } from 'element-plus'

export function responseUnwrapper<T>(response: ResponseWrapper<T>): T | undefined {
  if (response.rc !== 0) {
    ElMessage.error(response.message)
  } else {
    return response.data
  }
}
