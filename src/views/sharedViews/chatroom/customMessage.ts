import { stringEllipsis, fileNameEllipsis, mapFileTypeToDefaultIcon, tsToStr } from '@/utils'
import type { Attachment, CustomOffer } from '@/model'
import { getAssetsFile } from '@/utils'
import { PRICE_PACKAGE_EXTRA_FIELD_MAP, EXTRA_FIELD_IN_NUMBER } from '@/constants'

import type { IAReceivedMessage } from '@rongcloud/imlib-next'
import { useLoginStore } from '@/store'
import * as RongIMLib from '@rongcloud/imlib-next'

const loginStore = useLoginStore()
const userInfo = loginStore.userInfo
console.log(userInfo);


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
        if (attachment.type?.startsWith('image')) {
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
  userMessage: () => {
    return ''
  },
  notifyMessage: (message) => {
    const content: CustomOffer = message.content

    if (message.expansion?.status === '0' && parseInt(content.timeToDeliver as unknown as string) + 86400 < Date.now() / 1000) {
      RongIMLib.updateMessageExpansion({'status': '2'}, message)
      message.expansion = {'status': '2'}
    }

    let extraFieldsDisplay = ""
    for (const key in content.extraFields) {
      if (PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key) && content.extraFields[key as keyof typeof content.extraFields] != 0) {
        if (EXTRA_FIELD_IN_NUMBER.indexOf(key) !== -1) {
          extraFieldsDisplay += `
            <div style="padding: .5rem 1rem 1rem 0; display: flex">
              <img style="width: 1rem; height: 1rem;" src="${getAssetsFile('globalStatic/icon-tick.svg')}" />
              <div style="margin-left: .3rem; line-height: 1rem">${content.extraFields[key as keyof typeof content.extraFields]} ${PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key)}</div>
            </div>
          `
        } else {
          extraFieldsDisplay += `
            <div style="padding: .5rem 1rem 1rem 0; display: flex">
              <img style="width: 1rem; height: 1rem;" src="${getAssetsFile('globalStatic/icon-tick.svg')}" />
              <div style="margin-left: .3rem; line-height: 1rem">${PRICE_PACKAGE_EXTRA_FIELD_MAP.get(key)}</div>
            </div>
          `
        }
      }
    }
    let buttonArea = content.targetUserId === userInfo.id ? `
    <div style="display: flex; justify-content: center; margin: 0 1rem 1rem 1rem">
      <button
        style="width: 130px; height: 40px; color: #fff; border-radius: 5px; padding: 10px 25px; font-weight: 500; cursor: pointer; position: relative; display: inline-block; box-shadow:inset 2px 2px 2px 0px rgba(255,255,255,.5), 7px 7px 20px 0px rgba(0,0,0,.1), 4px 4px 5px 0px rgba(0,0,0,.1); border: none; background: rgba(251,33,117,1);"
        onmouseover="this.style.opacity='.7'"
        onmouseout="this.style.opacity='1'"
        onmousedown="buttonClickStyle(this)"
      >
        <span style="position: relative; display: block; width: 100%; height: 100%;">接受报价</span>
      </button>
    </div>` : `
    <div style="display: flex; justify-content: center; margin: 0 1rem 1rem 1rem">
      <button
        style="width: 130px; height: 40px; color: gray; border-radius: 5px; padding: 10px 25px; font-weight: 500; cursor: default; position: relative; display: inline-block; border: none;"
      >
        <span style="position: relative; display: block; width: 100%; height: 100%;">等待接受报价</span>
      </button>
    </div>`
    if (message.expansion?.status === '2') {
      // 已经失效
      buttonArea = `
      <div style="display: flex; justify-content: center; margin: 0 1rem 1rem 1rem">
        <button
          style="width: 130px; height: 40px; color: gray; border-radius: 5px; padding: 10px 25px; font-weight: 500; cursor: default; position: relative; display: inline-block; border: none;"
        >
          <span style="position: relative; display: block; width: 100%; height: 100%;">已过期</span>
        </button>
      </div>`
    } else if (message.expansion?.status === '1') {
      // 已经接受
      buttonArea = `
      <div style="display: flex; justify-content: center; margin: 0 1rem 1rem 1rem">
        <button
          style="width: 130px; height: 40px; color: gray; border-radius: 5px; padding: 10px 25px; font-weight: 500; cursor: default; position: relative; display: inline-block; border: none;"
        >
          <span style="position: relative; display: block; width: 100%; height: 100%;">已成交订单</span>
        </button>
      </div>`
    }


    const displayMessgae = `
    <div style="border: 1px solid lightgray;">
      <div style="padding: .5em 1rem; display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2rem; border-bottom: 1px solid lightgray;">
        <div>${content.serviceGoodsName}</div>
        <div>¥ ${content.price}</div>
      </div>
      <p style="text-align: left; color: gray; font-size: 1rem; margin: 0 0.8333em; padding: .5rem 0; min-height: 60px; border-bottom: 1px solid lightgray;">
        ${content.description}
      </p>
      <div style="margin: .5rem 1rem; border-bottom: 1px solid lightgray;">
        <div style="text-align: left; font-weight: 500; font-size: 1rem;">
          这个报价包括:
        </div>
        <div style="display: flex; margin-top: .5rem">
          <div style="padding: .5rem 1rem 0 0; text-align: left; display: flex">
            <img style="width: 1.2rem; height: 1.2rem;" src="${getAssetsFile('globalStatic/clock.svg')}" />
            <div style="margin-left: .3rem; line-height: 1.2rem; font-size: .9rem">交付时间: ${tsToStr(content.timeToDeliver)}</div>
          </div>
          <div style="padding: .5rem 1rem 0 0; text-align: left; display: flex" ${content.extraFields?.revisionTimes == 0 ? "hidden" : ""}>
            <img style="width: 1.2rem; height: 1.2rem;" src="${getAssetsFile('globalStatic/cycle.svg')}" />
            <div style="margin-left: .3rem; line-height: 1.2rem; font-size: .9rem"">修改次数: ${content.extraFields?.revisionTimes} 次</div>
          </div>
        </div>
        <div style="display: flex; margin-top: .5rem">
          ${extraFieldsDisplay}
        </div>
      </div>
      <div style="margin: 0 0.8333em; padding: 1rem 0; color: gray; font-size: .9rem;">
        这个报价有效期截止: ${tsToStr(parseInt(content.timeCreated! as unknown as string) + 86400)}
      </div>
      ${buttonArea}
    </div>`

    return `
      <div style='padding: 0.5em 0.8333em;'>
        <div style="font-size: .8rem; color: gray; margin-bottom: .5rem">
          定制化报价单
        </div>
        ${displayMessgae}
      </div>
    `
  }
}
