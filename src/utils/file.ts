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
  console.log(new URL(`../assets/${url}`, import.meta.url).href)

  return new URL(`../assets/${url}`, import.meta.url).href
}
