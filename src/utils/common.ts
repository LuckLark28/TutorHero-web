import type { ResponseWrapper } from '@/model'
import { ElMessage } from 'element-plus'
// import type { Router } from 'vue-router'
// import type { BreadScrumb } from '@/model'

export function responseUnwrapper<T>(response: ResponseWrapper<T>): T | undefined {
  if (!response.success && response.code === 'A00004') {
    ElMessage.error('登录已失效')
    localStorage.clear()
    window.location.href = '/'
  } else if (!response.success) {
    ElMessage.error(response.msg)
  } else {
    return response.data
  }
}

// export function routeToScrumb(router: Router, currentRoute: String) {
//   const breadCrumbs: BreadScrumb[] = []

//   const fromArray = currentRoute!.split('/')
//   for (let i = 1; i < fromArray.length + 1; i++) {
//     for (const e of router.getRoutes()) {
//       if (e.path === fromArray.slice(0, i).join('/')) {
//         breadCrumbs.push({
//           path: e.path,
//           title: e.meta.title as String
//         })
//         break
//       }
//     }
//   }
//   return breadCrumbs
// }

export function stringEllipsis(value: string, wordCount: number): string {
  if (!value) return ''
  if (value.length > wordCount) {
    return value.slice(0, wordCount) + '...'
  }
  return value
}

export function fileNameEllipsis(fileName: string, wordCount: number): string {
  if (!fileName) return ''
  const fileNameList = fileName.split('.')
  const fileRealName = fileNameList.slice(0, fileNameList.length - 1).join('.')
  if (fileRealName.length > wordCount) {
    const fileSuffix = fileNameList[fileNameList.length - 1]
    return (
      fileRealName.slice(0, wordCount - 3) +
      '...' +
      fileRealName.slice(fileRealName.length - 2, fileRealName.length) +
      '.' +
      fileSuffix
    )
  }
  return fileName
}

export function currencyFormat(value: string, currency: string = 'CNY') {
  return new Intl.NumberFormat('zh', {
    style: 'currency',
    currency: currency
  }).format(Number(value))
}
