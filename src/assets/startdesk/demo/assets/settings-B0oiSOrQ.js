const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Nh5zfeFM.js","./picture-tnfTo1XG.js","./index-NGgIIosR.js","./index-BXjct44v.css","./topoGenerator-Bs65eshj.js","./rollIcon-Ds3Chdsi.js","./supporterOffer-L1qWpKmQ.js","./shortcuts-CNIpvA92.js"])))=>i.map(i=>d[i]);
import{bi as It,bj as xt,bk as Rt,bl as At,bm as ft,bn as Bt,x as $t,bo as Pt,bp as vt,bq as Ht,br as _t,bs as Ot,bt as Nt,bu as Ft,bv as Wt,bw as Gt,bx as Ke,_ as ze,by as Ut,bz as zt,bA as at,bB as kt,bC as qt,bD as Vt,aA as jt,T as Kt,bE as Ge,bF as We,bG as nt,bH as Xt,t as it,bI as Yt,r as Jt,S as xe,bJ as Xe,y as Zt,n as Qt,W as eo,u as to,a as oo,m as so,p as ao,bK as Ze,bL as no,bM as io,bN as lo,bO as ro,bP as co,bQ as po,c as uo,bR as bo,C as ho,bS as go,bT as mo,bU as fo,bV as vo,bW as ko,bX as wo,ad as yo,b as So,bY as wt,bZ as To,b_ as Co,b$ as lt}from"./index-NGgIIosR.js";import{o as Eo}from"./opens-DmhkYmkz.js";import{S as Do,c as Mo}from"./supporterOffer-L1qWpKmQ.js";import{R as Lo}from"./rollIcon-Ds3Chdsi.js";import{e as Io}from"./styledSelect-B0dU4NQw.js";function yt(e,a,s){const i=(s<0?0:s)+1;return`Shortcuts can occupy up to ${e*a} Tiles. The grid cannot shrink below the last shortcut on this Desktop (Tile ${i}).`}function xo({email:e,about:a}){return["personalCommunications",...e?["personallyIdentifyingInfo"]:[],...a?["technicalAndInteraction"]:[]]}function Ro(e,a){return a?{async send(s){return await a(xo(s)).catch(()=>!1)?e.send(s):"declined"}}:e}const Ao=2e4;function Bo(e,a=(...s)=>fetch(...s)){return{async send(s){try{const i=await a(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s),credentials:"omit",signal:AbortSignal.timeout(Ao)});if(i.status===429)return"busy";const p=await i.json();return i.ok&&(p==null?void 0:p.sent)===!0?"sent":"failed"}catch{return"failed"}}}}const $o="https://janton.dev/api/feedback";function Po(){return Ro(Bo($o),It())}const Ho=[["Edge",/Edg\/(\d+)/],["Opera",/OPR\/(\d+)/],["Firefox",/Firefox\/(\d+)/],["Chrome",/Chrome\/(\d+)/],["Safari",/Version\/(\d+).*Safari\//]],_o=[["Windows",/Windows/],["ChromeOS",/CrOS/],["Android",/Android/],["iOS",/iPhone|iPad/],["macOS",/Mac OS X/],["Linux",/Linux/]];function Oo(e){var i;let a="Unknown browser";for(const[p,n]of Ho){const m=n.exec(e);if(m){a=`${p} ${m[1]}`;break}}const s=(i=_o.find(([,p])=>p.test(e)))==null?void 0:i[0];return s?`${a} on ${s}`:a}const No="1.0.1",St=No,Fo=[{label:"Website",help:"What StartDesk can do, with a demo to try.",url:"https://janton.dev/startdesk"},{label:"Privacy policy",help:"What stays in your browser, and the little that leaves it.",url:"https://janton.dev/startdesk/privacy"},{label:"Terms of Service",help:"The terms for StartDesk and the Supporter Pack, refunds included.",url:"https://janton.dev/startdesk/terms"},{label:"Made by Joe Antongiovanni",help:"More of my projects and work.",url:"https://janton.dev"}],Wo='<svg class="lucide lucide-external-link" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';function Go({label:e,help:a,url:s}){return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <span class="label">${e}</span>
        <p class="fieldHelp">${a}</p>
      </div>
      <a class="btn" data-variant="outline" href="${s}" target="_blank" rel="noopener">${s.replace("https://","")}${Wo}</a>
    </div>`}function Uo(){return`
    <div class="settingsBodyContainer">
      <header class="settingsPageIntro aboutIntro">
        <img class="aboutLogo" alt="" src="data:image/svg+xml,${encodeURIComponent(xt)}">
        <div>
          <h2>StartDesk</h2>
          <p data-startdesk-version>Version ${St}</p>
        </div>
      </header>
      <p class="aboutDescription">StartDesk turns every new tab into a Desktop you arrange yourself. Turn the links you use into shortcuts, group them in Folders, and keep up to nine Desktops, each with its own background.</p>
      <section class="settingsSection" aria-labelledby="aboutLinksTitle">
        <header class="settingsSectionHeader">
          <h2 id="aboutLinksTitle">Links</h2>
        </header>
        <div class="settingsGroup">${Fo.map(Go).join("")}</div>
      </section>
    </div>`}const rt=4,zo='<svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';function qo(){return`
    <div class="backdropDesktops" data-backdrop-desktops>
      <div class="backdropDesktopsHeader">
        <p class="fieldHelp" id="backdropDesktopsStatus" role="status"></p>
        <button type="button" class="btn" data-variant="outline" data-size="sm" id="backdropDesktopsAll"></button>
      </div>
      <ul class="backdropDesktopsList" aria-label="Desktops to change"></ul>
    </div>`}function Vo(e){return e.length<=2?e.join(" and "):`${e.slice(0,-1).join(", ")}, and ${e.at(-1)}`}function jo(e){const{root:a,state:s}=e,i=a.querySelector("[data-backdrop-desktops]"),p=i.querySelector(".backdropDesktopsList"),n=i.querySelector("#backdropDesktopsStatus"),m=i.querySelector("#backdropDesktopsAll"),x=a.querySelector("#backdropDesktopsHint"),E=e.previews??Rt(s,{siteFaviconStore:e.siteFaviconStore});let g=new Set([s.getCurrentDesktopId()]);function U(){return s.listDesktops().map(c=>c.id).filter(c=>g.has(c))}function A(c){return ft(Bt(s.getSettings(),s.getDesktopBackdrop(c)))}function G(){var q;const c=s.listDesktops();if(c.length===1)return"";const u=s.getCurrentDesktopId(),S=c.filter(({id:O})=>g.has(O)),D=[c.filter(({id:O})=>!g.has(O)).length===0?"Changing every Desktop.":`Changing ${S.length<=3?Vo(S.map(({name:O})=>O)):`${S.length} Desktops`}${S.length===1?" only":""}.`],W=A(u);if(S.some(({id:O})=>!At(A(O),W))){const O=((q=c.find(({id:K})=>K===u))==null?void 0:q.name)??"";D.push(`The controls show ${O}'s background.`)}return D.join(" ")}function _(){const c=s.getCurrentDesktopId(),u=s.listDesktops().length;for(const R of p.querySelectorAll("[data-desktop-id]")){const D=R.dataset.desktopId,W=D===c;R.dataset.selected=String(g.has(D)),R.dataset.viewed=String(W),R.querySelector("input").checked=g.has(D);const q=R.querySelector(".backdropDesktopView");W?q.setAttribute("aria-current","true"):q.removeAttribute("aria-current")}i.dataset.single=String(u===1),m.hidden=u===1,x&&(x.hidden=u===1),m.textContent=g.size===u?"Select only this one":"Select all";const S=G();n.textContent!==S&&(n.textContent=S)}function T(c){c!==s.getCurrentDesktopId()&&(s.setCurrentDesktopId(c),E.refreshBackdrops(),e.onView())}function B(c){const u=new Set(g);u.delete(c)||u.add(c),u.size>0&&(g=u,u.has(s.getCurrentDesktopId())||T(U()[0])),_()}function C(c,u){const S=c.name||"Untitled",R=document.createElement("li");R.className="backdropDesktop",R.dataset.desktopId=c.id;const D=document.createElement("button");D.type="button",D.className="backdropDesktopView",D.setAttribute("aria-label",`Go to ${S}`);const W=document.createElement("span");W.className="backdropDesktopPreview",W.setAttribute("aria-hidden","true");const q=document.createElement("span");q.className="backdropDesktopCaption";const O=document.createElement("kbd");O.className="kbd",O.textContent=String(u+1);const K=document.createElement("span");K.className="backdropDesktopName",K.textContent=S,q.append(O,K);const X=document.createElement("span");X.className="backdropDesktopViewing",X.innerHTML=`${zo}Viewing`,D.append(W,X,q),D.addEventListener("click",()=>{g.has(c.id)||(g=new Set([c.id])),T(c.id),_()});const J=document.createElement("label");J.className="backdropDesktopCheck",J.title=`Change ${S} too`;const ie=document.createElement("input");return ie.type="checkbox",ie.className="input",ie.setAttribute("aria-label",`Change ${S}`),ie.addEventListener("change",()=>B(c.id)),J.append(ie),R.append(D,J),E.show(c.id,W),R}function I(){var D;const c=s.getLayout(),u=c.desktopWidth||window.innerWidth||16,S=c.desktopHeight||window.innerHeight||9;p.style.setProperty("--desktop-preview-width",`${u}px`),p.style.setProperty("--desktop-preview-height",`${S}px`),p.style.setProperty("--backdrop-desktop-aspect",String(u/S));const R=((D=p.querySelector(".backdropDesktopPreview"))==null?void 0:D.clientWidth)??0;R>0&&p.style.setProperty("--desktop-preview-scale",String(R/u))}function $(){const c=s.listDesktopSlots(),u=s.getCurrentDesktopId(),S=U();g=new Set(S.includes(u)?S:[u]);const R=c.flatMap((D,W)=>D?[C(D,W)]:[]);p.replaceChildren(...R),p.style.setProperty("--backdrop-desktop-columns",String(R.length>rt?Math.ceil(R.length/2):rt)),I(),_()}m.addEventListener("click",()=>{const c=s.listDesktops().map(({id:u})=>u);g=new Set(g.size===c.length?[s.getCurrentDesktopId()]:c),_()}),$();const N=typeof ResizeObserver>"u"?null:new ResizeObserver(I);N==null||N.observe(p);const k=document.getElementById("desktop");k&&(N==null||N.observe(k));const v=typeof IntersectionObserver>"u"?null:new IntersectionObserver(c=>{i.dataset.inView=String(c.at(-1).isIntersecting)});return v==null||v.observe(i),{selected:U,refresh(){E.refreshBackdrops(),_()},hydrate:$,focus(){var c;(c=p.querySelector('[aria-current="true"]'))==null||c.focus()},destroy(){N==null||N.disconnect(),v==null||v.disconnect(),E.release()}}}const Ko={color:"Solid color",picture:"Picture",slideshow:"Slideshow"},Tt={color:"A single color fills the Desktop.",picture:"One Wallpaper fills the Desktop. Images stay in this browser only; they do not sync and are not part of a Backup.",slideshow:"Every selected Wallpaper takes a turn; click one to leave it out. Images stay in this browser only; they do not sync and are not part of a Backup."},Ue="Or drop image files here.",Xo=150,dt={width:320,height:200},Yo='<svg class="lucide lucide-save" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>',ct={fill:"Fill",fit:"Fit",stretch:"Stretch",tile:"Tile",center:"Center"},Jo=[{label:"Common",modes:[["normal","Normal (none)"],["multiply","Multiply"],["screen","Screen"],["overlay","Overlay"]]},{label:"More effects",modes:[["darken","Darken"],["lighten","Lighten"],["color-dodge","Color dodge"],["color-burn","Color burn"],["hard-light","Hard light"],["soft-light","Soft light"],["difference","Difference"],["exclusion","Exclusion"],["hue","Hue"],["saturation","Saturation"],["color","Color"],["luminosity","Luminosity"]]}],Zo="This removes the image from this browser and cannot be undone.";function Qo(e){if(e===kt)return"New tab";if(e<60)return`${e} minute${e===1?"":"s"}`;if(e<1440){const a=e/60;return`${a} hour${a===1?"":"s"}`}return"1 day"}function Qe(e){return e===kt?"Each new tab shows the next picture.":"Open tabs switch on schedule; a new tab shows the current picture."}function Ye(e,a,s){return e.map(i=>`<option value="${i}"${i===s?" selected":""}>${a(i)}</option>`).join("")}function ge(...e){return`data-backdrop-modes="${e.join(" ")}"`}function es(e){const a=Ye(["color","picture","slideshow"],n=>Ko[n],e.backdropMode),s=Ye(Object.keys(ct),n=>ct[n],e.wallpaperFit),i=Ye(vt,Qo,e.slideshowMinutes),p=Jo.map(n=>`<optgroup label="${n.label}">${n.modes.map(([m,x])=>`<option value="${m}"${m===e.backgroundBlendMode?" selected":""}>${x}</option>`).join("")}</optgroup>`).join("");return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <label class="label" for="backdropMode">Background type</label>
        <p id="backdropModeHelp" class="fieldHelp">${Tt[e.backdropMode]}</p>
      </div>
      <select class="select" id="backdropMode" aria-describedby="backdropModeHelp">${a}</select>
    </div>
    <div class="backdropPickerRow">
      <div class="backdropPicker" data-wallpaper-dropzone>
        <div class="backdropPanel" ${ge("color")}>
          <span class="label" id="solidColorLabel">Choose a color</span>
          <div class="solidColorSwatches" role="radiogroup" aria-labelledby="solidColorLabel" data-solid-swatches></div>
          <div class="backdropPanelActions">
            <button type="button" class="btn" data-variant="outline" data-size="sm" id="customColorButton">Custom color</button>
            <input type="color" id="customColorInput" class="visuallyHiddenColor" tabindex="-1" aria-hidden="true" value="${e.solidColor}">
          </div>
        </div>
        <div class="backdropPanel" ${ge("picture","slideshow")}>
          <span class="label" id="wallpaperGalleryLabel" data-wallpaper-gallery-label>Wallpapers</span>
          <ul class="wallpaperGallery" data-wallpaper-gallery aria-labelledby="wallpaperGalleryLabel"></ul>
          <div class="backdropPanelActions">
            <button type="button" class="btn" data-variant="outline" data-size="sm" id="addWallpaperButton">Add images</button>
            <input type="file" id="wallpaperFileInput" accept="image/*" multiple hidden>
            <p class="fieldHelp wallpaperStatus" id="wallpaperStatus" role="status" aria-live="polite">${Ue}</p>
          </div>
          <div class="topoMaps" data-topo-maps hidden>
            <hr class="backdropPanelDivider">
            <div class="topoMapsHeader">
              <span class="label" id="topoMapsLabel">Topo maps</span>
              <button type="button" class="btn" data-variant="outline" data-size="sm" id="makeTopoButton" hidden>Make your own</button>
            </div>
            <ul class="wallpaperGallery" data-topo-gallery aria-labelledby="topoMapsLabel"></ul>
          </div>
          <hr class="backdropPanelDivider">
          <form class="wallpaperUrlForm" id="wallpaperUrlForm" novalidate>
            <input class="input" type="url" id="wallpaperUrlInput" inputmode="url" autocomplete="off" spellcheck="false" placeholder="Paste an image URL" aria-label="Image URL" aria-describedby="wallpaperStatus">
            <button type="submit" class="btn" data-variant="outline" data-size="icon" id="saveWallpaperUrlButton" aria-label="Save image URL" title="Save image URL">${Yo}</button>
          </form>
        </div>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ge("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowInterval">Change picture every</label>
        <p class="fieldHelp" id="slideshowIntervalHelp">${Qe(e.slideshowMinutes)}</p>
      </div>
      <select class="select" id="slideshowInterval">${i}</select>
    </div>
    <div class="settingsRow" role="group" ${ge("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowShuffle">Shuffle the picture order</label>
      </div>
      <input type="checkbox" class="input" id="slideshowShuffle"${e.slideshowShuffle?" checked":""}>
    </div>
    <div class="settingsRow" role="group" ${ge("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperFit">Wallpaper fit</label>
        <p class="fieldHelp">How the image fills the Desktop.</p>
      </div>
      <select class="select" id="wallpaperFit">${s}</select>
    </div>
    <div class="settingsRow" role="group" ${ge("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBlur">Blur</label>
        <p class="fieldHelp">Softens the image behind your shortcuts.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBlur" min="0" max="${Nt}" step="1" value="${e.wallpaperBlur}">
        <output for="wallpaperBlur" id="wallpaperBlurValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ge("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBrightness">Brightness</label>
        <p class="fieldHelp">Darken a busy image so shortcut labels stay readable.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBrightness" min="${Ft}" max="${Wt}" step="1" value="${e.wallpaperBrightness}">
        <output for="wallpaperBrightness" id="wallpaperBrightnessValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ge("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="blendMode">Blend mode</label>
        <p class="fieldHelp">Mixes a color into the image.</p>
      </div>
      <select class="select" name="blendMode" id="blendMode">${p}</select>
    </div>
    <div class="settingsRow" role="group" data-blend-color-row>
      <div class="settingsRowText">
        <span class="label" id="blendColorLabel"></span>
        <p class="fieldHelp" id="blendColorHelp"></p>
      </div>
      <input type="color" id="blendColor" value="${e.background}" aria-labelledby="blendColorLabel" aria-describedby="blendColorHelp">
    </div>
  `}function et(e){const a=Number(e.min),s=Number(e.max),i=(Number(e.value)-a)/(s-a)*100;e.style.setProperty("--slider-value",`${i}%`)}function Re(e,a){return`${e} ${a}${e===1?"":"s"}`}function ts(e){const{root:a,getBackdrop:s,commit:i}=e,p=$t(),n=o=>a.querySelector(o),m=n("#backdropMode"),x=n("#backdropModeHelp"),E=n("[data-wallpaper-dropzone]"),g=n("[data-solid-swatches]"),U=n("#customColorButton"),A=n("#customColorInput"),G=n("[data-wallpaper-gallery-label]"),_=n("[data-wallpaper-gallery]"),T=n("#addWallpaperButton"),B=n("#wallpaperFileInput"),C=n("#wallpaperStatus"),I=n("[data-topo-maps]"),$=n("[data-topo-gallery]"),N=n("#makeTopoButton"),k=n("#wallpaperUrlForm"),v=n("#wallpaperUrlInput"),c=n("#saveWallpaperUrlButton"),u=n("#slideshowInterval"),S=n("#slideshowIntervalHelp"),R=n("#slideshowShuffle"),D=n("#wallpaperFit"),W=n("#wallpaperBlur"),q=n("#wallpaperBlurValue"),O=n("#wallpaperBrightness"),K=n("#wallpaperBrightnessValue"),X=n("#blendMode"),J=n("#blendColor"),ie=n("[data-blend-color-row]"),Be=n("#blendColorLabel"),ce=n("#blendColorHelp");let V=[],pe=null,ue=!1,Z=0;function F(o){C.textContent=o}function De(o,r){let f,l=Z;const b=()=>{clearTimeout(f),f=void 0,Z===l&&r(o.value)};o.addEventListener("input",()=>{clearTimeout(f),f=setTimeout(b,Xo),l=Z}),o.addEventListener("change",()=>{f!==void 0&&b()})}function j(o){var t;const{solidColor:r,slideshowExcludedIds:f,wallpaperImageId:l}=s();if(o==="color")return{backdropMode:o,solidColor:r};if(o==="slideshow")return{backdropMode:o,slideshowExcludedIds:f};const b=V.some(d=>d.id===l);return{backdropMode:o,wallpaperImageId:b?l:((t=V[0])==null?void 0:t.id)??l}}function $e(){const o=s().backdropMode;m.value=o,x.textContent=Tt[o];for(const r of a.querySelectorAll("[data-backdrop-modes]"))r.hidden=!r.dataset.backdropModes.split(" ").includes(o);G.textContent=o==="slideshow"?"Slideshow pictures":"Wallpapers",_.dataset.mode=o,ve()}function ve(){const o=s(),r=o.backgroundBlendMode!=="normal";ie.hidden=!qt(o),Be.textContent=r?"Blend color":"Color around the image",ce.textContent=r?"Mixed into the image using the blend mode above.":"Fills any space the image leaves empty."}function ke(){const o=s();W.value=String(o.wallpaperBlur),O.value=String(o.wallpaperBrightness),q.textContent=`${o.wallpaperBlur}px`,K.textContent=`${o.wallpaperBrightness}%`,et(W),et(O)}function me(){const o=s(),r=o.solidColor.toLowerCase(),f=[...Vt],l=o.customSolidColor||(Ke(r)?"":r);l&&!Ke(l)&&f.push({color:l,name:"Custom color"}),g.replaceChildren(...f.map(b=>{const t=document.createElement("button");return t.type="button",t.className="solidColorSwatch",t.setAttribute("role","radio"),t.setAttribute("aria-checked",String(b.color===r)),t.setAttribute("aria-label",`${b.name} ${b.color}`),t.title=b.name,t.tabIndex=b.color===r?0:-1,t.style.setProperty("--swatch-color",b.color),t.dataset.color=b.color,t.addEventListener("click",()=>we(b.color)),t}))}function we(o,r=!1,f=!1){var b;if(!Gt(o))return;const l=o.toLowerCase();i({backdropMode:"color",solidColor:l,...f&&!Ke(l)?{customSolidColor:l}:{}}),A.value=l,me(),r&&((b=g.querySelector('[aria-checked="true"]'))==null||b.focus())}g.addEventListener("keydown",o=>{const f={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[o.key];if(f===void 0)return;o.preventDefault();const l=[...g.querySelectorAll("[data-color]")],b=l.findIndex(d=>d.getAttribute("aria-checked")==="true"),t=l[(b+f+l.length)%l.length];t!=null&&t.dataset.color&&we(t.dataset.color,!0)}),U.addEventListener("click",()=>{const o=s();A.value=o.customSolidColor||o.solidColor,A.click()}),De(A,o=>we(o,!1,!0));function Q(o){const r=s();return r.backdropMode==="slideshow"?!r.slideshowExcludedIds.includes(o):r.wallpaperImageId===o}function Me(){return s().backdropMode==="slideshow"?"aria-checked":"aria-pressed"}function ee(){const o=Me();for(const r of _.querySelectorAll("button[data-wallpaper-id]"))r.setAttribute(o,String(Q(r.dataset.wallpaperId)))}function fe(o){i({backdropMode:"picture",wallpaperImageId:o}),ee()}function qe(o){const r=s().slideshowExcludedIds,f=!r.includes(o);i({backdropMode:"slideshow",slideshowExcludedIds:f?[...r,o]:r.filter(b=>b!==o)}),ee();const l=V.filter(b=>Q(b.id)).length;F(l===0?"No pictures are selected, so the Desktop is a plain color.":`${Re(l,"picture")} in the Slideshow.`)}function Pe(o){const r=o.name||"Wallpaper",f=s().backdropMode==="slideshow",l=document.createElement("button");l.type="button",l.className="wallpaperThumb",l.dataset.wallpaperId=o.id,l.title=o.sourceUrl?`${r}
${o.sourceUrl}${at(o)?`
Loads from the web each time`:""}`:r,l.setAttribute("aria-label",r),f&&l.setAttribute("role","checkbox"),l.setAttribute(Me(),String(Q(o.id))),l.addEventListener("click",()=>f?qe(o.id):fe(o.id));const b=document.createElement("img");b.alt="",b.decoding="async";const t=p.peekUrl(o.id,"thumbnail");return t?b.src=t:p.urlFor(o.id,"thumbnail").then(d=>{d&&(b.src=d)}),l.append(b),l}function Le(){const o=s().backdropMode==="slideshow";_.replaceChildren(...V.map(r=>{const f=document.createElement("li");if(f.className="wallpaperGalleryItem",o){const b=document.createElement("span");return b.className="wallpaperCheck",b.setAttribute("aria-hidden","true"),f.append(Pe(r),b),f}const l=document.createElement("button");return l.type="button",l.className="wallpaperRemove",l.setAttribute("aria-label",`Remove ${r.name||"wallpaper"}`),l.title="Remove",l.textContent="×",l.addEventListener("click",()=>{e.confirmRemove(()=>void Ve(r.id))}),f.append(Pe(r),l),f}))}function He(){const o=s();return V.length===0?"Add images to use them as Wallpapers.":o.backdropMode==="picture"&&o.wallpaperImageId&&!V.some(r=>r.id===o.wallpaperImageId)?"The selected wallpaper is not stored in this browser.":Ue}async function le(){V=await p.list("wallpaper");const{backdropMode:o,wallpaperImageId:r}=s();o==="picture"&&r&&!V.some(l=>l.id===r)&&(pe=r,Le(),re(),await p.urlFor(r,"thumbnail"),pe=null,V=await p.list("wallpaper"));const f=He();f!==Ue&&F(f),Le(),re()}async function re(){if(s().backdropMode==="color")return;const o=await ze(()=>import("./index-Nh5zfeFM.js"),__vite__mapDeps([0,1,2,3]),import.meta.url),r=o.TOPO_READY_MADE.filter(({recipe:l})=>{const b=o.topoWallpaperId(l);return b!==pe&&!V.some(t=>t.id===b)}),f=new Map([...$.children].map(l=>[l.dataset.topoName,l]));$.replaceChildren(...r.map(({name:l,recipe:b})=>{const t=f.get(l);if(t)return t;const d=document.createElement("li");d.className="wallpaperGalleryItem",d.dataset.topoName=l;const w=document.createElement("button");w.type="button",w.className="wallpaperThumb",w.title=l,w.setAttribute("aria-label",`Add topo map ${l}`);const P=document.createElement("canvas");return P.width=dt.width,P.height=dt.height,w.append(P),w.addEventListener("click",()=>{_e(o,l,b,w)}),d.append(w),setTimeout(()=>{const M=P.getContext("2d");if(M&&P.isConnected){const{width:h,height:L}=P;o.paintTopo(M,o.topoTerrain(b.map,h,L),b,h,L)}},0),d})),$.hidden=r.length===0,I.hidden=r.length===0&&!e.makeTopo}async function Ve(o){await p.remove(o),e.forgetWallpaper(o),i({}),await le(),F("Wallpaper removed.")}async function ye(o){const r=o.filter(d=>d.type.startsWith("image/"));if(r.length===0||ue){o.length>0&&r.length===0&&F("Choose image files.");return}ae(!0),F(`Adding ${Re(r.length,"image")}…`);const f=Z;let l=null,b=0;for(const d of r)try{l=await p.add(d,"wallpaper")}catch{b+=1}ae(!1),l&&(Z===f&&s().backdropMode==="picture"?i({backdropMode:"picture",wallpaperImageId:l.id}):i({})),await le();const t=r.length-b;F(b===0?`Added ${Re(t,"image")}.`:`Added ${Re(t,"image")}; ${Re(b,"file")} could not be read.`)}function ae(o){ue=o,T.disabled=o,c.disabled=o}async function be(){if(ue)return;const o=Ut(v.value);if(!o){F(v.value.trim()?"Enter a web address that starts with https://.":"Paste an image URL to save it."),v.focus();return}const r=V.find(t=>t.sourceUrl===o);if(r){v.value="",s().backdropMode==="picture"&&fe(r.id),F("That image is already in the gallery.");return}ae(!0),F("Saving image…");const f=Z;let l=null,b="";try{l=await p.addFromUrl(o,"wallpaper")}catch(t){b=t instanceof zt&&t.problem==="invalid"?"Enter a web address that starts with https://.":"No image could be loaded from that address."}if(ae(!1),!l){F(b);return}v.value="",i(Z===f&&s().backdropMode==="picture"?{backdropMode:"picture",wallpaperImageId:l.id}:{}),await le(),F(at(l)?"Saved as a link; that site does not let StartDesk keep a copy, so it loads from the web.":"Image saved.")}async function _e(o,r,f,l){var d;if(ue)return;ae(!0),l.setAttribute("aria-busy","true"),F(`Drawing ${r}…`);const b=Z,t=await o.addTopoWallpaper(p,f).catch(()=>null);if(ae(!1),l.setAttribute("aria-busy","false"),!t){F("This browser couldn't draw that map.");return}i(Z===b&&s().backdropMode==="picture"?{backdropMode:"picture",wallpaperImageId:t.id}:{}),await le(),document.activeElement===document.body&&((d=_.querySelector(`[data-wallpaper-id="${t.id}"]`))==null||d.focus()),F(`Added ${r}.`)}m.addEventListener("change",()=>{Pt(m.value)&&(i(j(m.value)),$e(),Le(),re(),F(He()))}),T.addEventListener("click",()=>B.click()),N.hidden=!e.makeTopo,N.addEventListener("click",()=>{var o;return(o=e.makeTopo)==null?void 0:o.call(e)}),k.addEventListener("submit",o=>{o.preventDefault(),be()}),B.addEventListener("change",()=>{const o=[...B.files??[]];B.value="",ye(o)}),E.addEventListener("dragover",o=>{var r;s().backdropMode==="color"||!((r=o.dataTransfer)!=null&&r.types.includes("Files"))||(o.preventDefault(),E.dataset.dragOver="true")}),E.addEventListener("dragleave",o=>{E.contains(o.relatedTarget)||delete E.dataset.dragOver}),E.addEventListener("drop",o=>{var r;(r=o.dataTransfer)!=null&&r.files.length&&(o.preventDefault(),delete E.dataset.dragOver,ye([...o.dataTransfer.files]))}),u.addEventListener("change",()=>{const o=Number(u.value);vt.includes(o)&&(i({slideshowMinutes:o}),S.textContent=Qe(o))}),R.addEventListener("change",()=>{i({slideshowShuffle:R.checked})}),D.addEventListener("change",()=>{Ht(D.value)&&(i({wallpaperFit:D.value}),ve())}),W.addEventListener("input",()=>{i({wallpaperBlur:_t(W.value)}),ke()}),O.addEventListener("input",()=>{i({wallpaperBrightness:Ot(O.value)}),ke()}),X.addEventListener("change",()=>{i({backgroundBlendMode:X.value}),ve()}),De(J,o=>i({background:o}));function Ie(){Z+=1,ue||F(Ue);const o=s();D.value=o.wallpaperFit,u.value=String(o.slideshowMinutes),S.textContent=Qe(o.slideshowMinutes),R.checked=o.slideshowShuffle,X.value=o.backgroundBlendMode,J.value=o.background,A.value=o.solidColor,$e(),ke(),me(),le()}return Ie(),{hydrate:Ie}}const os=5e3,pt={feedback:"What do you like, miss, or want to change?",bug:"What happened, and what did you expect? What were you doing just before?"},ss={busy:"Too many messages were sent from your network. Your message is still here, so try again later.",declined:"Not sent, because Firefox wasn't allowed to send it. Your message is still here, so you can try again and allow it.",failed:"Your message may not have been sent. It is still here, so check your connection and try again."},Ct=()=>({kind:"feedback",message:"",email:"",about:!0});let se=Ct();function as(){return`
    <div class="settingsBodyContainer">
      <header class="settingsPageIntro">
        <h2>Send feedback or report a bug</h2>
        <p>Your message goes straight to the person who makes StartDesk.</p>
      </header>
      <form class="feedbackForm" novalidate>
        <div class="feedbackKinds" role="radiogroup" aria-label="Kind of message">
          <label class="label"><input type="radio" class="input" name="feedbackKind" value="feedback">Feedback or idea</label>
          <label class="label"><input type="radio" class="input" name="feedbackKind" value="bug">Bug report</label>
        </div>
        <div class="field">
          <label class="label" for="feedbackMessage">Message</label>
          <textarea id="feedbackMessage" class="textarea" maxlength="${os}" required></textarea>
        </div>
        <div class="field">
          <label class="label" for="feedbackEmail">Email (optional)</label>
          <input class="input" type="email" id="feedbackEmail" autocomplete="email" placeholder="you@example.com" aria-describedby="feedbackEmailHelp">
          <p id="feedbackEmailHelp" class="fieldHelp">Only if you want a reply. It isn't used for anything else.</p>
        </div>
        <div class="feedbackAbout">
          <input type="checkbox" class="input" id="feedbackAbout" aria-describedby="feedbackAboutText">
          <div>
            <label class="label" for="feedbackAbout">Include my version and browser</label>
            <p id="feedbackAboutText" class="fieldHelp"></p>
          </div>
        </div>
        <p class="fieldHelp">Sent by email through janton.dev. StartDesk never adds your shortcuts, links, or Settings.</p>
        <div class="feedbackActions">
          <button type="submit" class="btn">Send</button>
          <p class="feedbackStatus" role="status" aria-live="polite"></p>
        </div>
      </form>
    </div>`}function ns(e,a){const s=T=>e.querySelector(T),i=s("form"),p=[...e.querySelectorAll('[name="feedbackKind"]')],n=s("#feedbackMessage"),m=s("#feedbackEmail"),x=s("#feedbackAbout"),E=s('[type="submit"]'),g=s(".feedbackStatus"),U=`StartDesk ${St}, ${Oo(navigator.userAgent)}`;s("#feedbackAboutText").textContent=U;function A(){for(const T of p)T.checked=T.value===se.kind;n.placeholder=pt[se.kind],n.value=se.message,m.value=se.email,x.checked=se.about}function G(T,B=!1){g.textContent=T,g.dataset.variant=B?"error":"success",g.setAttribute("aria-live",B?"assertive":"polite")}function _(T,B){T.setAttribute("aria-invalid","true"),G(B,!0),T.focus()}i.addEventListener("input",()=>{var T;se={kind:((T=p.find(B=>B.checked))==null?void 0:T.value)==="bug"?"bug":"feedback",message:n.value,email:m.value,about:x.checked},n.placeholder=pt[se.kind],n.removeAttribute("aria-invalid"),m.removeAttribute("aria-invalid"),G("")}),i.addEventListener("submit",async T=>{if(T.preventDefault(),E.disabled)return;const B=se.message.trim(),C=se.email.trim();if(!B){_(n,"Write a message first.");return}if(!m.checkValidity()){_(m,"That email address doesn't look right. Fix it, or leave it empty.");return}const I=se;G(""),E.disabled=!0,E.textContent="Sending…";const $=await a.send({kind:I.kind,message:B,...C?{email:C}:{},...I.about?{about:U}:{}});if(E.disabled=!1,E.textContent="Send",$!=="sent"){G(ss[$],!0);return}se===I&&(se={...Ct(),email:I.email,about:I.about},A()),G(C?"Sent. Thank you! Any reply will come by email.":"Sent. Thank you!")}),A()}const is=4e3,ls=1600;function rs(){return`
    <div class="topoTeaser" role="group" aria-labelledby="topoTeaserTitle">
      <canvas aria-hidden="true"></canvas>
      <canvas aria-hidden="true"></canvas>
      <div class="topoTeaserText">
        <strong id="topoTeaserTitle">Topo generator</strong>
        <p>Roll topo wallpapers in any colors, for as long as you like.</p>
      </div>
      <button type="button" class="btn" data-action="open-topo-generator"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${Lo}</svg><span>Roll your own</span></button>
    </div>`}function ds(e,a){const s=e.querySelector(".topoTeaser"),i=s.querySelector("button"),p=i.querySelector("svg");let n=[...s.querySelectorAll("canvas")],m,x;async function E(){var N;const{paintTopoBanner:A,rollTopoColors:G,rollTopoMap:_}=await ze(async()=>{const{paintTopoBanner:k,rollTopoColors:v,rollTopoMap:c}=await import("./index-Nh5zfeFM.js");return{paintTopoBanner:k,rollTopoColors:v,rollTopoMap:c}},__vite__mapDeps([0,1,2,3]),import.meta.url),[T,B]=n,C=window.devicePixelRatio||1,I=Math.min(ls,Math.round(s.clientWidth*C)),$={map:_(),...G(Math.random,{light:!1,quiet:!1})};I>0&&(T.width=I,T.height=Math.round(I*s.clientHeight/s.clientWidth),await A(T,$)),!(m&&g())&&(m&&((N=p.animate)==null||N.call(p,[{rotate:"0deg"},{rotate:"360deg"}],{duration:700,easing:"ease-in-out"})),m=$,T.dataset.shown="",delete B.dataset.shown,n=[B,T],s.style.setProperty("--topo-teaser-glow",$.lines.at(-1)))}const g=()=>document.hidden||s.matches(":hover")||i.matches(":focus-visible")||jt(Kt),U=new IntersectionObserver(A=>{window.clearInterval(x),A.at(-1).isIntersecting&&(m||E(),window.matchMedia("(prefers-reduced-motion: reduce)").matches||(x=window.setInterval(()=>{g()||E()},is)))});return U.observe(s),s.addEventListener("click",()=>a(m)),{destroy(){U.disconnect(),window.clearInterval(x)}}}const cs=["folderFull","home","inbox","search","bookmarks","desktopSwitcher"];function Et(){return Xt()?["iconColor","logoColor"]:["iconColor"]}const ps={iconColor:["Icon color","For StartDesk's own icons, and Folders without a color of their own."],logoColor:["StartDesk icon color","For the icon on this browser tab."]},ut=e=>e[0].toUpperCase()+e.slice(1);function us(e,a,s){return`
    <div class="settingsRow coreColorRow">
      <div class="coreColorChoice">
        <div class="settingsRowText">
          <span class="label" id="${e}Label">${a}</span>
          <p class="fieldHelp">${s}</p>
        </div>
        <div class="coreColorSwatches" role="radiogroup" aria-labelledby="${e}Label" data-core-color="${e}"></div>
      </div>
      <div class="coreColorSamples" aria-hidden="true" data-core-color-samples="${e}"></div>
    </div>`}function bs(){return`
    <div class="settingsBodyContainer supporterBody">
      <header class="settingsPageIntro supporterIntro">
        <img class="supporterLogo" alt="" width="56" height="81" data-supporter-logo>
        <div>
          <h2>Support StartDesk</h2>
          <p data-supporter-intro></p>
        </div>
      </header>
      <div class="supporterPageOffer" data-supporter-offer></div>
      <section class="settingsSection" aria-labelledby="supporterPackTitle">
        <header class="settingsSectionHeader">
          <h2 id="supporterPackTitle">In the pack</h2>
          <p data-supporter-try></p>
        </header>
        <div class="settingsGroup">
          ${rs()}
          ${Et().map(e=>us(e,...ps[e])).join("")}
          <div class="settingsRow" role="group" data-supporter-only>
            <div class="settingsRowText">
              <span class="label">Your key</span>
              <p class="fieldHelp">Kept in this browser. The same key works in your other browsers too.</p>
            </div>
            <button type="button" class="btn" data-variant="outline" data-action="remove-supporter-key">Remove key</button>
          </div>
        </div>
      </section>
    </div>`}function hs(e){const{root:a,state:s,pack:i}=e,p=Et(),n=k=>a.querySelector(k),m=n("[data-supporter-logo]"),x=n("[data-supporter-intro]"),E=n("[data-supporter-try]"),g=n("[data-supporter-offer]"),U=n('[data-action="open-topo-generator"]');let A={};function G(k){return i.isSupporter()?s.getSettings()[k]:A[k]??"blue"}function _(k,v){i.isSupporter()?s.updateSettings({[k]:v}):A[k]=v,B()}function T(k,v){return k==="logoColor"?[it(v)]:cs.map(c=>Yt(c,{accent:nt[v]}))}function B(){m.src=it(G("logoColor"));for(const k of p){const v=G(k);for(const u of a.querySelectorAll(`[data-core-color="${k}"] button`)){const S=u.dataset.color===v;u.setAttribute("aria-checked",String(S)),u.tabIndex=S?0:-1}const c=[...a.querySelectorAll(`[data-core-color-samples="${k}"] img`)];T(k,v).forEach((u,S)=>{c[S].src=u})}}function C(k){const v=n(`[data-core-color="${k}"]`);v.append(...We.map(c=>{const u=document.createElement("button");return u.type="button",u.className="solidColorSwatch",u.setAttribute("role","radio"),u.setAttribute("aria-label",ut(c)),u.title=ut(c),u.dataset.color=c,u.style.setProperty("--swatch-color",nt[c]),u.addEventListener("click",()=>_(k,c)),u})),v.addEventListener("keydown",c=>{var D;const u={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[c.key];if(u===void 0)return;c.preventDefault();const S=We.length,R=We[(We.indexOf(G(k))+u+S)%S];_(k,R),(D=v.querySelector(`[data-color="${R}"]`))==null||D.focus()}),n(`[data-core-color-samples="${k}"]`).append(...T(k,"blue").map(()=>{const c=document.createElement("img");return c.alt="",c}))}function I(){const k=i.since(),v=k!==null;x.textContent=v?`Supporter since ${new Intl.DateTimeFormat(void 0,{month:"long",year:"numeric"}).format(k)}. Thank you.`:`StartDesk is free to use. For ${Do}, once, you can make your own topo wallpapers, change the icon colors, and turn off the supporter window.`,E.textContent=v?"":"Try any of it here first.",E.hidden=v;for(const c of a.querySelectorAll("[data-supporter-only]"))c.hidden=!v;v?g.replaceChildren():g.hasChildNodes()||g.append(Mo({pack:i,onUnlocked:()=>U.focus()}).element),g.hidden=v,B()}const $=i.onChange(()=>{if(i.isSupporter()&&Object.keys(A).length>0){const k=A;A={},s.updateSettings(k)}I()});p.forEach(C);const N=ds(a,e.openGenerator);return n('[data-action="remove-supporter-key"]').addEventListener("click",()=>{Ge(e.confirmHost,{message:"This turns the pack off in this browser. Your key keeps working, so you can enter it again here or somewhere else.",confirmLabel:"Remove key",onConfirm:()=>{i.lock().catch(()=>{})}})}),I(),{hydrate:I,destroy(){$(),N.destroy()}}}const gs=1e3,ms=640,fs=.9,vs=.85,Ee={general:"General",backup:"Backup",desktops:"Desktops",supporter:"Supporter",feedback:"Feedback",about:"About"},ks="This replaces all Settings and shortcuts and cannot be undone.",ws="This deletes this Desktop and cannot be undone. Its shortcuts go to the Recycle Bin.",ys={auto:"Auto fits the Desktop to the browser's available viewport.",fixed:"Fixed uses the width and height below; the Desktop can be moved.",scale:"Scale fits the Desktop to the window; dragging is disabled."};function tt(e){return ys[e]}const Ss=[{mode:"system",label:"System",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{mode:"light",label:"Light",lucide:"sun",svg:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'},{mode:"dark",label:"Dark",lucide:"moon",svg:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'}];function Ts(e){return`<div class="uiModeSwitcher" role="radiogroup" id="uiModeSwitcher" aria-labelledby="uiModeLabel" aria-describedby="uiModeHelp">${Ss.map(({mode:s,label:i,lucide:p,svg:n})=>{const m=s===e;return`<button type="button" role="radio" class="uiModeOption" data-ui-mode="${s}" aria-checked="${m}" tabindex="${m?0:-1}" aria-label="${i}" data-tooltip="${i}"><svg class="lucide lucide-${p}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg></button>`}).join("")}</div>`}const Cs=[{page:"general",lucide:"sliders-horizontal",svg:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>'},{page:"backup",lucide:"archive",svg:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>'},{page:"desktops",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{page:"supporter",lucide:"heart",svg:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>'}],Es=[{page:"feedback",lucide:"message-square",svg:'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>'},{page:"about",lucide:"info",svg:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'}];function bt(e){return e.map(({page:a,lucide:s,svg:i})=>{const p=Ee[a];return`<li><button type="button" id="settingsTab${p}" data-settings-page="${a}"${a==="general"?' data-active="true" aria-current="page"':""} aria-controls="settingsPage${p}" data-tooltip="${p}" data-side="right"><svg class="lucide lucide-${s}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg><span>${p}</span></button></li>`}).join("")}const Dt="custom",Mt="Set your own columns and rows, from 1 to 100 each.",Ds=" — too small for the shortcuts on this Desktop";function Ms(){return[...Ze.map(e=>`<option value="${e.id}">${e.label}</option>`),`<option value="${Dt}">Custom</option>`].join("")}function Ls(e,a){var s;return((s=wt(e,a))==null?void 0:s.help)??Mt}function Is(e){return e?`
              <section class="settingsSection" aria-labelledby="opensTitle">
                <header class="settingsSectionHeader">
                  <h2 id="opensTitle">Your StartDesk</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" data-opens-stat>${Eo(e)}</span>
                      <p class="fieldHelp">Counts each new tab where you saw StartDesk, in this browser only. Nobody else sees it.</p>
                    </div>
                  </div>
                </div>
              </section>`:""}function xs(e,a,s,i,p,n){const m=Cs.filter(({page:g})=>g!=="supporter"||p),x=Es.filter(({page:g})=>g!=="feedback"||n),E=bo().map(g=>`<option value="${g.id}"${g.id===e.activeStyleProfileId?" selected":""}>${g.displayName}</option>`).join("");return`
    <div class="settingsContainer ${ho}">
      <aside id="settingsSidebar" class="sidebar settingsSidebar" data-side="left" data-sidebar-initialized>
        <nav aria-label="Settings navigation">
          <section>
            <div role="group" aria-labelledby="settingsNavigationLabel">
              <h3 id="settingsNavigationLabel">Pages</h3>
              <ul>${bt(m)}</ul>
            </div>
            <div role="group" class="settingsSidebarFoot" aria-label="About StartDesk">
              <ul>${bt(x)}</ul>
            </div>
          </section>
        </nav>
      </aside>
      <main class="settingsMain">
        <header class="settingsPageHeader">
          <p class="settingsEyebrow">Settings</p>
          <h1 id="settingsPageTitle">General</h1>
        </header>
        <section class="settingsPage" id="settingsPageGeneral" aria-labelledby="settingsPageTitle">
            <div class="settingsBodyContainer">
              <section class="settingsSection" aria-labelledby="displaySettingsTitle">
                <header class="settingsSectionHeader">
                  <h2 id="displaySettingsTitle">Desktop display</h2>
                  <p>Choose how the Desktop fits inside the browser window.</p>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="displayMode">Display mode</label>
                      <p id="displayModeHelp" class="fieldHelp">${tt(e.displayMode)}</p>
                    </div>
                    <select class="select" name="displayMode" id="displayMode" aria-describedby="displayModeHelp">
                      <option value="auto">Auto</option>
                      <option value="fixed">Fixed</option>
                      <option value="scale">Scale</option>
                    </select>
                  </div>
                  <div class="fixedDisplayInputContainer settingsRow">
                    <div class="settingsRowText">
                      <span class="label">Size in pixels</span>
                      <p class="fieldHelp">The Desktop's width and height when Display mode is Fixed.</p>
                    </div>
                    <div class="settingsRowControl">
                      <div class="settingsControlField">
                        <label class="settingsControlLabel" for="fixedWidthInput">Width</label>
                        <input class="input" type="number" id="fixedWidthInput" value="${e.fixedWidth}" placeholder="1920" step="1">
                      </div>
                      <div class="settingsControlField">
                        <label class="settingsControlLabel" for="fixedHeightInput">Height</label>
                        <input class="input" type="number" id="fixedHeightInput" value="${e.fixedHeight}" placeholder="1080" step="1">
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section class="settingsSection desktopSizeSection" aria-labelledby="desktopSizeTitle">
                <header class="settingsSectionHeader">
                  <h2 id="desktopSizeTitle">Desktop size</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="desktopGridPreset">Grid size</label>
                      <p id="desktopGridPresetHelp" class="fieldHelp">${Ls(e.desktopColumns,e.desktopRows)}</p>
                    </div>
                    <select class="select" name="desktopGridPreset" id="desktopGridPreset" aria-describedby="desktopGridPresetHelp">
                      ${Ms()}
                    </select>
                  </div>
                  <div class="settingsRow gridSizeInputsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label">Columns and rows</span>
                      <p id="desktopSizeHelp" class="fieldHelp">${yt(e.desktopColumns,e.desktopRows,s)}</p>
                    </div>
                    <div class="settingsRowControl">
                      <div class="settingsControlField">
                        <label class="settingsControlLabel" for="desktopColumns">Columns</label>
                        <input class="input" type="number" id="desktopColumns" value="${e.desktopColumns}" min="1" max="100" step="1" aria-describedby="desktopSizeHelp">
                      </div>
                      <div class="settingsControlField">
                        <label class="settingsControlLabel" for="desktopRows">Rows</label>
                        <input class="input" type="number" id="desktopRows" value="${e.desktopRows}" min="1" max="100" step="1" aria-describedby="desktopSizeHelp">
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section class="settingsSection" aria-labelledby="backdropTitle">
                <header class="settingsSectionHeader">
                  <h2 id="backdropTitle">Desktop background</h2>
                  <p id="backdropDesktopsHint">Click a Desktop to see it and change it. Check more to change them together.</p>
                </header>
                <div class="settingsGroup">
                  ${qo()}
                  ${es(e)}
                </div>
              </section>

              <section class="settingsSection" aria-labelledby="appearanceTitle">
                <header class="settingsSectionHeader">
                  <h2 id="appearanceTitle">Appearance</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="styleProfile">Style Profile</label>
                      <p class="fieldHelp">Customize how shortcuts look on the Desktop.</p>
                    </div>
                    <select class="select" name="styleProfile" id="styleProfile">
                      ${E}
                    </select>
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" id="uiModeLabel">UI mode</span>
                      <p id="uiModeHelp" class="fieldHelp">Light, dark, or follow the system, for StartDesk's menus and windows only.</p>
                    </div>
                    ${Ts(e.uiMode)}
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="uiScale">UI scale</label>
                      <p id="uiScaleHelp" class="fieldHelp">Scales menus and windows only; shortcuts and Tiles keep their sizes.</p>
                    </div>
                    <input class="input" type="number" id="uiScale" value="${e.uiScale}" min="${go}" max="${mo}" step="0.01" aria-describedby="uiScaleHelp">
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="fontScale">Shortcut label scale</label>
                      <p id="fontScaleHelp" class="fieldHelp">Scales shortcut labels only; UI scale changes menus and windows.</p>
                    </div>
                    <input class="input" type="number" id="fontScale" value="${a}" min="0.5" max="3" step="0.01" aria-describedby="fontScaleHelp">
                  </div>
                </div>
              </section>

              <section class="settingsSection" aria-labelledby="cardsSettingsTitle">
                <header class="settingsSectionHeader">
                  <h2 id="cardsSettingsTitle">Shortcuts</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="cardOpenMode">Open shortcuts with</label>
                      <p id="cardOpenModeHelp" class="fieldHelp">With double click, one click selects a shortcut and a second click opens it.</p>
                    </div>
                    <select class="select" name="cardOpenMode" id="cardOpenMode" aria-describedby="cardOpenModeHelp">
                      <option value="singleClick">Single click</option>
                      <option value="doubleClick">Double click</option>
                    </select>
                  </div>
                  <div class="settingsRow cardDoubleClickRow" role="group" hidden>
                    <div class="settingsRowText">
                      <label class="label" for="cardDoubleClickMs">Double-click speed</label>
                      <p id="cardDoubleClickMsHelp" class="fieldHelp">The longest gap between two clicks that still opens a shortcut.</p>
                    </div>
                    <div class="settingsSlider">
                      <input class="input" type="range" id="cardDoubleClickMs" min="${fo}" max="${vo}" step="50" value="${e.cardDoubleClickMs}" aria-describedby="cardDoubleClickMsHelp">
                      <output for="cardDoubleClickMs" id="cardDoubleClickMsValue" class="settingsSliderValue"></output>
                    </div>
                  </div>
                  ${wo().addToStartDeskMenu?`<div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="addToStartDeskMenu">Add to StartDesk</label>
                      <p id="addToStartDeskMenuHelp" class="fieldHelp">Right-click a page to add it as a shortcut, or its tab group as a Folder, on the current Desktop.</p>
                    </div>
                    <input type="checkbox" class="input" id="addToStartDeskMenu" aria-describedby="addToStartDeskMenuHelp">
                  </div>`:""}
                </div>
              </section>

              <section class="settingsSection" aria-labelledby="browserTabTitle">
                <header class="settingsSectionHeader">
                  <h2 id="browserTabTitle">Browser tab</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="tabTitleMode">Tab title</label>
                      <p id="tabTitleModeHelp" class="fieldHelp">The text the browser shows on this page's tab.</p>
                    </div>
                    <select class="select" name="tabTitleMode" id="tabTitleMode" aria-describedby="tabTitleModeHelp">
                      <option value="startdesk">StartDesk</option>
                      <option value="newTab">New Tab</option>
                      <option value="custom">Custom</option>
                    </select>
                  </div>
                  <div class="settingsRow customTabTitleRow" role="group" hidden>
                    <div class="settingsRowText">
                      <label class="label" for="customTabTitle">Custom title</label>
                      <p id="customTabTitleHelp" class="fieldHelp">Leave empty to show StartDesk.</p>
                    </div>
                    <input class="input" type="text" id="customTabTitle" maxlength="${ko}" placeholder="StartDesk" spellcheck="false" aria-describedby="customTabTitleHelp">
                  </div>
                </div>
              </section>

              <section class="settingsSection" aria-labelledby="helpSettingsTitle">
                <header class="settingsSectionHeader">
                  <h2 id="helpSettingsTitle">Help</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label">Keyboard shortcuts</span>
                      <p class="fieldHelp">See every keyboard shortcut. Press ${yo("help")} on the Desktop to open it anytime.</p>
                    </div>
                    <button type="button" class="btn" data-variant="outline" data-action="show-shortcuts">Show All</button>
                  </div>
                </div>
              </section>
              ${Is(i)}
            </div>
        </section>
        <section class="settingsPage" id="settingsPageBackup" aria-labelledby="settingsPageTitle" hidden>
            <div class="settingsBodyContainer backupBody">
              <header class="settingsPageIntro">
                <h2>Backup and Restore</h2>
                <p>Move a complete StartDesk configuration between browsers.</p>
              </header>
              <div class="alert backupScope" role="note">
                <strong>Backup contents</strong>
                <p>Included: Settings, Style Overlay, current Desktop, and every Desktop's shortcuts.</p>
                <p>Excluded: Wallpaper and Custom Icon images (they stay in this browser; topo maps are drawn again) and saved Site Favicons (they load again).</p>
              </div>
              <button type="button" class="btn menuButton" data-variant="outline" id="copyBackupButton">Copy backup</button>
              <div class="backupPasteGroup field">
                <label class="label" for="backupPasteField">Restore</label>
                <textarea id="backupPasteField" class="textarea backupPasteField" spellcheck="false" aria-describedby="backupPasteHelp"></textarea>
                <p id="backupPasteHelp" class="fieldHelp">Paste a StartDesk backup here, then choose Restore.</p>
              </div>
              <button type="button" class="btn menuButton" data-variant="destructive" id="restoreBackupButton">Restore</button>
              <p class="alert backupStatus" id="backupStatus" role="status" aria-live="polite" hidden></p>
            </div>
        </section>
        <section class="settingsPage" id="settingsPageDesktops" aria-labelledby="settingsPageTitle" hidden>
            <div class="settingsBodyContainer desktopsBody">
              <header class="settingsPageIntro">
                <h2>Desktops</h2>
                <p class="desktopsNote">Separate Desktops for work, home, or anything else.<br> To switch, close this window, then hold <kbd class="kbd">${So()?"⌥":"Alt"}</kbd> or press <kbd class="kbd">1</kbd>–<kbd class="kbd">9</kbd>.</p>
              </header>
              <ul class="desktopManageList item-group" data-desktop-list></ul>
            </div>
        </section>
        ${n?`<section class="settingsPage" id="settingsPageFeedback" aria-labelledby="settingsPageTitle" hidden>${as()}</section>`:""}
        <section class="settingsPage" id="settingsPageAbout" aria-labelledby="settingsPageTitle" hidden>${Uo()}</section>
        ${p?`<section class="settingsPage" id="settingsPageSupporter" aria-labelledby="settingsPageTitle" hidden>${bs()}</section>`:""}
      </main>
    </div>
  `}function Ae(e){Co(e.getShownSettings(),e.getResolvedAppearance())}function Rs(e){var i;const a=document.getElementById(e),s=(i=a==null?void 0:a.closest(".settingsPage"))==null?void 0:i.parentElement;a&&s&&(s.scrollTop+=a.getBoundingClientRect().top-s.getBoundingClientRect().top)}function Lt(){const e=document.documentElement;return{width:e.clientWidth||window.innerWidth||0,height:e.clientHeight||window.innerHeight||0}}function ht(e){const a=Lt();return e?{width:Math.min(e.width,a.width),height:Math.min(e.height,a.height)}:{width:Math.min(Math.round(a.width*fs),gs),height:Math.min(Math.round(a.height*vs),ms)}}function gt(e){const a=document.querySelector(".fixedDisplayInputContainer");a&&(a.style.display=e==="fixed"?"flex":"none")}function Je(e,a,s){const i=document.getElementById("desktopSizeHelp");i&&(i.textContent=yt(e,a,s))}function As(e){return e==="fixed"||e==="scale"||e==="auto"?e:"auto"}function Se(e,a){const s=Number(e.value);return Number.isFinite(s)?s:a}function mt(e,a){const s=e.getBoundingClientRect();return a<s.top+s.height/2}function Te(e){for(const s of Object.keys(Ee)){const i=Ee[s],p=document.getElementById(`settingsTab${i}`),n=document.getElementById(`settingsPage${i}`);if(!p||!n)continue;const m=s===e;p.dataset.active=m?"true":"false",m?p.setAttribute("aria-current","page"):p.removeAttribute("aria-current"),m&&n.hidden&&n.parentElement&&(n.parentElement.scrollTop=0),n.hidden=!m}const a=document.getElementById("settingsPageTitle");a&&(a.textContent=Ee[e])}function Ce(e,a,s){e.textContent=a,e.dataset.status=s,e.dataset.variant=s==="error"?"destructive":s,e.setAttribute("aria-live",s==="error"?"assertive":"polite"),e.hidden=a===""}async function Bs(e,a,s){try{await navigator.clipboard.writeText(e),Ce(s,"Copied backup.","success")}catch{a.value=e,Ce(s,"Clipboard blocked - copy the text below.","error")}}async function Ns(e,a="general",s={}){var f,l,b;const i=s.feedbackPort===void 0?Po():s.feedbackPort,p=s.pack??null,n=a==="backdrop"?"general":a,m=await e.readOpens().catch(()=>null);if(!await Jt(xe))return;let x=Xe(e.getCards().map(t=>t.position));const E=document.activeElement instanceof HTMLElement?document.activeElement:null;function g(t){t.code!=="Escape"||C.body.querySelector(".confirmOverlay")||(t.preventDefault(),uo(xe))}let U=null,A=!0;function G(){var h;const t=ht(U),d=Lt();A=!0,(h=C.resize)==null||h.call(C,t.width,t.height),A=!1;const w=Math.max(0,d.width-t.width),P=Math.max(0,d.height-t.height),M=(L,y)=>L>=0&&L<=y?L:U?Math.min(Math.max(L,0),y):Math.round(y/2);C.x=M(C.x,w),C.y=M(C.y,P),C.move()}let _;const T=ht(null),B=Zt(),C=Qt({id:`winbox-${xe}`,title:"Settings",x:"center",y:"center",width:T.width,minwidth:B.width,height:T.height,minheight:B.height,maxwidth:Number.MAX_SAFE_INTEGER,maxheight:Number.MAX_SAFE_INTEGER,class:[eo,"no-min","no-max","no-full"],onresize(t,d){A||(U={width:t,height:d})},onclose(){to(xe),_==null||_(),ee==null||ee.destroy(),document.removeEventListener("keydown",g),window.removeEventListener("resize",G),E!=null&&E.isConnected&&E.focus()}});A=!1;const I=C.body.parentElement;I==null||I.setAttribute("role","dialog"),I==null||I.setAttribute("aria-modal","true"),I==null||I.setAttribute("aria-label","Settings"),document.addEventListener("keydown",g),oo(xe,C),so(C),C.body.insertAdjacentHTML("beforeend",xs(e.getSettings(),e.getResolvedAppearance().tokens.cardLabelScale,x,m,p!==null,i!==null));const $=C.body.querySelector(".settingsContainer")??C.body;Io($),C.body.onmousedown=t=>{t.stopPropagation()},ao(C),window.addEventListener("resize",G);const N=document.getElementById("displayMode"),k=document.getElementById("fixedWidthInput"),v=document.getElementById("fixedHeightInput"),c=document.getElementById("desktopColumns"),u=document.getElementById("desktopRows"),S=document.getElementById("desktopGridPreset"),R=document.getElementById("desktopGridPresetHelp"),D=document.getElementById("styleProfile"),W=document.getElementById("uiModeSwitcher"),q=Array.from(W.querySelectorAll("[data-ui-mode]")),O=document.getElementById("uiScale"),K=document.getElementById("fontScale"),X=document.getElementById("cardOpenMode"),J=document.getElementById("cardDoubleClickMs"),ie=document.getElementById("cardDoubleClickMsValue"),Be=C.body.querySelector(".cardDoubleClickRow"),ce=document.getElementById("addToStartDeskMenu"),V=document.getElementById("tabTitleMode"),pe=document.getElementById("customTabTitle"),ue=C.body.querySelector(".customTabTitleRow"),Z=C.body.querySelector('[data-action="show-shortcuts"]'),F=document.getElementById("displayModeHelp");function De(){ie.textContent=`${e.getSettings().cardDoubleClickMs}ms`,et(J)}function j(t){e.updateSettings(t),Ae(e)}function $e(t){e.updateStyleOverlay(t),Ae(e)}function ve(){const t=e.getSettings().uiMode;for(const d of q){const w=d.dataset.uiMode===t;d.setAttribute("aria-checked",String(w)),d.tabIndex=w?0:-1}}function ke(t){const d=t.dataset.uiMode;d!==e.getSettings().uiMode&&j({uiMode:d}),ve()}function me(t){x=Xe(e.getCards().map(M=>M.position));const{desktopColumns:d,desktopRows:w}=e.getSettings(),P=t==="custom"?null:wt(d,w);for(const M of S.options){const h=Ze.find(y=>y.id===M.value);if(!h)continue;const L=To(h.columns,h.rows,x);M.disabled=!L,M.textContent=L?h.label:`${h.label}${Ds}`}S.value=(P==null?void 0:P.id)??Dt,R.textContent=(P==null?void 0:P.help)??Mt,c.disabled=P!==null,u.disabled=P!==null,c.value=String(d),u.value=String(w),Je(d,w,x)}function we(){const t=e.getSettings();N.value=t.displayMode,k.value=String(t.fixedWidth),v.value=String(t.fixedHeight),me("match"),D.value=e.getResolvedAppearance().profileId,O.value=String(t.uiScale),K.value=String(e.getResolvedAppearance().tokens.cardLabelScale),X.value=t.cardOpenMode,Be.hidden=t.cardOpenMode!=="doubleClick",J.value=String(t.cardDoubleClickMs),De(),ce&&(ce.checked=t.addToStartDeskMenu),V.value=t.tabTitleMode,pe.value=t.customTabTitle,ue.hidden=t.tabTitleMode!=="custom",ve(),F&&(F.textContent=tt(t.displayMode)),gt(t.displayMode)}we(),S.addEventListener("change",()=>{const t=Ze.find(d=>d.id===S.value);if(!t){me("custom");return}j({desktopColumns:t.columns,desktopRows:t.rows}),me("match")}),N.addEventListener("change",()=>{const t=As(N.value);j({displayMode:t}),F&&(F.textContent=tt(t)),gt(t)}),k.addEventListener("input",()=>{j({fixedWidth:Se(k,e.getSettings().fixedWidth)})}),v.addEventListener("input",()=>{j({fixedHeight:Se(v,e.getSettings().fixedHeight)})}),c.addEventListener("input",()=>{const t=e.getSettings(),d=no(Se(c,t.desktopColumns),t.desktopRows,x);c.value=String(d),j({desktopColumns:d});const w=e.getSettings();Je(w.desktopColumns,w.desktopRows,x)}),u.addEventListener("input",()=>{const t=e.getSettings(),d=io(Se(u,t.desktopRows),t.desktopColumns,x);u.value=String(d),j({desktopRows:d});const w=e.getSettings();Je(w.desktopColumns,w.desktopRows,x)});const Q=jo({root:$,state:e,siteFaviconStore:s.siteFaviconStore,onView:()=>{fe.hydrate(),me("match")}});_=()=>Q.destroy();function Me(t,d){ze(async()=>{const{openTopoGenerator:w}=await import("./topoGenerator-Bs65eshj.js");return{openTopoGenerator:w}},__vite__mapDeps([4,2,3,1,0,5,6]),import.meta.url).then(({openTopoGenerator:w})=>w({state:e,pack:t,start:d,desktops:()=>$.isConnected?Q.selected():[e.getCurrentDesktopId()],onChange:()=>{Ae(e),$.isConnected&&(Q.refresh(),fe.hydrate(),ee==null||ee.hydrate())}}))}const ee=p?hs({root:document.getElementById("settingsPageSupporter"),confirmHost:$,state:e,pack:p,openGenerator:t=>Me(p,t)}):null,fe=ts({root:$,getBackdrop:()=>ft(e.getShownSettings()),commit:t=>{e.updateDesktopBackdrops(Q.selected(),t),Ae(e),Q.refresh()},forgetWallpaper:t=>e.forgetWallpaper(t),...p?{makeTopo:()=>Me(p)}:{},confirmRemove:t=>Ge($,{message:Zo,confirmLabel:"Remove",onConfirm:t})});D.addEventListener("change",()=>{j({activeStyleProfileId:D.value}),K.value=String(e.getResolvedAppearance().tokens.cardLabelScale)}),W.addEventListener("click",t=>{const d=t.target.closest("[data-ui-mode]");d&&ke(d)}),W.addEventListener("keydown",t=>{const d=t.key==="ArrowRight"||t.key==="ArrowDown"?1:t.key==="ArrowLeft"||t.key==="ArrowUp"?-1:0,w=q.indexOf(t.target);if(d===0||w===-1)return;t.preventDefault();const P=q.length,M=q[(w+d+P)%P];ke(M),M.focus()}),O.addEventListener("input",()=>{const t=lo(Se(O,e.getSettings().uiScale));O.value=String(t),j({uiScale:t})}),K.addEventListener("input",()=>{let t=Se(K,e.getResolvedAppearance().tokens.cardLabelScale);t<.5&&(t=.5),t>3&&(t=3),K.value=String(t),$e({cardLabelScale:t})}),X.addEventListener("change",()=>{ro(X.value)&&(j({cardOpenMode:X.value}),Be.hidden=X.value!=="doubleClick")}),J.addEventListener("input",()=>{j({cardDoubleClickMs:co(Number(J.value))}),De()}),ce==null||ce.addEventListener("change",()=>{j({addToStartDeskMenu:ce.checked})}),V.addEventListener("change",()=>{const t=po(V.value)?V.value:"startdesk";j({tabTitleMode:t}),ue.hidden=t!=="custom",t==="custom"&&pe.focus()}),pe.addEventListener("input",()=>{j({customTabTitle:pe.value})}),Z.addEventListener("click",t=>{t.preventDefault(),ze(async()=>{const{openShortcuts:d}=await import("./shortcuts-CNIpvA92.js");return{openShortcuts:d}},__vite__mapDeps([7,2,3]),import.meta.url).then(({openShortcuts:d})=>d())});const qe=document.getElementById("settingsTabGeneral"),Pe=document.getElementById("settingsTabBackup"),Le=document.getElementById("settingsTabDesktops"),He=document.getElementById("copyBackupButton"),le=document.getElementById("backupPasteField"),re=document.getElementById("backupStatus"),Ve=document.getElementById("restoreBackupButton"),ye=document.querySelector("#settingsPageDesktops [data-desktop-list]");let ae=null,be=null;function _e(){ae=null;for(const t of ye.children)t.classList.remove("desktopDragSource","desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position"),t.removeAttribute("aria-grabbed"),t instanceof HTMLElement&&(t.draggable=!1)}function Ie(t,d,w,P){t.addEventListener("dragenter",M=>{M.preventDefault()}),t.addEventListener("dragover",M=>{if(ae===null)return;M.preventDefault();const h=w!==null&&mt(t,M.clientY);t.classList.toggle("desktopDropAbove",h),t.classList.toggle("desktopDropBelow",!h),t.dataset.dropPosition=h?"above":"below"}),t.addEventListener("dragleave",()=>{t.classList.remove("desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position")}),t.addEventListener("drop",M=>{M.preventDefault();const h=ae;if(_e(),h===null)return;const L=P.findIndex(te=>(te==null?void 0:te.id)===h);if(L===-1||L===d)return;let y=d;w!==null&&(y=mt(t,M.clientY)?L<d?d-1:d:L<d?d:d+1,y=Math.max(0,Math.min(y,lt-1))),e.moveDesktopToSlot(h,y),o()})}function o(){const t=e.listDesktopSlots(),d=e.getCurrentDesktopId();be!==null&&!t.some(h=>(h==null?void 0:h.id)===be)&&(be=null);const w=t.filter(h=>h!==null).length<=1,P=t.some(h=>h===null),M=t.find(h=>(h==null?void 0:h.id)===be)??null;ye.classList.toggle("desktopCopyPending",M!==null),ye.replaceChildren(...t.map((h,L)=>{const y=document.createElement("li");y.classList.add("desktopManageRow","item"),y.dataset.variant="outline",y.dataset.size="sm",y.dataset.desktopSlot=String(L);const te=document.createElement("span");if(te.className="desktopNumberBadge",te.textContent=String(L+1),h!==null&&(te.title=`Press ${L+1} to switch to this Desktop`),h===null){y.classList.add("emptyDesktopSlot"),y.dataset.active="false",te.setAttribute("aria-label",`Desktop slot ${L+1} is empty`),te.title=`Desktop slot ${L+1} is empty`;const H=document.createElement("span");if(H.className="emptyDesktopLabel",H.textContent="Empty",Ie(y,L,null,t),y.append(te,H),M!==null){const z=document.createElement("button");z.type="button",z.classList.add("btn","menuButton","copyDesktopAtButton"),z.dataset.variant="outline",z.textContent="Copy here",z.title=`Copy ${M.name} to slot ${L+1}`,z.addEventListener("click",()=>{e.copyDesktopToSlot(M.id,L)!==null&&(be=null),o()}),y.append(z)}else{const z=document.createElement("button");z.type="button",z.classList.add("btn","menuButton","createDesktopAtButton"),z.dataset.variant="outline",z.textContent="Create Desktop",z.title=`Create a Desktop in slot ${L+1}`,z.addEventListener("click",()=>{e.createDesktopAt(L),o()}),y.append(z)}return y}y.dataset.desktopId=h.id;const Oe=(M==null?void 0:M.id)===h.id,ot=M!==null;y.classList.toggle("desktopCopySource",Oe),h.id===d?(y.classList.add("activeDesktopRow"),y.dataset.active="true"):y.dataset.active="false";const he=document.createElement("input");he.type="checkbox",he.className="input activeDesktopCheckbox",he.checked=h.id===d,he.setAttribute("aria-label",`Make ${h.name} the active Desktop`),he.title="Switch to this Desktop",he.addEventListener("change",()=>{var H;if(!he.checked){o();return}e.switchToDesktopAt(L),o(),(H=document.querySelector(`#settingsPageDesktops [data-desktop-id="${h.id}"] .activeDesktopCheckbox`))==null||H.focus()});const de=document.createElement("span");de.className="dragHandle",de.setAttribute("role","button"),de.tabIndex=0,de.setAttribute("aria-label",`Drag ${h.name} to reorder Desktops`),de.title="Drag to reorder",de.addEventListener("mousedown",()=>{y.draggable=!0}),de.addEventListener("mouseup",()=>{y.draggable=!1}),de.addEventListener("keydown",H=>{if(H.code!=="ArrowUp"&&H.code!=="ArrowDown")return;H.preventDefault();const z=H.code==="ArrowUp"?-1:1,Fe=L+z;if(Fe<0||Fe>=lt)return;e.moveDesktopToSlot(h.id,Fe),o();const je=document.querySelector(`[data-desktop-id="${h.id}"] .dragHandle`);je==null||je.focus()});let Ne=h.name;const st=()=>{if(Y.value.trim()===""){Y.value=Ne;return}e.renameDesktop(h.id,Y.value),Ne=Y.value},Y=document.createElement("input");Y.type="text",Y.classList.add("input","desktopRenameInput"),Y.setAttribute("aria-label",`${h.name} Desktop name`),Y.spellcheck=!1,Y.value=Ne,Y.addEventListener("blur",st),Y.addEventListener("keydown",H=>{H.key==="Enter"?(H.preventDefault(),st()):H.key==="Escape"&&(H.preventDefault(),H.stopPropagation(),Y.value=Ne)});const ne=document.createElement("button");ne.type="button",ne.classList.add("btn","menuButton","desktopDeleteButton"),ne.dataset.variant="destructive",ne.textContent="Delete",w?(ne.disabled=!0,ne.title="At least one Desktop must remain."):ot&&(ne.disabled=!0,ne.title="Finish or cancel the copy first."),ne.addEventListener("click",()=>{Ge($,{message:ws,confirmLabel:"Delete Desktop",onConfirm:()=>{e.deleteDesktop(h.id),o()}})});const oe=document.createElement("button");return oe.type="button",oe.classList.add("btn","menuButton","desktopCopyButton"),oe.dataset.variant="outline",oe.textContent=Oe?"Cancel":"Copy",Oe?oe.title="Cancel copying this Desktop":ot?(oe.disabled=!0,oe.title="Finish or cancel the copy first."):P?oe.title="Choose an empty slot for a copy of this Desktop":(oe.disabled=!0,oe.title="No empty Desktop slots available"),oe.addEventListener("click",()=>{var H;be=Oe?null:h.id,o(),(H=document.querySelector(`#settingsPageDesktops [data-desktop-id="${h.id}"] .desktopCopyButton`))==null||H.focus()}),y.addEventListener("dragstart",H=>{ae=h.id,y.classList.add("desktopDragSource"),y.setAttribute("aria-grabbed","true"),H.dataTransfer&&(H.dataTransfer.setData("text/plain",h.id),H.dataTransfer.effectAllowed="move")}),y.addEventListener("dragend",_e),Ie(y,L,h.id,t),y.append(he,de,te,Y,ne,oe),y}))}function r(){o(),Te("desktops")}qe.addEventListener("click",()=>{Q.hydrate(),fe.hydrate(),Te("general")}),Pe.addEventListener("click",()=>{Te("backup")}),Le.addEventListener("click",r),i&&ns(document.getElementById("settingsPageFeedback"),i);for(const t of["feedback","about"])(f=document.getElementById(`settingsTab${Ee[t]}`))==null||f.addEventListener("click",()=>Te(t));(l=document.getElementById("settingsTabSupporter"))==null||l.addEventListener("click",()=>{ee==null||ee.hydrate(),Te("supporter")}),n==="desktops"?r():n!=="general"&&Te(n),(b=document.getElementById(`settingsTab${Ee[n]}`))==null||b.focus(),a==="backdrop"&&(Rs("backdropTitle"),Q.focus()),He.addEventListener("click",()=>{Bs(e.exportBackup(),le,re)}),Ve.addEventListener("click",()=>{const t=le.value;if(t.trim()===""){Ce(re,"Paste a backup first.","error");return}Ge($,{message:ks,confirmLabel:"Restore",onCancel:()=>{Ce(re,"Restore cancelled.","info")},onConfirm:()=>{const d=e.restoreBackup(t);if(!d.ok){Ce(re,d.reason,"error");return}le.value="",Ce(re,"Restored. Settings and shortcuts replaced.","success"),x=Xe(e.getCards().map(w=>w.position)),we(),Q.hydrate(),fe.hydrate(),o(),Ae(e)}})})}export{Ns as openSettings};
