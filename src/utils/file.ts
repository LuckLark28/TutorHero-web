export function getFileType(fileName: string): string {
  if (fileName.endsWith('.pdf')) return 'pdf'
  else if (fileName.endsWith('.zip') || fileName.endsWith('.rar')) return 'zip/rar'
  else if (
    fileName.endsWith('.jpg') ||
    fileName.endsWith('.jpeg') ||
    fileName.endsWith('.svg') ||
    fileName.endsWith('.png') ||
    fileName.endsWith('.JPG') ||
    fileName.endsWith('.PNG')
  )
    return 'image'
  else return 'unknown'
}

export function getAssetsFile(url: string): string {
  return new URL(`../assets/${url}`, import.meta.url).href
}

export function getOssFile(url: string): string {
  return 'https://oss.tutorhero.top/static/' + url
}

export function mapFileTypeToDefaultIcon(mimeType: string): string {
  switch (mimeType) {
    case 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet':
      return getAssetsFile('globalStatic/fileType/xlsx.svg')
    case 'application/pdf':
      return getAssetsFile('globalStatic/fileType/pdf.svg')
    case 'application/zip':
    case 'application/x-zip-compressed':
      return getAssetsFile('globalStatic/fileType/zip.svg')
    case 'text/plain':
      return getAssetsFile('globalStatic/fileType/txt.svg')
    case 'application/msword':
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      return getAssetsFile('globalStatic/fileType/doc.svg')
    case 'application/vnd.ms-excel':
      return getAssetsFile('globalStatic/fileType/xls.svg')
    case 'video/mp4':
      return getAssetsFile('globalStatic/fileType/mp4.svg')
    case 'application/vnd.ms-powerpoint':
    case 'application/vnd.openxmlformats-officedocument.presentationml.presentation':
      return getAssetsFile('globalStatic/fileType/ppt.svg')
    case 'application/rar':
      return getAssetsFile('globalStatic/fileType/rar.svg')
  }
  return getAssetsFile('globalStatic/fileType/unknow.svg')
}
