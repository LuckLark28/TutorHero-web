import type { ResponseWrapper } from '@/model'
import { HTTPRequest } from '../request'

const httpRequest = new HTTPRequest({})

export function notificationCreateNormalEmail(
  targetId: string,
  messageContent: string
): Promise<ResponseWrapper<string>> {
  return httpRequest.post({
    url: '/business/notification/normal',
    data: {
      targetId,
      messageContent
    }
  })
}
