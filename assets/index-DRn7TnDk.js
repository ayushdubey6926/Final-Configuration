const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/add-DZHuTM8J.js","assets/index-CYbr1d0J.js","assets/index-B1uhFcJn.css","assets/all-wallets-CGADGF7b.js","assets/arrow-bottom-circle-uuFGPDKe.js","assets/app-store-CFP0FF19.js","assets/apple-A2ABX49a.js","assets/arrow-bottom-CIqb6mpW.js","assets/arrow-left-DTM0rWqw.js","assets/arrow-right-Bdym8nmj.js","assets/arrow-top-jB-J3b6k.js","assets/bank-D-Y2yf_x.js","assets/browser-C56Z3Ffv.js","assets/card-0CINWLoD.js","assets/checkmark-DWSpfmBG.js","assets/checkmark-bold-xN1nNlEE.js","assets/chevron-bottom-BIOXIFUd.js","assets/chevron-left-CNM7mVUr.js","assets/chevron-right-DrhUFn3l.js","assets/chevron-top-D9mtKdnf.js","assets/chrome-store-CL6tsI8Z.js","assets/clock-ByAywb_I.js","assets/close-CVWj_H-f.js","assets/compass-Bx1J2SaH.js","assets/coinPlaceholder-DFzbPfMS.js","assets/copy-B_KsE7Ha.js","assets/cursor-DWFHQmRI.js","assets/cursor-transparent-DJrdD-lR.js","assets/desktop-Dg7A9ujL.js","assets/disconnect-0VIh8rsk.js","assets/discord-C4xD3su6.js","assets/etherscan-Cu8g9vGN.js","assets/extension-CQOO35n3.js","assets/external-link-D_fleKZM.js","assets/facebook-49RSfvfn.js","assets/farcaster-eYBOmW7H.js","assets/filters-D4lqaYZv.js","assets/github-B7y_VHrs.js","assets/google-C6S7coWp.js","assets/help-circle-C828cuBv.js","assets/image-BbwLa0TZ.js","assets/id-DJk4y5gg.js","assets/info-circle-CypU0Thz.js","assets/lightbulb-xHxonVuh.js","assets/mail-DP3glFY9.js","assets/mobile-euXVx_Qf.js","assets/more-fxxiZWDT.js","assets/network-placeholder-DELgw7nE.js","assets/nftPlaceholder-BIL3VqgR.js","assets/off-CwYd2coh.js","assets/play-store-CiXxKC0G.js","assets/plus-hODVV6Jn.js","assets/qr-code-IE_z5CEM.js","assets/recycle-horizontal-CizmYMXp.js","assets/refresh-DGSSNcat.js","assets/search-DHQyDrnT.js","assets/send-9eM2qJFj.js","assets/swapHorizontal-Nr1bDVX0.js","assets/swapHorizontalMedium-C8TFjuoo.js","assets/swapHorizontalBold-7s7QBbO7.js","assets/swapHorizontalRoundedBold-BcCpAI91.js","assets/swapVertical-DK4-D89-.js","assets/telegram-MvxZvIcF.js","assets/three-dots-CnWKIlRj.js","assets/twitch-BacdD8aw.js","assets/x-xaTRZ7zj.js","assets/twitterIcon-CPkWqI7x.js","assets/verify-ChqwEQOB.js","assets/verify-filled-Dp2yz4oE.js","assets/wallet-BnEfjFJw.js","assets/walletconnect-CT1N_Dy-.js","assets/wallet-placeholder-U_Sw896D.js","assets/warning-circle-qJGwiIf6.js","assets/info-D0WwGhCs.js","assets/exclamation-triangle-vVm_I61e.js","assets/reown-logo-G_pf3Aky.js"])))=>i.map(i=>d[i]);
import{a as t,P as e,c as a,x as r,Q as o,V as i,X as n,Y as s,_ as c,Z as l}from"./index-CYbr1d0J.js";import{h as g,i as w,j as p}from"./core-p2NLGst2.js";const v={getSpacingStyles:(t,e)=>Array.isArray(t)?t[e]?`var(--wui-spacing-${t[e]})`:void 0:"string"==typeof t?`var(--wui-spacing-${t})`:void 0,getFormattedDate:t=>new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}).format(t),getHostName(t){try{return new URL(t).hostname}catch(e){return""}},getTruncateString:({string:t,charsStart:e,charsEnd:a,truncate:r})=>t.length<=e+a?t:"end"===r?`${t.substring(0,e)}...`:"start"===r?`...${t.substring(t.length-a)}`:`${t.substring(0,Math.floor(e))}...${t.substring(t.length-Math.floor(a))}`,generateAvatarColors(t){const e=t.toLowerCase().replace(/^0x/iu,"").replace(/[^a-f0-9]/gu,"").substring(0,6).padEnd(6,"0"),a=this.hexToRgb(e),r=getComputedStyle(document.documentElement).getPropertyValue("--w3m-border-radius-master"),o=100-3*Number(r?.replace("px","")),i=`${o}% ${o}% at 65% 40%`,n=[];for(let s=0;s<5;s+=1){const t=this.tintColor(a,.15*s);n.push(`rgb(${t[0]}, ${t[1]}, ${t[2]})`)}return`\n    --local-color-1: ${n[0]};\n    --local-color-2: ${n[1]};\n    --local-color-3: ${n[2]};\n    --local-color-4: ${n[3]};\n    --local-color-5: ${n[4]};\n    --local-radial-circle: ${i}\n   `},hexToRgb(t){const e=parseInt(t,16);return[e>>16&255,e>>8&255,255&e]},tintColor(t,e){const[a,r,o]=t;return[Math.round(a+(255-a)*e),Math.round(r+(255-r)*e),Math.round(o+(255-o)*e)]},isNumber:t=>/^[0-9]+$/u.test(t),getColorTheme:t=>t||("undefined"!=typeof window&&window.matchMedia?window.matchMedia("(prefers-color-scheme: dark)")?.matches?"dark":"light":"dark"),splitBalance(t){const e=t.split(".");return 2===e.length?[e[0],e[1]]:["0","00"]},roundNumber:(t,e,a)=>t.toString().length>=e?Number(t).toFixed(a):t,formatNumberToLocalString:(t,e=2)=>void 0===t?"0.00":"number"==typeof t?t.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e}):parseFloat(t).toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e})};function h(t){return function(e){return"function"==typeof e?function(t,e){return customElements.get(t)||customElements.define(t,e),e}(t,e):function(t,e){const{kind:a,elements:r}=e;return{kind:a,elements:r,finisher(e){customElements.get(t)||customElements.define(t,e)}}}(t,e)}}const u=t`
  :host {
    display: flex;
    width: inherit;
    height: inherit;
  }
`;var d=function(t,e,a,r){var o,i=arguments.length,n=i<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(i<3?o(n):i>3?o(e,a,n):o(e,a))||n);return i>3&&n&&Object.defineProperty(e,a,n),n};let _=class extends a{render(){return this.style.cssText=`\n      flex-direction: ${this.flexDirection};\n      flex-wrap: ${this.flexWrap};\n      flex-basis: ${this.flexBasis};\n      flex-grow: ${this.flexGrow};\n      flex-shrink: ${this.flexShrink};\n      align-items: ${this.alignItems};\n      justify-content: ${this.justifyContent};\n      column-gap: ${this.columnGap&&`var(--wui-spacing-${this.columnGap})`};\n      row-gap: ${this.rowGap&&`var(--wui-spacing-${this.rowGap})`};\n      gap: ${this.gap&&`var(--wui-spacing-${this.gap})`};\n      padding-top: ${this.padding&&v.getSpacingStyles(this.padding,0)};\n      padding-right: ${this.padding&&v.getSpacingStyles(this.padding,1)};\n      padding-bottom: ${this.padding&&v.getSpacingStyles(this.padding,2)};\n      padding-left: ${this.padding&&v.getSpacingStyles(this.padding,3)};\n      margin-top: ${this.margin&&v.getSpacingStyles(this.margin,0)};\n      margin-right: ${this.margin&&v.getSpacingStyles(this.margin,1)};\n      margin-bottom: ${this.margin&&v.getSpacingStyles(this.margin,2)};\n      margin-left: ${this.margin&&v.getSpacingStyles(this.margin,3)};\n    `,r`<slot></slot>`}};_.styles=[g,u],d([e()],_.prototype,"flexDirection",void 0),d([e()],_.prototype,"flexWrap",void 0),d([e()],_.prototype,"flexBasis",void 0),d([e()],_.prototype,"flexGrow",void 0),d([e()],_.prototype,"flexShrink",void 0),d([e()],_.prototype,"alignItems",void 0),d([e()],_.prototype,"justifyContent",void 0),d([e()],_.prototype,"columnGap",void 0),d([e()],_.prototype,"rowGap",void 0),d([e()],_.prototype,"gap",void 0),d([e()],_.prototype,"padding",void 0),d([e()],_.prototype,"margin",void 0),_=d([h("wui-flex")],_);
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
class m{constructor(t){this.G=t}disconnect(){this.G=void 0}reconnect(t){this.G=t}deref(){return this.G}}class y{constructor(){this.Y=void 0,this.Z=void 0}get(){return this.Y}pause(){this.Y??=new Promise(t=>this.Z=t)}resume(){this.Z?.(),this.Y=this.Z=void 0}}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const f=t=>!s(t)&&"function"==typeof t.then,S=1073741823;const b=o(class extends i{constructor(){super(...arguments),this._$Cwt=S,this._$Cbt=[],this._$CK=new m(this),this._$CX=new y}render(...t){return t.find(t=>!f(t))??n}update(t,e){const a=this._$Cbt;let r=a.length;this._$Cbt=e;const o=this._$CK,i=this._$CX;this.isConnected||this.disconnected();for(let n=0;n<e.length&&!(n>this._$Cwt);n++){const t=e[n];if(!f(t))return this._$Cwt=n,t;n<r&&t===a[n]||(this._$Cwt=S,r=0,Promise.resolve(t).then(async e=>{for(;i.get();)await i.get();const a=o.deref();if(void 0!==a){const r=a._$Cbt.indexOf(t);r>-1&&r<a._$Cwt&&(a._$Cwt=r,a.setValue(e))}}))}return n}disconnected(){this._$CK.disconnect(),this._$CX.pause()}reconnected(){this._$CK.reconnect(this),this._$CX.resume()}});const E=new class{constructor(){this.cache=new Map}set(t,e){this.cache.set(t,e)}get(t){return this.cache.get(t)}has(t){return this.cache.has(t)}delete(t){this.cache.delete(t)}clear(){this.cache.clear()}},x=t`
  :host {
    display: flex;
    aspect-ratio: var(--local-aspect-ratio);
    color: var(--local-color);
    width: var(--local-width);
  }

  svg {
    width: inherit;
    height: inherit;
    object-fit: contain;
    object-position: center;
  }

  .fallback {
    width: var(--local-width);
    height: var(--local-height);
  }
`;var R=function(t,e,a,r){var o,i=arguments.length,n=i<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(i<3?o(n):i>3?o(e,a,n):o(e,a))||n);return i>3&&n&&Object.defineProperty(e,a,n),n};const P={add:async()=>(await c(async()=>{const{addSvg:t}=await import("./add-DZHuTM8J.js");return{addSvg:t}},__vite__mapDeps([0,1,2]))).addSvg,allWallets:async()=>(await c(async()=>{const{allWalletsSvg:t}=await import("./all-wallets-CGADGF7b.js");return{allWalletsSvg:t}},__vite__mapDeps([3,1,2]))).allWalletsSvg,arrowBottomCircle:async()=>(await c(async()=>{const{arrowBottomCircleSvg:t}=await import("./arrow-bottom-circle-uuFGPDKe.js");return{arrowBottomCircleSvg:t}},__vite__mapDeps([4,1,2]))).arrowBottomCircleSvg,appStore:async()=>(await c(async()=>{const{appStoreSvg:t}=await import("./app-store-CFP0FF19.js");return{appStoreSvg:t}},__vite__mapDeps([5,1,2]))).appStoreSvg,apple:async()=>(await c(async()=>{const{appleSvg:t}=await import("./apple-A2ABX49a.js");return{appleSvg:t}},__vite__mapDeps([6,1,2]))).appleSvg,arrowBottom:async()=>(await c(async()=>{const{arrowBottomSvg:t}=await import("./arrow-bottom-CIqb6mpW.js");return{arrowBottomSvg:t}},__vite__mapDeps([7,1,2]))).arrowBottomSvg,arrowLeft:async()=>(await c(async()=>{const{arrowLeftSvg:t}=await import("./arrow-left-DTM0rWqw.js");return{arrowLeftSvg:t}},__vite__mapDeps([8,1,2]))).arrowLeftSvg,arrowRight:async()=>(await c(async()=>{const{arrowRightSvg:t}=await import("./arrow-right-Bdym8nmj.js");return{arrowRightSvg:t}},__vite__mapDeps([9,1,2]))).arrowRightSvg,arrowTop:async()=>(await c(async()=>{const{arrowTopSvg:t}=await import("./arrow-top-jB-J3b6k.js");return{arrowTopSvg:t}},__vite__mapDeps([10,1,2]))).arrowTopSvg,bank:async()=>(await c(async()=>{const{bankSvg:t}=await import("./bank-D-Y2yf_x.js");return{bankSvg:t}},__vite__mapDeps([11,1,2]))).bankSvg,browser:async()=>(await c(async()=>{const{browserSvg:t}=await import("./browser-C56Z3Ffv.js");return{browserSvg:t}},__vite__mapDeps([12,1,2]))).browserSvg,card:async()=>(await c(async()=>{const{cardSvg:t}=await import("./card-0CINWLoD.js");return{cardSvg:t}},__vite__mapDeps([13,1,2]))).cardSvg,checkmark:async()=>(await c(async()=>{const{checkmarkSvg:t}=await import("./checkmark-DWSpfmBG.js");return{checkmarkSvg:t}},__vite__mapDeps([14,1,2]))).checkmarkSvg,checkmarkBold:async()=>(await c(async()=>{const{checkmarkBoldSvg:t}=await import("./checkmark-bold-xN1nNlEE.js");return{checkmarkBoldSvg:t}},__vite__mapDeps([15,1,2]))).checkmarkBoldSvg,chevronBottom:async()=>(await c(async()=>{const{chevronBottomSvg:t}=await import("./chevron-bottom-BIOXIFUd.js");return{chevronBottomSvg:t}},__vite__mapDeps([16,1,2]))).chevronBottomSvg,chevronLeft:async()=>(await c(async()=>{const{chevronLeftSvg:t}=await import("./chevron-left-CNM7mVUr.js");return{chevronLeftSvg:t}},__vite__mapDeps([17,1,2]))).chevronLeftSvg,chevronRight:async()=>(await c(async()=>{const{chevronRightSvg:t}=await import("./chevron-right-DrhUFn3l.js");return{chevronRightSvg:t}},__vite__mapDeps([18,1,2]))).chevronRightSvg,chevronTop:async()=>(await c(async()=>{const{chevronTopSvg:t}=await import("./chevron-top-D9mtKdnf.js");return{chevronTopSvg:t}},__vite__mapDeps([19,1,2]))).chevronTopSvg,chromeStore:async()=>(await c(async()=>{const{chromeStoreSvg:t}=await import("./chrome-store-CL6tsI8Z.js");return{chromeStoreSvg:t}},__vite__mapDeps([20,1,2]))).chromeStoreSvg,clock:async()=>(await c(async()=>{const{clockSvg:t}=await import("./clock-ByAywb_I.js");return{clockSvg:t}},__vite__mapDeps([21,1,2]))).clockSvg,close:async()=>(await c(async()=>{const{closeSvg:t}=await import("./close-CVWj_H-f.js");return{closeSvg:t}},__vite__mapDeps([22,1,2]))).closeSvg,compass:async()=>(await c(async()=>{const{compassSvg:t}=await import("./compass-Bx1J2SaH.js");return{compassSvg:t}},__vite__mapDeps([23,1,2]))).compassSvg,coinPlaceholder:async()=>(await c(async()=>{const{coinPlaceholderSvg:t}=await import("./coinPlaceholder-DFzbPfMS.js");return{coinPlaceholderSvg:t}},__vite__mapDeps([24,1,2]))).coinPlaceholderSvg,copy:async()=>(await c(async()=>{const{copySvg:t}=await import("./copy-B_KsE7Ha.js");return{copySvg:t}},__vite__mapDeps([25,1,2]))).copySvg,cursor:async()=>(await c(async()=>{const{cursorSvg:t}=await import("./cursor-DWFHQmRI.js");return{cursorSvg:t}},__vite__mapDeps([26,1,2]))).cursorSvg,cursorTransparent:async()=>(await c(async()=>{const{cursorTransparentSvg:t}=await import("./cursor-transparent-DJrdD-lR.js");return{cursorTransparentSvg:t}},__vite__mapDeps([27,1,2]))).cursorTransparentSvg,desktop:async()=>(await c(async()=>{const{desktopSvg:t}=await import("./desktop-Dg7A9ujL.js");return{desktopSvg:t}},__vite__mapDeps([28,1,2]))).desktopSvg,disconnect:async()=>(await c(async()=>{const{disconnectSvg:t}=await import("./disconnect-0VIh8rsk.js");return{disconnectSvg:t}},__vite__mapDeps([29,1,2]))).disconnectSvg,discord:async()=>(await c(async()=>{const{discordSvg:t}=await import("./discord-C4xD3su6.js");return{discordSvg:t}},__vite__mapDeps([30,1,2]))).discordSvg,etherscan:async()=>(await c(async()=>{const{etherscanSvg:t}=await import("./etherscan-Cu8g9vGN.js");return{etherscanSvg:t}},__vite__mapDeps([31,1,2]))).etherscanSvg,extension:async()=>(await c(async()=>{const{extensionSvg:t}=await import("./extension-CQOO35n3.js");return{extensionSvg:t}},__vite__mapDeps([32,1,2]))).extensionSvg,externalLink:async()=>(await c(async()=>{const{externalLinkSvg:t}=await import("./external-link-D_fleKZM.js");return{externalLinkSvg:t}},__vite__mapDeps([33,1,2]))).externalLinkSvg,facebook:async()=>(await c(async()=>{const{facebookSvg:t}=await import("./facebook-49RSfvfn.js");return{facebookSvg:t}},__vite__mapDeps([34,1,2]))).facebookSvg,farcaster:async()=>(await c(async()=>{const{farcasterSvg:t}=await import("./farcaster-eYBOmW7H.js");return{farcasterSvg:t}},__vite__mapDeps([35,1,2]))).farcasterSvg,filters:async()=>(await c(async()=>{const{filtersSvg:t}=await import("./filters-D4lqaYZv.js");return{filtersSvg:t}},__vite__mapDeps([36,1,2]))).filtersSvg,github:async()=>(await c(async()=>{const{githubSvg:t}=await import("./github-B7y_VHrs.js");return{githubSvg:t}},__vite__mapDeps([37,1,2]))).githubSvg,google:async()=>(await c(async()=>{const{googleSvg:t}=await import("./google-C6S7coWp.js");return{googleSvg:t}},__vite__mapDeps([38,1,2]))).googleSvg,helpCircle:async()=>(await c(async()=>{const{helpCircleSvg:t}=await import("./help-circle-C828cuBv.js");return{helpCircleSvg:t}},__vite__mapDeps([39,1,2]))).helpCircleSvg,image:async()=>(await c(async()=>{const{imageSvg:t}=await import("./image-BbwLa0TZ.js");return{imageSvg:t}},__vite__mapDeps([40,1,2]))).imageSvg,id:async()=>(await c(async()=>{const{idSvg:t}=await import("./id-DJk4y5gg.js");return{idSvg:t}},__vite__mapDeps([41,1,2]))).idSvg,infoCircle:async()=>(await c(async()=>{const{infoCircleSvg:t}=await import("./info-circle-CypU0Thz.js");return{infoCircleSvg:t}},__vite__mapDeps([42,1,2]))).infoCircleSvg,lightbulb:async()=>(await c(async()=>{const{lightbulbSvg:t}=await import("./lightbulb-xHxonVuh.js");return{lightbulbSvg:t}},__vite__mapDeps([43,1,2]))).lightbulbSvg,mail:async()=>(await c(async()=>{const{mailSvg:t}=await import("./mail-DP3glFY9.js");return{mailSvg:t}},__vite__mapDeps([44,1,2]))).mailSvg,mobile:async()=>(await c(async()=>{const{mobileSvg:t}=await import("./mobile-euXVx_Qf.js");return{mobileSvg:t}},__vite__mapDeps([45,1,2]))).mobileSvg,more:async()=>(await c(async()=>{const{moreSvg:t}=await import("./more-fxxiZWDT.js");return{moreSvg:t}},__vite__mapDeps([46,1,2]))).moreSvg,networkPlaceholder:async()=>(await c(async()=>{const{networkPlaceholderSvg:t}=await import("./network-placeholder-DELgw7nE.js");return{networkPlaceholderSvg:t}},__vite__mapDeps([47,1,2]))).networkPlaceholderSvg,nftPlaceholder:async()=>(await c(async()=>{const{nftPlaceholderSvg:t}=await import("./nftPlaceholder-BIL3VqgR.js");return{nftPlaceholderSvg:t}},__vite__mapDeps([48,1,2]))).nftPlaceholderSvg,off:async()=>(await c(async()=>{const{offSvg:t}=await import("./off-CwYd2coh.js");return{offSvg:t}},__vite__mapDeps([49,1,2]))).offSvg,playStore:async()=>(await c(async()=>{const{playStoreSvg:t}=await import("./play-store-CiXxKC0G.js");return{playStoreSvg:t}},__vite__mapDeps([50,1,2]))).playStoreSvg,plus:async()=>(await c(async()=>{const{plusSvg:t}=await import("./plus-hODVV6Jn.js");return{plusSvg:t}},__vite__mapDeps([51,1,2]))).plusSvg,qrCode:async()=>(await c(async()=>{const{qrCodeIcon:t}=await import("./qr-code-IE_z5CEM.js");return{qrCodeIcon:t}},__vite__mapDeps([52,1,2]))).qrCodeIcon,recycleHorizontal:async()=>(await c(async()=>{const{recycleHorizontalSvg:t}=await import("./recycle-horizontal-CizmYMXp.js");return{recycleHorizontalSvg:t}},__vite__mapDeps([53,1,2]))).recycleHorizontalSvg,refresh:async()=>(await c(async()=>{const{refreshSvg:t}=await import("./refresh-DGSSNcat.js");return{refreshSvg:t}},__vite__mapDeps([54,1,2]))).refreshSvg,search:async()=>(await c(async()=>{const{searchSvg:t}=await import("./search-DHQyDrnT.js");return{searchSvg:t}},__vite__mapDeps([55,1,2]))).searchSvg,send:async()=>(await c(async()=>{const{sendSvg:t}=await import("./send-9eM2qJFj.js");return{sendSvg:t}},__vite__mapDeps([56,1,2]))).sendSvg,swapHorizontal:async()=>(await c(async()=>{const{swapHorizontalSvg:t}=await import("./swapHorizontal-Nr1bDVX0.js");return{swapHorizontalSvg:t}},__vite__mapDeps([57,1,2]))).swapHorizontalSvg,swapHorizontalMedium:async()=>(await c(async()=>{const{swapHorizontalMediumSvg:t}=await import("./swapHorizontalMedium-C8TFjuoo.js");return{swapHorizontalMediumSvg:t}},__vite__mapDeps([58,1,2]))).swapHorizontalMediumSvg,swapHorizontalBold:async()=>(await c(async()=>{const{swapHorizontalBoldSvg:t}=await import("./swapHorizontalBold-7s7QBbO7.js");return{swapHorizontalBoldSvg:t}},__vite__mapDeps([59,1,2]))).swapHorizontalBoldSvg,swapHorizontalRoundedBold:async()=>(await c(async()=>{const{swapHorizontalRoundedBoldSvg:t}=await import("./swapHorizontalRoundedBold-BcCpAI91.js");return{swapHorizontalRoundedBoldSvg:t}},__vite__mapDeps([60,1,2]))).swapHorizontalRoundedBoldSvg,swapVertical:async()=>(await c(async()=>{const{swapVerticalSvg:t}=await import("./swapVertical-DK4-D89-.js");return{swapVerticalSvg:t}},__vite__mapDeps([61,1,2]))).swapVerticalSvg,telegram:async()=>(await c(async()=>{const{telegramSvg:t}=await import("./telegram-MvxZvIcF.js");return{telegramSvg:t}},__vite__mapDeps([62,1,2]))).telegramSvg,threeDots:async()=>(await c(async()=>{const{threeDotsSvg:t}=await import("./three-dots-CnWKIlRj.js");return{threeDotsSvg:t}},__vite__mapDeps([63,1,2]))).threeDotsSvg,twitch:async()=>(await c(async()=>{const{twitchSvg:t}=await import("./twitch-BacdD8aw.js");return{twitchSvg:t}},__vite__mapDeps([64,1,2]))).twitchSvg,twitter:async()=>(await c(async()=>{const{xSvg:t}=await import("./x-xaTRZ7zj.js");return{xSvg:t}},__vite__mapDeps([65,1,2]))).xSvg,twitterIcon:async()=>(await c(async()=>{const{twitterIconSvg:t}=await import("./twitterIcon-CPkWqI7x.js");return{twitterIconSvg:t}},__vite__mapDeps([66,1,2]))).twitterIconSvg,verify:async()=>(await c(async()=>{const{verifySvg:t}=await import("./verify-ChqwEQOB.js");return{verifySvg:t}},__vite__mapDeps([67,1,2]))).verifySvg,verifyFilled:async()=>(await c(async()=>{const{verifyFilledSvg:t}=await import("./verify-filled-Dp2yz4oE.js");return{verifyFilledSvg:t}},__vite__mapDeps([68,1,2]))).verifyFilledSvg,wallet:async()=>(await c(async()=>{const{walletSvg:t}=await import("./wallet-BnEfjFJw.js");return{walletSvg:t}},__vite__mapDeps([69,1,2]))).walletSvg,walletConnect:async()=>(await c(async()=>{const{walletConnectSvg:t}=await import("./walletconnect-CT1N_Dy-.js");return{walletConnectSvg:t}},__vite__mapDeps([70,1,2]))).walletConnectSvg,walletConnectLightBrown:async()=>(await c(async()=>{const{walletConnectLightBrownSvg:t}=await import("./walletconnect-CT1N_Dy-.js");return{walletConnectLightBrownSvg:t}},__vite__mapDeps([70,1,2]))).walletConnectLightBrownSvg,walletConnectBrown:async()=>(await c(async()=>{const{walletConnectBrownSvg:t}=await import("./walletconnect-CT1N_Dy-.js");return{walletConnectBrownSvg:t}},__vite__mapDeps([70,1,2]))).walletConnectBrownSvg,walletPlaceholder:async()=>(await c(async()=>{const{walletPlaceholderSvg:t}=await import("./wallet-placeholder-U_Sw896D.js");return{walletPlaceholderSvg:t}},__vite__mapDeps([71,1,2]))).walletPlaceholderSvg,warningCircle:async()=>(await c(async()=>{const{warningCircleSvg:t}=await import("./warning-circle-qJGwiIf6.js");return{warningCircleSvg:t}},__vite__mapDeps([72,1,2]))).warningCircleSvg,x:async()=>(await c(async()=>{const{xSvg:t}=await import("./x-xaTRZ7zj.js");return{xSvg:t}},__vite__mapDeps([65,1,2]))).xSvg,info:async()=>(await c(async()=>{const{infoSvg:t}=await import("./info-D0WwGhCs.js");return{infoSvg:t}},__vite__mapDeps([73,1,2]))).infoSvg,exclamationTriangle:async()=>(await c(async()=>{const{exclamationTriangleSvg:t}=await import("./exclamation-triangle-vVm_I61e.js");return{exclamationTriangleSvg:t}},__vite__mapDeps([74,1,2]))).exclamationTriangleSvg,reown:async()=>(await c(async()=>{const{reownSvg:t}=await import("./reown-logo-G_pf3Aky.js");return{reownSvg:t}},__vite__mapDeps([75,1,2]))).reownSvg};let j=class extends a{constructor(){super(...arguments),this.size="md",this.name="copy",this.color="fg-300",this.aspectRatio="1 / 1"}render(){return this.style.cssText=`\n      --local-color: var(--wui-color-${this.color});\n      --local-width: var(--wui-icon-size-${this.size});\n      --local-aspect-ratio: ${this.aspectRatio}\n    `,r`${b(async function(t){if(E.has(t))return E.get(t);const e=(P[t]??P.copy)();return E.set(t,e),e}(this.name),r`<div class="fallback"></div>`)}`}};j.styles=[g,w,x],R([e()],j.prototype,"size",void 0),R([e()],j.prototype,"name",void 0),R([e()],j.prototype,"color",void 0),R([e()],j.prototype,"aspectRatio",void 0),j=R([h("wui-icon")],j);const k=t`
  :host {
    display: inline-flex !important;
  }

  slot {
    width: 100%;
    display: inline-block;
    font-style: normal;
    font-family: var(--wui-font-family);
    font-feature-settings:
      'tnum' on,
      'lnum' on,
      'case' on;
    line-height: 130%;
    font-weight: var(--wui-font-weight-regular);
    overflow: inherit;
    text-overflow: inherit;
    text-align: var(--local-align);
    color: var(--local-color);
  }

  .wui-line-clamp-1 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
  }

  .wui-line-clamp-2 {
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
  }

  .wui-font-medium-400 {
    font-size: var(--wui-font-size-medium);
    font-weight: var(--wui-font-weight-light);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-medium-600 {
    font-size: var(--wui-font-size-medium);
    letter-spacing: var(--wui-letter-spacing-medium);
  }

  .wui-font-title-600 {
    font-size: var(--wui-font-size-title);
    letter-spacing: var(--wui-letter-spacing-title);
  }

  .wui-font-title-6-600 {
    font-size: var(--wui-font-size-title-6);
    letter-spacing: var(--wui-letter-spacing-title-6);
  }

  .wui-font-mini-700 {
    font-size: var(--wui-font-size-mini);
    letter-spacing: var(--wui-letter-spacing-mini);
    text-transform: uppercase;
  }

  .wui-font-large-500,
  .wui-font-large-600,
  .wui-font-large-700 {
    font-size: var(--wui-font-size-large);
    letter-spacing: var(--wui-letter-spacing-large);
  }

  .wui-font-2xl-500,
  .wui-font-2xl-600,
  .wui-font-2xl-700 {
    font-size: var(--wui-font-size-2xl);
    letter-spacing: var(--wui-letter-spacing-2xl);
  }

  .wui-font-paragraph-400,
  .wui-font-paragraph-500,
  .wui-font-paragraph-600,
  .wui-font-paragraph-700 {
    font-size: var(--wui-font-size-paragraph);
    letter-spacing: var(--wui-letter-spacing-paragraph);
  }

  .wui-font-small-400,
  .wui-font-small-500,
  .wui-font-small-600 {
    font-size: var(--wui-font-size-small);
    letter-spacing: var(--wui-letter-spacing-small);
  }

  .wui-font-tiny-400,
  .wui-font-tiny-500,
  .wui-font-tiny-600 {
    font-size: var(--wui-font-size-tiny);
    letter-spacing: var(--wui-letter-spacing-tiny);
  }

  .wui-font-micro-700,
  .wui-font-micro-600 {
    font-size: var(--wui-font-size-micro);
    letter-spacing: var(--wui-letter-spacing-micro);
    text-transform: uppercase;
  }

  .wui-font-tiny-400,
  .wui-font-small-400,
  .wui-font-medium-400,
  .wui-font-paragraph-400 {
    font-weight: var(--wui-font-weight-light);
  }

  .wui-font-large-700,
  .wui-font-paragraph-700,
  .wui-font-micro-700,
  .wui-font-mini-700 {
    font-weight: var(--wui-font-weight-bold);
  }

  .wui-font-medium-600,
  .wui-font-medium-title-600,
  .wui-font-title-6-600,
  .wui-font-large-600,
  .wui-font-paragraph-600,
  .wui-font-small-600,
  .wui-font-tiny-600,
  .wui-font-micro-600 {
    font-weight: var(--wui-font-weight-medium);
  }

  :host([disabled]) {
    opacity: 0.4;
  }
`;var T=function(t,e,a,r){var o,i=arguments.length,n=i<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(i<3?o(n):i>3?o(e,a,n):o(e,a))||n);return i>3&&n&&Object.defineProperty(e,a,n),n};let L=class extends a{constructor(){super(...arguments),this.variant="paragraph-500",this.color="fg-300",this.align="left",this.lineClamp=void 0}render(){const t={[`wui-font-${this.variant}`]:!0,[`wui-color-${this.color}`]:!0,[`wui-line-clamp-${this.lineClamp}`]:!!this.lineClamp};return this.style.cssText=`\n      --local-align: ${this.align};\n      --local-color: var(--wui-color-${this.color});\n    `,r`<slot class=${l(t)}></slot>`}};L.styles=[g,k],T([e()],L.prototype,"variant",void 0),T([e()],L.prototype,"color",void 0),T([e()],L.prototype,"align",void 0),T([e()],L.prototype,"lineClamp",void 0),L=T([h("wui-text")],L);const O=t`
  :host {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    position: relative;
    overflow: hidden;
    background-color: var(--wui-color-gray-glass-020);
    border-radius: var(--local-border-radius);
    border: var(--local-border);
    box-sizing: content-box;
    width: var(--local-size);
    height: var(--local-size);
    min-height: var(--local-size);
    min-width: var(--local-size);
  }

  @supports (background: color-mix(in srgb, white 50%, black)) {
    :host {
      background-color: color-mix(in srgb, var(--local-bg-value) var(--local-bg-mix), transparent);
    }
  }
`;var D=function(t,e,a,r){var o,i=arguments.length,n=i<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(i<3?o(n):i>3?o(e,a,n):o(e,a))||n);return i>3&&n&&Object.defineProperty(e,a,n),n};let z=class extends a{constructor(){super(...arguments),this.size="md",this.backgroundColor="accent-100",this.iconColor="accent-100",this.background="transparent",this.border=!1,this.borderColor="wui-color-bg-125",this.icon="copy"}render(){const t=this.iconSize||this.size,e="lg"===this.size,a="xl"===this.size,o=e?"12%":"16%",i=e?"xxs":a?"s":"3xl",n="gray"===this.background,s="opaque"===this.background,c="accent-100"===this.backgroundColor&&s||"success-100"===this.backgroundColor&&s||"error-100"===this.backgroundColor&&s||"inverse-100"===this.backgroundColor&&s;let l=`var(--wui-color-${this.backgroundColor})`;return c?l=`var(--wui-icon-box-bg-${this.backgroundColor})`:n&&(l=`var(--wui-color-gray-${this.backgroundColor})`),this.style.cssText=`\n       --local-bg-value: ${l};\n       --local-bg-mix: ${c||n?"100%":o};\n       --local-border-radius: var(--wui-border-radius-${i});\n       --local-size: var(--wui-icon-box-size-${this.size});\n       --local-border: ${"wui-color-bg-125"===this.borderColor?"2px":"1px"} solid ${this.border?`var(--${this.borderColor})`:"transparent"}\n   `,r` <wui-icon color=${this.iconColor} size=${t} name=${this.icon}></wui-icon> `}};z.styles=[g,p,O],D([e()],z.prototype,"size",void 0),D([e()],z.prototype,"backgroundColor",void 0),D([e()],z.prototype,"iconColor",void 0),D([e()],z.prototype,"iconSize",void 0),D([e()],z.prototype,"background",void 0),D([e({type:Boolean})],z.prototype,"border",void 0),D([e()],z.prototype,"borderColor",void 0),D([e()],z.prototype,"icon",void 0),z=D([h("wui-icon-box")],z);const I=t`
  :host {
    display: block;
    width: var(--local-width);
    height: var(--local-height);
  }

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center center;
    border-radius: inherit;
  }
`;var $=function(t,e,a,r){var o,i=arguments.length,n=i<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(i<3?o(n):i>3?o(e,a,n):o(e,a))||n);return i>3&&n&&Object.defineProperty(e,a,n),n};let V=class extends a{constructor(){super(...arguments),this.src="./path/to/image.jpg",this.alt="Image",this.size=void 0}render(){return this.style.cssText=`\n      --local-width: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};\n      --local-height: ${this.size?`var(--wui-icon-size-${this.size});`:"100%"};\n      `,r`<img src=${this.src} alt=${this.alt} @error=${this.handleImageError} />`}handleImageError(){this.dispatchEvent(new CustomEvent("onLoadError",{bubbles:!0,composed:!0}))}};V.styles=[g,w,I],$([e()],V.prototype,"src",void 0),$([e()],V.prototype,"alt",void 0),$([e()],V.prototype,"size",void 0),V=$([h("wui-image")],V);const A=t`
  :host {
    display: flex;
    justify-content: center;
    align-items: center;
    height: var(--wui-spacing-m);
    padding: 0 var(--wui-spacing-3xs) !important;
    border-radius: var(--wui-border-radius-5xs);
    transition:
      border-radius var(--wui-duration-lg) var(--wui-ease-out-power-1),
      background-color var(--wui-duration-lg) var(--wui-ease-out-power-1);
    will-change: border-radius, background-color;
  }

  :host > wui-text {
    transform: translateY(5%);
  }

  :host([data-variant='main']) {
    background-color: var(--wui-color-accent-glass-015);
    color: var(--wui-color-accent-100);
  }

  :host([data-variant='shade']) {
    background-color: var(--wui-color-gray-glass-010);
    color: var(--wui-color-fg-200);
  }

  :host([data-variant='success']) {
    background-color: var(--wui-icon-box-bg-success-100);
    color: var(--wui-color-success-100);
  }

  :host([data-variant='error']) {
    background-color: var(--wui-icon-box-bg-error-100);
    color: var(--wui-color-error-100);
  }

  :host([data-size='lg']) {
    padding: 11px 5px !important;
  }

  :host([data-size='lg']) > wui-text {
    transform: translateY(2%);
  }
`;var C=function(t,e,a,r){var o,i=arguments.length,n=i<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(i<3?o(n):i>3?o(e,a,n):o(e,a))||n);return i>3&&n&&Object.defineProperty(e,a,n),n};let B=class extends a{constructor(){super(...arguments),this.variant="main",this.size="lg"}render(){this.dataset.variant=this.variant,this.dataset.size=this.size;const t="md"===this.size?"mini-700":"micro-700";return r`
      <wui-text data-variant=${this.variant} variant=${t} color="inherit">
        <slot></slot>
      </wui-text>
    `}};B.styles=[g,A],C([e()],B.prototype,"variant",void 0),C([e()],B.prototype,"size",void 0),B=C([h("wui-tag")],B);const H=t`
  :host {
    display: flex;
  }

  :host([data-size='sm']) > svg {
    width: 12px;
    height: 12px;
  }

  :host([data-size='md']) > svg {
    width: 16px;
    height: 16px;
  }

  :host([data-size='lg']) > svg {
    width: 24px;
    height: 24px;
  }

  :host([data-size='xl']) > svg {
    width: 32px;
    height: 32px;
  }

  svg {
    animation: rotate 2s linear infinite;
  }

  circle {
    fill: none;
    stroke: var(--local-color);
    stroke-width: 4px;
    stroke-dasharray: 1, 124;
    stroke-dashoffset: 0;
    stroke-linecap: round;
    animation: dash 1.5s ease-in-out infinite;
  }

  :host([data-size='md']) > svg > circle {
    stroke-width: 6px;
  }

  :host([data-size='sm']) > svg > circle {
    stroke-width: 8px;
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 1, 124;
      stroke-dashoffset: 0;
    }

    50% {
      stroke-dasharray: 90, 124;
      stroke-dashoffset: -35;
    }

    100% {
      stroke-dashoffset: -125;
    }
  }
`;var M=function(t,e,a,r){var o,i=arguments.length,n=i<3?e:null===r?r=Object.getOwnPropertyDescriptor(e,a):r;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,a,r);else for(var s=t.length-1;s>=0;s--)(o=t[s])&&(n=(i<3?o(n):i>3?o(e,a,n):o(e,a))||n);return i>3&&n&&Object.defineProperty(e,a,n),n};let F=class extends a{constructor(){super(...arguments),this.color="accent-100",this.size="lg"}render(){return this.style.cssText="--local-color: "+("inherit"===this.color?"inherit":`var(--wui-color-${this.color})`),this.dataset.size=this.size,r`<svg viewBox="25 25 50 50">
      <circle r="20" cy="50" cx="50"></circle>
    </svg>`}};F.styles=[g,H],M([e()],F.prototype,"color",void 0),M([e()],F.prototype,"size",void 0),F=M([h("wui-loading-spinner")],F);export{v as U,h as c};
