import type { ResponseWrapper } from '@/model'
import currency from 'currency.js'
import { ElMessage, type UploadUserFile } from 'element-plus'
import * as pdfjsLib from 'pdfjs-dist'


export function responseUnwrapper<T>(response: ResponseWrapper<T>): T | undefined {
  if (!response.success && response.code === 'A00004') {
    ElMessage.error('登录已失效')
    localStorage.clear()
    location.reload()
  } else if (!response.success) {
    ElMessage.error(response.msg)
  } else {
    return response.data
  }
}

export function stringEllipsis(value: string, wordCount: number): string {
  if (!value) return ''
  if (value.length > wordCount) {
    return value.slice(0, wordCount) + '...'
  }
  return value
}

export function getGBStringLen(value: string) {
  let len: number, code: number
  if (value == null || value == '') return 0
  len = value.length
  for (let i = 0; i < value.length; i++) {
    code = value.charCodeAt(i)
    if (code > 255) len++
  }
  return len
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

export function currencyStrFormat(value: string, symbol: string = '¥ ') {
  return currency(value, { symbol }).format()
}

export function currencyFormat(value: currency, symbol: string = '¥ ') {
  return value.format({ symbol })
}

export const newWindowTo = (url: string) => {
  window.open(url, '_blank')
}

export function getRandomArrayElements<E>(arr: E[], count: number) {
  const shuffled = JSON.parse(JSON.stringify(arr)).slice(0)
  let i = arr.length
  const min = i - count
  let temp: E
  let index: number
  while (i-- > min) {
      index = Math.floor((i + 1) * Math.random());
      temp = shuffled[index];
      shuffled[index] = shuffled[i];
      shuffled[i] = temp;
  }
  return shuffled.slice(min);
}

export function renderPdf(url: string) {
  pdfjsLib.getDocument(url).promise.then((pdf) => {
    pdf.getPage(1).then((page) => {
      const pdfFirstPage = page
      const viewport = pdfFirstPage.getViewport({ scale: 0.5 })
      const canvas = document.getElementById(url)?.childNodes[0] as HTMLCanvasElement
      canvas.width = viewport.width
      canvas.height = viewport.height
      const context = canvas.getContext('2d') as CanvasRenderingContext2D
      page.render({
        canvasContext: context,
        viewport
      }).promise
    })
  })
}
