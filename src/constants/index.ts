import type { BreadScrumb } from '@/model'

export * from './serviceGoods'

export * from './tutor'
// export const routeNameMap = (route: string): string => {
//   switch (route) {
//     case 'homework':
//       return '作业辅导'
//     case 'tutorial':
//       return '课程辅导'
//     case 'application':
//       return '留学申请'
//     default:
//       return '留学申请'
//   }
// }

// export const routeToScrumb = (route: string): BreadScrumb[] => {
//   const routeSplit = route.split('/')

//   const scrumb = routeSplit.slice(1, routeSplit.length).map((item) => {
//     switch (item) {
//       case 'homework':
//         return {
//           name: '作业辅导',
//           path: '/homework'
//         }
//       case 'tutorial':
//         return {
//           name: '课程辅导',
//           path: '/tutorial'
//         }
//       case 'application':
//         return {
//           name: '留学申请',
//           path: '/application'
//         }
//       default:
//         return {
//           name: '留学申请',
//           path: '/application'
//         }
//     }
//   })
//   return scrumb
// }
