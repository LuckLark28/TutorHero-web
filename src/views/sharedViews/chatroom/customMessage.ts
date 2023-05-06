import { stringEllipsis, fileNameEllipsis, mapFileTypeToDefaultIcon } from '@/utils'
import type { Attachment } from '@/model'

import type { IAReceivedMessage } from '@rongcloud/imlib-next'

interface CustomMessage {
  lastMessage: (message: IAReceivedMessage) => string
  userMessage: (message: IAReceivedMessage) => string
  notifyMessage?: (message: IAReceivedMessage) => string
}

export const tChatMessage: CustomMessage = {
  lastMessage: (message) => {
    return stringEllipsis(message.content.text, 20)
  },
  userMessage: (message) => {
    const text = message.content.text
    const attachments = message.content.attachments
    let displayMessgae = ''
    if (text && text.length > 0) {
      displayMessgae += `<div>${text}</div>`
      if (attachments && attachments.length > 0) {
        displayMessgae += '<br />'
      }
    }
    if (attachments && attachments.length > 0) {
      displayMessgae += `<div style="font-size: .6rem; color: gray;">${attachments.length} 个文件</div>`
      attachments.forEach((attachment: Attachment) => {
        if (attachment.type.startsWith('image')) {
          displayMessgae += `<div style="display: inline-block; max-width: 80px; max-height: 80px; margin: 3px" onclick="imgClick('${attachment.url}')"><image style="width: 80px; cursor: pointer" src='${attachment.url}'></image></div>`
        } else {
          const icon = mapFileTypeToDefaultIcon(attachment.type)
          displayMessgae += `<div style="display: inline-block; max-width: 80px; max-height: 80px; margin: 5px" onclick="fileClick('${
            attachment.url
          }')"><image style="width: 80px; cursor: pointer" src='${icon}'></image><div style="font-size: .8rem">${fileNameEllipsis(
            attachment.name,
            8
          )}</div></div>`
        }
      })
    }
    return `
      <div style='padding: 0.5em 0.8333em;'>
        ${displayMessgae}
      </div>
    `
  }
}

export const tQuoteMessage: CustomMessage = {
  lastMessage: () => {
    return '[新的定制化报价]'
  },
  userMessage: (message) => {
    return '[新的报价信息]'
  }
}
