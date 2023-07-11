import { getOssFile } from "@/utils";

export const serviceGoodsTemplate: {
  template: string
  required: string[]
  businessType?: number
  courseCategoryId?: number
}[] = [{
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
      <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/1.jpg')}"></img>
      <div style="position: relative; color: white; font-weight: bold; padding: 30px 0 0; z-index: 999;">{subtitle}</div>
      <div style="position: relative; color: white; margin: 15px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
    </div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
      <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/2.jpg')}" />
      <div style="position: relative; color: white; font-weight: bold; padding: 30px 0 0; z-index: 999;">{subtitle}</div>
      <div style="position: relative; color: white; margin: 25px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
    </div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
      <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/3.jpg')}" />
      <div style="position: relative; color: white; padding: 50px 0 20px; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
      <div style="position: relative; color: black; font-weight: bold; padding: 0; z-index: 999;">{subtitle}</div>
    </div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
      <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/4.jpg')}" />
      <div style="position: relative; color: white; padding: 50px 0 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
      <div style="position: relative; color: white; font-weight: bold; padding: 20px 0 0; z-index: 999;">{subtitle}</div>
    </div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
      <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/5.jpg')}" />
      <div style="position: relative; color: white; font-weight: bold; padding: 50px 0 0; z-index: 999;">{subtitle}</div>
      <div style="position: relative; color: white; margin: 15px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
    </div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
      <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/6.jpg')}" />
      <div style="position: relative; color: white; font-weight: bold; padding: 40px 0 0 80px; z-index: 999;">{subtitle}</div>
      <div style="position: relative; color: white; margin: 15px 0 0 80px; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
    </div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
      <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/7.jpg')}" />
      <div style="position: relative; color: white; font-weight: bold; padding: 30px 0 0; z-index: 999;">{subtitle}</div>
      <div style="position: relative; color: white; margin: 25px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
    </div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/8.jpg')}" />
  <div style="position: relative; color: white; padding: 45px 0 20px 20px; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
  <div style="position: relative; color: white; font-weight: bold; margin: 10px 0 0 20px; z-index: 999;">{subtitle}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/9.jpg')}" />
  <div style="position: relative; color: white; font-weight: bold; padding: 30px 0 0; z-index: 999;">{subtitle}</div>
  <div style="position: relative; color: white; margin: 15px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/10.jpg')}" />
  <div style="position: relative; color: white; font-weight: bold; padding: 40px 0 0; z-index: 999;">{subtitle}</div>
  <div style="position: relative; color: white; margin: 20px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/11.jpg')}" />
  <div style="position: relative; color: white; font-weight: bold; padding: 40px 0 0; z-index: 999;">{subtitle}</div>
  <div style="position: relative; color: var(--el-bg-color-page); margin: 15px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/12.jpg')}" />
  <div style="position: relative; color: white; padding: 50px 0 0 20px; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
  <div style="position: relative; color: black; font-weight: bold; padding: 22px 0 0 70px; z-index: 999;">{subtitle}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/13.jpg')}" />
  <div style="position: relative; color: white; font-weight: bold; padding: 30px 0 0; z-index: 999;">{subtitle}</div>
  <div style="position: relative; color: white; padding: 25px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/14.jpg')}" />
  <div style="position: relative; color: white; font-weight: bold; padding: 30px 0 0 40px; z-index: 999;">{subtitle}</div>
  <div style="position: relative; color: white; margin: 25px 0 0 40px; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/15.jpg')}" />
  <div style="position: relative; color: white; padding: 25px 0 0 80px; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
  <div style="position: relative; color: white; font-weight: bold; margin: 20px 0 0 100px; z-index: 999;">{subtitle}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/16.jpg')}" />
  <div style="position: relative; color: black; padding: 55px 0 0 20px; font-weight: bold; font-size: 1.4rem; z-index: 999;">{title}</div>
  <div style="position: relative; color: black; font-weight: bold; padding: 10px 0 0 20px; z-index: 999;">{subtitle}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/17.jpg')}" />
  <div style="position: relative; color: white; padding: 45px 0 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
  <div style="position: relative; color: black; font-weight: bold; padding: 24px 0 0; z-index: 999;">{subtitle}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/18.jpg')}" />
  <div style="position: relative; color: black; padding: 47px 0 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
  <div style="position: relative; color: black; font-weight: bold; padding: 25px 0 0; z-index: 999;">{subtitle}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/19.jpg')}" />
  <div style="position: relative; color: white; padding: 55px 0 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
  <div style="position: relative; color: white; font-weight: bold; padding: 20px 0 0; z-index: 999;">{subtitle}</div>
</div>`,
  required: ['title', 'subtitle']
}, {
  template: `<div id="generate-image" style="position: relative; width: 270px; line-height: 1rem; height: 150px; text-align: center;">
  <img style="position: absolute; left: 0; top: 0; width: 270px; height: 150px;" src="${getOssFile('serviceGoodsTemplate/20.jpg')}" />
  <div style="position: relative; color: black; font-weight: bold; padding: 35px 0 0; z-index: 999;">{subtitle}</div>
  <div style="position: relative; color: black; margin: 20px 0; font-weight: bold; font-size: 1.8rem; z-index: 999;">{title}</div>
</div>`,
  required: ['title', 'subtitle']
}]
