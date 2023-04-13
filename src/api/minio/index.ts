import { HTTPRequest } from '../request'
import type { ResponseWrapper } from '@/model'
import type { Oss } from '@/model'

const httpRequest = new HTTPRequest({})

export function minioGetUploadUrl(fileNum: number = 1): Promise<ResponseWrapper<Oss[]>> {
  return httpRequest.get({
    url: '/oss/upload-url',
    params: {
      fileNum
    }
  })
}

export function minioUploadFile(url: string, data: any): Promise<any> {
  return httpRequest.put({
    url: url,
    data: data
  })
}

export function minioDeleteFile(filePath: string): Promise<ResponseWrapper<String>> {
  return httpRequest.delete({
    url: '/oss',
    params: {
      filePath
    }
  })
}
