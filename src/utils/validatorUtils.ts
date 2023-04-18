export function moneyValidator(
  min: number,
  max: number,
  nullError: string = '请输入金额，必须是数字',
  rangeError: string = ''
) {
  return (rule: any, value: any, callback: any) => {
    if (value === '' || isNaN(value)) {
      callback(new Error(nullError))
    } else if (value < min || value > max) {
      if (rangeError === '') {
        callback(new Error(`金额必须在${min}~${max}之间`))
      } else {
        callback(new Error(rangeError))
      }
    } else {
      callback()
    }
  }
}

export function numberValidator(
  min: number,
  max: number,
  nullError: string = '请输入数字',
  rangeError: string = ''
) {
  return (rule: any, value: any, callback: any) => {
    if (value === '' || isNaN(value)) {
      callback(new Error(nullError))
    } else if (value < min || value > max) {
      if (rangeError === '') {
        callback(new Error(`范围必须在${min}~${max}之间`))
      } else {
        callback(new Error(rangeError))
      }
    } else {
      callback()
    }
  }
}
