export function calculateTimeDifference(difference: number) {
  const day = Math.floor(difference / 86400)
  const hour = Math.floor((difference % 86400) / 3600)
  const minute = Math.floor((difference % 3600) / 60)
  const second = difference % 60
  return { day, hour, minute, second }
}

function padTo2Digits(num: number) {
  return num.toString().padStart(2, '0')
}

export function formatDate(date: Date) {
  return (
    [date.getFullYear(), padTo2Digits(date.getMonth() + 1), padTo2Digits(date.getDate())].join(
      '-'
    ) +
    ' ' +
    [
      padTo2Digits(date.getHours()),
      padTo2Digits(date.getMinutes()),
      padTo2Digits(date.getSeconds())
    ].join(':')
  )
}

export function tsToStr(ts: number) {
  // ts 单位是 s
  const date = new Date(ts * 1000)
  return formatDate(date)
}
