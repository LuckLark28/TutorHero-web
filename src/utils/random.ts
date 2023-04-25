export function getRandomArr<T>(arr: T[], num: number): T[] {
  const _arr = arr.concat()
  let n = _arr.length
  const result = []

  // 先打乱数组
  while (n-- && num--) {
    const index = Math.floor(Math.random() * n) // 随机位置
    ;[_arr[index], _arr[n]] = [_arr[n], _arr[index]] // 交换数据
    result.push(_arr[n]) // 取出当前最后的值，即刚才交换过来的值
  }
  return result
}
