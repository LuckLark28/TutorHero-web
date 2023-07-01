export const demandBudgetMap = (budget: string): string => {
  switch (parseInt(budget)) {
    case 499:
      return '500元以内'
    case 999:
      return '500 - 1000元'
    case 1999:
      return '1000 - 2000元'
    case 4999:
      return '2000 - 5000元'
    case 5001:
      return '5000元以上'
    default:
      return '暂无数据'
  }
}
