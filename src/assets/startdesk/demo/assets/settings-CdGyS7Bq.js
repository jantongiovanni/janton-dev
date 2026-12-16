const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./shortcuts-B-Q1P5wF.js","./index-CQGWaY4a.js"])))=>i.map(i=>d[i]);
import{g as at,i as ot,S as Xe,a as lt,c as it,b as nt,W as dt,d as rt,e as ct,f as pt,h as Le,p as ut,I as bt,j as We,k as je,l as gt,r as ht,m as Ie,n as mt,o as ge,u as vt,q as ft,s as wt,t as kt,D as Pe,v as yt,w as St,x as Ct,y as Et,z as Tt,A as Dt,_ as Mt,B as Be,C as Lt,E as It,F as Bt,U as Rt,G as xt,H as Ht,J as Pt,K as $t,L as At,M as _t,N as Ke,O as Ot,P as Nt,Q as Fe}from"./index-CQGWaY4a.js";import{e as Gt}from"./styledSelect-B0dU4NQw.js";function Ye(t,r,l){const c=(l<0?0:l)+1;return`Cards can occupy up to ${t*r} Tiles. The grid cannot shrink below the last Card on this Desktop (Tile ${c}).`}const Wt={color:"Solid color",picture:"Picture",slideshow:"Slideshow"},Ze={color:"A single color fills the Desktop.",picture:"One Wallpaper fills the Desktop. Images stay in this browser only; they do not sync and are not part of a Backup.",slideshow:"Every selected Wallpaper takes a turn; click one to leave it out. Images stay in this browser only; they do not sync and are not part of a Backup."},$e="Or drop image files here.",Ft='<svg class="lucide lucide-save" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>',Ue={fill:"Fill",fit:"Fit",stretch:"Stretch",tile:"Tile",center:"Center"},Ut=[{label:"Common",modes:[["normal","Normal (none)"],["multiply","Multiply"],["screen","Screen"],["overlay","Overlay"]]},{label:"More effects",modes:[["darken","Darken"],["lighten","Lighten"],["color-dodge","Color dodge"],["color-burn","Color burn"],["hard-light","Hard light"],["soft-light","Soft light"],["difference","Difference"],["exclusion","Exclusion"],["hue","Hue"],["saturation","Saturation"],["color","Color"],["luminosity","Luminosity"]]}],zt="This removes the image from this browser and cannot be undone.";function Vt(t){if(t===je)return"New tab";if(t<60)return`${t} minute${t===1?"":"s"}`;if(t<1440){const r=t/60;return`${r} hour${r===1?"":"s"}`}return"1 day"}function Ae(t){return t===je?"Each new tab shows the next picture.":"Open tabs switch on schedule; a new tab shows the current picture."}function Re(t,r,l){return t.map(c=>`<option value="${c}"${c===l?" selected":""}>${r(c)}</option>`).join("")}function A(...t){return`data-backdrop-modes="${t.join(" ")}"`}function qt(t){const r=Re(["color","picture","slideshow"],p=>Wt[p],t.backdropMode),l=Re(Object.keys(Ue),p=>Ue[p],t.wallpaperFit),c=Re(Xe,Vt,t.slideshowMinutes),h=Ut.map(p=>`<optgroup label="${p.label}">${p.modes.map(([f,b])=>`<option value="${f}"${f===t.backgroundBlendMode?" selected":""}>${b}</option>`).join("")}</optgroup>`).join("");return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <label class="label" for="backdropMode">Background</label>
        <p id="backdropModeHelp" class="fieldHelp">${Ze[t.backdropMode]}</p>
      </div>
      <select class="select" id="backdropMode" aria-describedby="backdropModeHelp">${r}</select>
    </div>
    <div class="backdropPickerRow">
      <div class="backdropPicker" data-wallpaper-dropzone>
        <div class="wallpaperPreview" data-wallpaper-preview aria-hidden="true">
          <div class="wallpaperPreviewImage"></div>
        </div>
        <div class="backdropPanel" ${A("color")}>
          <span class="label" id="solidColorLabel">Choose a color</span>
          <div class="solidColorSwatches" role="radiogroup" aria-labelledby="solidColorLabel" data-solid-swatches></div>
          <div class="backdropPanelActions">
            <button type="button" class="btn" data-variant="outline" data-size="sm" id="customColorButton">Custom color</button>
            <input type="color" id="customColorInput" class="visuallyHiddenColor" tabindex="-1" aria-hidden="true" value="${t.solidColor}">
          </div>
        </div>
        <div class="backdropPanel" ${A("picture","slideshow")}>
          <span class="label" id="wallpaperGalleryLabel" data-wallpaper-gallery-label>Wallpapers</span>
          <ul class="wallpaperGallery" data-wallpaper-gallery aria-labelledby="wallpaperGalleryLabel"></ul>
          <div class="backdropPanelActions">
            <button type="button" class="btn" data-variant="outline" data-size="sm" id="addWallpaperButton">Add images</button>
            <input type="file" id="wallpaperFileInput" accept="image/*" multiple hidden>
            <p class="fieldHelp wallpaperStatus" id="wallpaperStatus" role="status" aria-live="polite">${$e}</p>
          </div>
          <hr class="backdropPanelDivider">
          <form class="wallpaperUrlForm" id="wallpaperUrlForm" novalidate>
            <input class="input" type="url" id="wallpaperUrlInput" inputmode="url" autocomplete="off" spellcheck="false" placeholder="Paste an image URL" aria-label="Image URL" aria-describedby="wallpaperStatus">
            <button type="submit" class="btn" data-variant="outline" data-size="icon" id="saveWallpaperUrlButton" aria-label="Save image URL" title="Save image URL">${Ft}</button>
          </form>
        </div>
      </div>
    </div>
    <div class="settingsRow" role="group" ${A("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowInterval">Change picture every</label>
        <p class="fieldHelp" id="slideshowIntervalHelp">${Ae(t.slideshowMinutes)}</p>
      </div>
      <select class="select" id="slideshowInterval">${c}</select>
    </div>
    <div class="settingsRow" role="group" ${A("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowShuffle">Shuffle the picture order</label>
      </div>
      <input type="checkbox" class="input" id="slideshowShuffle"${t.slideshowShuffle?" checked":""}>
    </div>
    <div class="settingsRow" role="group" ${A("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperFit">Wallpaper fit</label>
        <p class="fieldHelp">How the image fills the Desktop.</p>
      </div>
      <select class="select" id="wallpaperFit">${l}</select>
    </div>
    <div class="settingsRow" role="group" ${A("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBlur">Blur</label>
        <p class="fieldHelp">Softens the image behind Cards.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBlur" min="0" max="${dt}" step="1" value="${t.wallpaperBlur}">
        <output for="wallpaperBlur" id="wallpaperBlurValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${A("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBrightness">Brightness</label>
        <p class="fieldHelp">Darken a busy image so Card labels stay readable.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBrightness" min="${rt}" max="${ct}" step="1" value="${t.wallpaperBrightness}">
        <output for="wallpaperBrightness" id="wallpaperBrightnessValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${A("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="blendMode">Blend mode</label>
        <p class="fieldHelp">How the blend color mixes with the image.</p>
      </div>
      <select class="select" name="blendMode" id="blendMode">${h}</select>
    </div>
    <div class="settingsRow" role="group" ${A("picture","slideshow")}>
      <div class="settingsRowText">
        <span class="label" id="blendColorLabel">Blend color</span>
        <p class="fieldHelp">Tinted over the image using the blend mode above.</p>
      </div>
      <input type="color" id="blendColor" value="${t.background}" aria-labelledby="blendColorLabel">
    </div>
  `}function _e(t){const r=Number(t.min),l=Number(t.max),c=(Number(t.value)-r)/(l-r)*100;t.style.setProperty("--slider-value",`${c}%`)}function he(t,r){return`${t} ${r}${t===1?"":"s"}`}function Xt(t){const{root:r,getSettings:l,commit:c}=t,h=at(),p=s=>r.querySelector(s),f=p("#backdropMode"),b=p("#backdropModeHelp"),w=p("[data-wallpaper-dropzone]"),I=p("[data-wallpaper-preview]"),U=p(".wallpaperPreviewImage"),_=p("[data-solid-swatches]"),se=p("#customColorButton"),C=p("#customColorInput"),z=p("[data-wallpaper-gallery-label]"),O=p("[data-wallpaper-gallery]"),me=p("#addWallpaperButton"),N=p("#wallpaperFileInput"),ae=p("#wallpaperStatus"),Z=p("#wallpaperUrlForm"),B=p("#wallpaperUrlInput"),V=p("#saveWallpaperUrlButton"),x=p("#slideshowInterval"),q=p("#slideshowIntervalHelp"),oe=p("#slideshowShuffle"),X=p("#wallpaperFit"),L=p("#wallpaperBlur"),J=p("#wallpaperBlurValue"),H=p("#wallpaperBrightness"),ve=p("#wallpaperBrightnessValue"),le=p("#blendMode"),G=p("#blendColor");let E=[],v=!1;function y(s){ae.textContent=s}function ie(){const s=document.getElementById("desktop"),e=(s==null?void 0:s.clientWidth)||window.innerWidth||1,a=(s==null?void 0:s.clientHeight)||window.innerHeight||1;I.style.aspectRatio=`${e} / ${a}`,U.style.width=`${e}px`,U.style.height=`${a}px`;const o=I.clientWidth/e||0;U.style.transform=`scale(${o})`}function ne(){const s=l().backdropMode;f.value=s,b.textContent=Ze[s];for(const e of r.querySelectorAll("[data-backdrop-modes]"))e.hidden=!e.dataset.backdropModes.split(" ").includes(s);z.textContent=s==="slideshow"?"Slideshow pictures":"Wallpapers",O.dataset.mode=s,ie()}function j(){const s=l();L.value=String(s.wallpaperBlur),H.value=String(s.wallpaperBrightness),J.textContent=`${s.wallpaperBlur}px`,ve.textContent=`${s.wallpaperBrightness}%`,_e(L),_e(H)}function de(){const s=l(),e=s.solidColor.toLowerCase(),a=[...gt],o=s.customSolidColor||(Le(e)?"":e);o&&!Le(o)&&a.push({color:o,name:"Custom color"}),_.replaceChildren(...a.map(i=>{const n=document.createElement("button");return n.type="button",n.className="solidColorSwatch",n.setAttribute("role","radio"),n.setAttribute("aria-checked",String(i.color===e)),n.setAttribute("aria-label",`${i.name} ${i.color}`),n.title=i.name,n.tabIndex=i.color===e?0:-1,n.style.setProperty("--swatch-color",i.color),n.dataset.color=i.color,n.addEventListener("click",()=>re(i.color)),n}))}function re(s,e=!1,a=!1){var i;if(!pt(s))return;const o=s.toLowerCase();c(a&&!Le(o)?{solidColor:o,customSolidColor:o}:{solidColor:o}),C.value=o,de(),e&&((i=_.querySelector('[aria-checked="true"]'))==null||i.focus())}_.addEventListener("keydown",s=>{const a={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[s.key];if(a===void 0)return;s.preventDefault();const o=[..._.querySelectorAll("[data-color]")],i=o.findIndex(d=>d.getAttribute("aria-checked")==="true"),n=o[(i+a+o.length)%o.length];n!=null&&n.dataset.color&&re(n.dataset.color,!0)}),se.addEventListener("click",()=>{const s=l();C.value=s.customSolidColor||s.solidColor,C.click()}),C.addEventListener("input",()=>{re(C.value,!1,!0)});function ce(s){const e=l();return e.backdropMode==="slideshow"?!e.slideshowExcludedIds.includes(s):e.wallpaperImageId===s}function fe(){return l().backdropMode==="slideshow"?"aria-checked":"aria-pressed"}function we(){const s=fe();for(const e of O.querySelectorAll("button[data-wallpaper-id]"))e.setAttribute(s,String(ce(e.dataset.wallpaperId)))}function ke(s){c({wallpaperImageId:s}),we()}function pe(s){const e=l().slideshowExcludedIds,a=!e.includes(s);c({slideshowExcludedIds:a?[...e,s]:e.filter(i=>i!==s)}),we();const o=E.filter(i=>ce(i.id)).length;y(o===0?"No pictures are selected; the Desktop shows the blend color.":`${he(o,"picture")} in the Slideshow.`)}function W(s){const e=s.name||"Wallpaper",a=l().backdropMode==="slideshow",o=document.createElement("button");o.type="button",o.className="wallpaperThumb",o.dataset.wallpaperId=s.id,o.title=s.sourceUrl?`${e}
${s.sourceUrl}${We(s)?`
Loads from the web each time`:""}`:e,o.setAttribute("aria-label",e),a&&o.setAttribute("role","checkbox"),o.setAttribute(fe(),String(ce(s.id))),o.addEventListener("click",()=>a?pe(s.id):ke(s.id));const i=document.createElement("img");i.alt="",i.decoding="async";const n=h.peekUrl(s.id,"thumbnail");return n?i.src=n:h.urlFor(s.id,"thumbnail").then(d=>{d&&(i.src=d)}),o.append(i),o}function ye(){const s=l().backdropMode==="slideshow";O.replaceChildren(...E.map(e=>{const a=document.createElement("li");if(a.className="wallpaperGalleryItem",s){const i=document.createElement("span");return i.className="wallpaperCheck",i.setAttribute("aria-hidden","true"),a.append(W(e),i),a}const o=document.createElement("button");return o.type="button",o.className="wallpaperRemove",o.setAttribute("aria-label",`Remove ${e.name||"wallpaper"}`),o.title="Remove",o.textContent="×",o.addEventListener("click",()=>{t.confirmRemove(()=>void F(e.id))}),a.append(W(e),o),a}))}function Q(){const s=l();return E.length===0?"Add images to use them as Wallpapers.":s.backdropMode==="picture"&&s.wallpaperImageId&&!E.some(e=>e.id===s.wallpaperImageId)?"The selected wallpaper is not stored in this browser.":$e}async function P(){E=await h.list("wallpaper");const s=Q();s!==$e&&y(s),ye()}async function F(s){await h.remove(s);const e=l(),a={};e.wallpaperImageId===s&&(a.wallpaperImageId=""),e.slideshowExcludedIds.includes(s)&&(a.slideshowExcludedIds=e.slideshowExcludedIds.filter(o=>o!==s)),c(a),await P(),y("Wallpaper removed.")}async function ue(s){const e=s.filter(n=>n.type.startsWith("image/"));if(e.length===0||v){s.length>0&&e.length===0&&y("Choose image files.");return}K(!0),y(`Adding ${he(e.length,"image")}…`);let a=null,o=0;for(const n of e)try{a=await h.add(n,"wallpaper")}catch{o+=1}K(!1),a&&(l().backdropMode==="picture"?c({wallpaperImageId:a.id}):c({})),await P();const i=e.length-o;y(o===0?`Added ${he(i,"image")}.`:`Added ${he(i,"image")}; ${he(o,"file")} could not be read.`)}function K(s){v=s,me.disabled=s,V.disabled=s}async function T(){if(v)return;const s=ut(B.value);if(!s){y(B.value.trim()?"Enter a web address that starts with https://.":"Paste an image URL to save it."),B.focus();return}const e=E.find(i=>i.sourceUrl===s);if(e){B.value="",l().backdropMode==="picture"&&ke(e.id),y("That image is already in the gallery.");return}K(!0),y("Saving image…");let a=null,o="";try{a=await h.addFromUrl(s,"wallpaper")}catch(i){o=i instanceof bt&&i.problem==="invalid"?"Enter a web address that starts with https://.":"No image could be loaded from that address."}if(K(!1),!a){y(o);return}B.value="",c(l().backdropMode==="picture"?{wallpaperImageId:a.id}:{}),await P(),y(We(a)?"Saved as a link; that site does not let StartDesk keep a copy, so it loads from the web.":"Image saved.")}f.addEventListener("change",()=>{if(!ot(f.value))return;const s={backdropMode:f.value};f.value==="picture"&&!E.some(e=>e.id===l().wallpaperImageId)&&E[0]&&(s.wallpaperImageId=E[0].id),c(s),ne(),ye(),y(Q())}),me.addEventListener("click",()=>N.click()),Z.addEventListener("submit",s=>{s.preventDefault(),T()}),N.addEventListener("change",()=>{const s=[...N.files??[]];N.value="",ue(s)}),w.addEventListener("dragover",s=>{var e;l().backdropMode==="color"||!((e=s.dataTransfer)!=null&&e.types.includes("Files"))||(s.preventDefault(),w.dataset.dragOver="true")}),w.addEventListener("dragleave",s=>{w.contains(s.relatedTarget)||delete w.dataset.dragOver}),w.addEventListener("drop",s=>{var e;(e=s.dataTransfer)!=null&&e.files.length&&(s.preventDefault(),delete w.dataset.dragOver,ue([...s.dataTransfer.files]))}),x.addEventListener("change",()=>{const s=Number(x.value);Xe.includes(s)&&(c({slideshowMinutes:s}),q.textContent=Ae(s))}),oe.addEventListener("change",()=>{c({slideshowShuffle:oe.checked})}),X.addEventListener("change",()=>{lt(X.value)&&c({wallpaperFit:X.value})}),L.addEventListener("input",()=>{c({wallpaperBlur:it(L.value)}),j()}),H.addEventListener("input",()=>{c({wallpaperBrightness:nt(H.value)}),j()}),le.addEventListener("change",()=>{c({backgroundBlendMode:le.value})}),G.addEventListener("input",()=>{c({background:G.value})});function be(){const s=l();X.value=s.wallpaperFit,x.value=String(s.slideshowMinutes),q.textContent=Ae(s.slideshowMinutes),oe.checked=s.slideshowShuffle,le.value=s.backgroundBlendMode,G.value=s.background,C.value=s.solidColor,ne(),j(),de(),P()}if(be(),typeof ResizeObserver<"u"){const s=new ResizeObserver(()=>{if(!I.isConnected){s.disconnect();return}ie()});s.observe(I);const e=document.getElementById("desktop");e&&s.observe(e)}return{hydrate:be}}const Je=1e3,Qe=640,jt=.9,Kt=.85,Yt="This replaces all Settings and Cards and cannot be undone.",Zt="This deletes this Desktop and cannot be undone. Its Cards go to the Recycle Bin.",Jt={auto:"Auto fits the Desktop to the browser's available viewport.",fixed:"Fixed uses the width and height below; the Desktop can be moved.",scale:"Scale fits the Desktop to the window; dragging is disabled."};function Oe(t){return Jt[t]}const Qt=[{mode:"system",label:"System",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{mode:"light",label:"Light",lucide:"sun",svg:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'},{mode:"dark",label:"Dark",lucide:"moon",svg:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'}];function es(t){return`<div class="uiModeSwitcher" role="radiogroup" id="uiModeSwitcher" aria-labelledby="uiModeLabel" aria-describedby="uiModeHelp">${Qt.map(({mode:l,label:c,lucide:h,svg:p})=>{const f=l===t;return`<button type="button" role="radio" class="uiModeOption" data-ui-mode="${l}" aria-checked="${f}" tabindex="${f?0:-1}" aria-label="${c}" data-tooltip="${c}"><svg class="lucide lucide-${h}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg></button>`}).join("")}</div>`}const et="custom",tt="Set your own columns and rows, from 1 to 100 each.",ts=" — too small for the Cards on this Desktop";function ss(){return[...Pe.map(t=>`<option value="${t.id}">${t.label}</option>`),`<option value="${et}">Custom</option>`].join("")}function as(t,r){var l;return((l=Ke(t,r))==null?void 0:l.help)??tt}function os(t,r,l){const c=It().map(h=>`<option value="${h.id}"${h.id===t.activeStyleProfileId?" selected":""}>${h.displayName}</option>`).join("");return`
    <div class="settingsContainer ${Bt}">
      <aside id="settingsSidebar" class="sidebar settingsSidebar" data-side="left" data-sidebar-initialized>
        <nav aria-label="Settings navigation">
          <section>
            <div role="group" aria-labelledby="settingsNavigationLabel">
              <h3 id="settingsNavigationLabel">Pages</h3>
              <ul>
                <li><button type="button" id="settingsTabGeneral" data-settings-page="general" data-active="true" aria-current="page" aria-controls="settingsPageGeneral">General</button></li>
                <li><button type="button" id="settingsTabBackup" data-settings-page="backup" aria-controls="settingsPageBackup">Backup</button></li>
                <li><button type="button" id="settingsTabDesktops" data-settings-page="desktops" aria-controls="settingsPageDesktops">Desktops</button></li>
              </ul>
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
                      <p id="displayModeHelp" class="fieldHelp">${Oe(t.displayMode)}</p>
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
                        <input class="input" type="number" id="fixedWidthInput" value="${t.fixedWidth}" placeholder="1920" step="1">
                      </div>
                      <div class="settingsControlField">
                        <label class="settingsControlLabel" for="fixedHeightInput">Height</label>
                        <input class="input" type="number" id="fixedHeightInput" value="${t.fixedHeight}" placeholder="1080" step="1">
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
                      <p id="desktopGridPresetHelp" class="fieldHelp">${as(t.desktopColumns,t.desktopRows)}</p>
                    </div>
                    <select class="select" name="desktopGridPreset" id="desktopGridPreset" aria-describedby="desktopGridPresetHelp">
                      ${ss()}
                    </select>
                  </div>
                  <div class="settingsRow gridSizeInputsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label">Columns and rows</span>
                      <p id="desktopSizeHelp" class="fieldHelp">${Ye(t.desktopColumns,t.desktopRows,l)}</p>
                    </div>
                    <div class="settingsRowControl">
                      <div class="settingsControlField">
                        <label class="settingsControlLabel" for="desktopColumns">Columns</label>
                        <input class="input" type="number" id="desktopColumns" value="${t.desktopColumns}" min="1" max="100" step="1" aria-describedby="desktopSizeHelp">
                      </div>
                      <div class="settingsControlField">
                        <label class="settingsControlLabel" for="desktopRows">Rows</label>
                        <input class="input" type="number" id="desktopRows" value="${t.desktopRows}" min="1" max="100" step="1" aria-describedby="desktopSizeHelp">
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section class="settingsSection" aria-labelledby="backdropTitle">
                <header class="settingsSectionHeader">
                  <h2 id="backdropTitle">Desktop backdrop</h2>
                  <p>These choices change the Desktop surface, not the Settings chrome.</p>
                </header>
                <div class="settingsGroup">
                  ${qt(t)}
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
                      <p class="fieldHelp">Customize how Cards look on the Desktop.</p>
                    </div>
                    <select class="select" name="styleProfile" id="styleProfile">
                      ${c}
                    </select>
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" id="uiModeLabel">UI mode</span>
                      <p id="uiModeHelp" class="fieldHelp">Light, dark, or follow the system for StartDesk chrome only.</p>
                    </div>
                    ${es(t.uiMode)}
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="uiScale">UI scale</label>
                      <p id="uiScaleHelp" class="fieldHelp">Scales menus and modals only; Cards and Tiles keep their sizes.</p>
                    </div>
                    <input class="input" type="number" id="uiScale" value="${t.uiScale}" min="${Rt}" max="${xt}" step="0.01" aria-describedby="uiScaleHelp">
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="fontScale">Card label scale</label>
                      <p id="fontScaleHelp" class="fieldHelp">Scales Card labels only; menus and modals use chrome rem.</p>
                    </div>
                    <input class="input" type="number" id="fontScale" value="${r}" min="0.5" max="3" step="0.01" aria-describedby="fontScaleHelp">
                  </div>
                </div>
              </section>

              <section class="settingsSection" aria-labelledby="cardsSettingsTitle">
                <header class="settingsSectionHeader">
                  <h2 id="cardsSettingsTitle">Cards</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="cardOpenMode">Open Cards with</label>
                      <p id="cardOpenModeHelp" class="fieldHelp">With double click, one click selects a Card and a second click opens it.</p>
                    </div>
                    <select class="select" name="cardOpenMode" id="cardOpenMode" aria-describedby="cardOpenModeHelp">
                      <option value="singleClick">Single click</option>
                      <option value="doubleClick">Double click</option>
                    </select>
                  </div>
                  <div class="settingsRow cardDoubleClickRow" role="group" hidden>
                    <div class="settingsRowText">
                      <label class="label" for="cardDoubleClickMs">Double-click speed</label>
                      <p id="cardDoubleClickMsHelp" class="fieldHelp">The longest gap between two clicks that still opens a Card.</p>
                    </div>
                    <div class="settingsSlider">
                      <input class="input" type="range" id="cardDoubleClickMs" min="${Ht}" max="${Pt}" step="50" value="${t.cardDoubleClickMs}" aria-describedby="cardDoubleClickMsHelp">
                      <output for="cardDoubleClickMs" id="cardDoubleClickMsValue" class="settingsSliderValue"></output>
                    </div>
                  </div>
                  ${At().addToStartDeskMenu?`<div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="addToStartDeskMenu">Add to StartDesk</label>
                      <p id="addToStartDeskMenuHelp" class="fieldHelp">Right-click a page or tab to add it as a Card, or its tab group as a Folder, on the current Desktop.</p>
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
                    <input class="input" type="text" id="customTabTitle" maxlength="${$t}" placeholder="StartDesk" spellcheck="false" aria-describedby="customTabTitleHelp">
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
                      <p class="fieldHelp">See every keyboard shortcut. Press ${_t("help")} on the Desktop to open it anytime.</p>
                    </div>
                    <button type="button" class="btn" data-variant="outline" data-action="show-shortcuts">Show Shortcuts</button>
                  </div>
                </div>
              </section>
            </div>
        </section>
        <section class="settingsPage" id="settingsPageBackup" aria-labelledby="settingsPageTitle" hidden>
            <div class="settingsBodyContainer backupBody">
              <header class="settingsPageIntro">
                <h2>Backup and Restore</h2>
                <p>Move a complete StartDesk configuration between browsers.</p>
              </header>
              <div class="alert backupScope" role="note">
                <strong>Envelope contents</strong>
                <p>Included: Settings, Style Overlay, current Desktop, and every Desktop's Cards.</p>
                <p>Excluded: Wallpaper and Custom Icon images (they stay in this browser) and the Site Favicon sidecar.</p>
              </div>
              <button type="button" class="btn menuButton" data-variant="outline" id="copyBackupButton">Copy backup</button>
              <div class="backupPasteGroup field">
                <label class="label" for="backupPasteField">Envelope</label>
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
                <p class="desktopsNote">Each Desktop has a numbered slot. Press the number to switch to it. Check a row to make it active, drag the handle to move it, or use Copy to duplicate it into an empty slot. To move one Card to another Desktop, right-click the Card and choose Move or Copy.</p>
              </header>
              <ul class="desktopManageList item-group" data-desktop-list></ul>
            </div>
        </section>
      </main>
    </div>
  `}function xe(t){Nt(t.getSettings(),t.getResolvedAppearance())}function st(){const t=document.documentElement;return{width:t.clientWidth||window.innerWidth||0,height:t.clientHeight||window.innerHeight||0}}function ze(){const t=st();return{width:Math.min(Math.round(t.width*jt),Je),height:Math.min(Math.round(t.height*Kt),Qe)}}function Ve(t){const r=document.querySelector(".fixedDisplayInputContainer");r&&(r.style.display=t==="fixed"?"flex":"none")}function He(t,r,l){const c=document.getElementById("desktopSizeHelp");c&&(c.textContent=Ye(t,r,l))}function ls(t){return t==="fixed"||t==="scale"||t==="auto"?t:"auto"}function ee(t,r){const l=Number(t.value);return Number.isFinite(l)?l:r}function qe(t,r){const l=t.getBoundingClientRect();return r<l.top+l.height/2}const De={general:"General",backup:"Backup",desktops:"Desktops"};function Te(t){for(const l of Object.keys(De)){const c=De[l],h=document.getElementById(`settingsTab${c}`),p=document.getElementById(`settingsPage${c}`);if(!h||!p)continue;const f=l===t;h.dataset.active=f?"true":"false",f?h.setAttribute("aria-current","page"):h.removeAttribute("aria-current"),p.hidden=!f}const r=document.getElementById("settingsPageTitle");r&&(r.textContent=De[t])}function te(t,r,l){t.textContent=r,t.dataset.status=l,t.dataset.variant=l==="error"?"destructive":l,t.setAttribute("aria-live",l==="error"?"assertive":"polite"),t.hidden=r===""}async function is(t,r,l){try{await navigator.clipboard.writeText(t),te(l,"Copied backup.","success")}catch{r.value=t,te(l,"Clipboard blocked - copy the text below.","error")}}async function rs(t,r="general"){var s;if(!await ht(ge))return;let l=Ie(t.getCards().map(e=>e.position));const c=document.activeElement instanceof HTMLElement?document.activeElement:null;function h(e){e.code!=="Escape"||b.body.querySelector(".confirmOverlay")||(e.preventDefault(),Lt(ge))}function p(){var n;const e=ze(),a=st();(n=b.resize)==null||n.call(b,e.width,e.height);const o=Math.max(0,a.width-e.width),i=Math.max(0,a.height-e.height);(b.x<0||b.x>o)&&(b.x=Math.round(o/2)),(b.y<0||b.y>i)&&(b.y=Math.round(i/2)),b.move()}const f=ze(),b=new window.WinBox({id:`winbox-${ge}`,title:"Settings",x:"center",y:"center",width:f.width,maxwidth:Je,height:f.height,maxheight:Qe,class:[mt,"no-min","no-max","no-full","no-resize"],onclose(){vt(ge),document.removeEventListener("keydown",h),window.removeEventListener("resize",p),c!=null&&c.isConnected&&c.focus()}}),w=b.body.parentElement;w==null||w.setAttribute("role","dialog"),w==null||w.setAttribute("aria-modal","true"),w==null||w.setAttribute("aria-label","Settings"),document.addEventListener("keydown",h),ft(ge,b),wt(b),b.body.insertAdjacentHTML("beforeend",os(t.getSettings(),t.getResolvedAppearance().tokens.cardLabelScale,l));const I=b.body.querySelector(".settingsContainer")??b.body;Gt(I),b.body.onmousedown=e=>{e.stopPropagation()},kt(b),window.addEventListener("resize",p);const U=document.getElementById("displayMode"),_=document.getElementById("fixedWidthInput"),se=document.getElementById("fixedHeightInput"),C=document.getElementById("desktopColumns"),z=document.getElementById("desktopRows"),O=document.getElementById("desktopGridPreset"),me=document.getElementById("desktopGridPresetHelp"),N=document.getElementById("styleProfile"),ae=document.getElementById("uiModeSwitcher"),Z=Array.from(ae.querySelectorAll("[data-ui-mode]")),B=document.getElementById("uiScale"),V=document.getElementById("fontScale"),x=document.getElementById("cardOpenMode"),q=document.getElementById("cardDoubleClickMs"),oe=document.getElementById("cardDoubleClickMsValue"),X=b.body.querySelector(".cardDoubleClickRow"),L=document.getElementById("addToStartDeskMenu"),J=document.getElementById("tabTitleMode"),H=document.getElementById("customTabTitle"),ve=b.body.querySelector(".customTabTitleRow"),le=b.body.querySelector('[data-action="show-shortcuts"]'),G=document.getElementById("displayModeHelp");function E(){oe.textContent=`${t.getSettings().cardDoubleClickMs}ms`,_e(q)}function v(e){t.updateSettings(e),xe(t)}function y(e){t.updateStyleOverlay(e),xe(t)}function ie(){const e=t.getSettings().uiMode;for(const a of Z){const o=a.dataset.uiMode===e;a.setAttribute("aria-checked",String(o)),a.tabIndex=o?0:-1}}function ne(e){const a=e.dataset.uiMode;a!==t.getSettings().uiMode&&v({uiMode:a}),ie()}function j(e){l=Ie(t.getCards().map(n=>n.position));const{desktopColumns:a,desktopRows:o}=t.getSettings(),i=e==="custom"?null:Ke(a,o);for(const n of O.options){const d=Pe.find(u=>u.id===n.value);if(!d)continue;const m=Ot(d.columns,d.rows,l);n.disabled=!m,n.textContent=m?d.label:`${d.label}${ts}`}O.value=(i==null?void 0:i.id)??et,me.textContent=(i==null?void 0:i.help)??tt,C.disabled=i!==null,z.disabled=i!==null,C.value=String(a),z.value=String(o),He(a,o,l)}function de(){const e=t.getSettings();U.value=e.displayMode,_.value=String(e.fixedWidth),se.value=String(e.fixedHeight),j("match"),N.value=t.getResolvedAppearance().profileId,B.value=String(e.uiScale),V.value=String(t.getResolvedAppearance().tokens.cardLabelScale),x.value=e.cardOpenMode,X.hidden=e.cardOpenMode!=="doubleClick",q.value=String(e.cardDoubleClickMs),E(),L&&(L.checked=e.addToStartDeskMenu),J.value=e.tabTitleMode,H.value=e.customTabTitle,ve.hidden=e.tabTitleMode!=="custom",ie(),G&&(G.textContent=Oe(e.displayMode)),Ve(e.displayMode)}de(),O.addEventListener("change",()=>{const e=Pe.find(a=>a.id===O.value);if(!e){j("custom");return}v({desktopColumns:e.columns,desktopRows:e.rows}),j("match")}),U.addEventListener("change",()=>{const e=ls(U.value);v({displayMode:e}),G&&(G.textContent=Oe(e)),Ve(e)}),_.addEventListener("input",()=>{v({fixedWidth:ee(_,t.getSettings().fixedWidth)})}),se.addEventListener("input",()=>{v({fixedHeight:ee(se,t.getSettings().fixedHeight)})}),C.addEventListener("input",()=>{const e=t.getSettings(),a=yt(ee(C,e.desktopColumns),e.desktopRows,l);C.value=String(a),v({desktopColumns:a});const o=t.getSettings();He(o.desktopColumns,o.desktopRows,l)}),z.addEventListener("input",()=>{const e=t.getSettings(),a=St(ee(z,e.desktopRows),e.desktopColumns,l);z.value=String(a),v({desktopRows:a});const o=t.getSettings();He(o.desktopColumns,o.desktopRows,l)});const re=Xt({root:I,getSettings:()=>t.getSettings(),commit:v,confirmRemove:e=>Be(I,{message:zt,confirmLabel:"Remove",onConfirm:e})});N.addEventListener("change",()=>{v({activeStyleProfileId:N.value}),V.value=String(t.getResolvedAppearance().tokens.cardLabelScale)}),ae.addEventListener("click",e=>{const a=e.target.closest("[data-ui-mode]");a&&ne(a)}),ae.addEventListener("keydown",e=>{const a=e.key==="ArrowRight"||e.key==="ArrowDown"?1:e.key==="ArrowLeft"||e.key==="ArrowUp"?-1:0,o=Z.indexOf(e.target);if(a===0||o===-1)return;e.preventDefault();const i=Z.length,n=Z[(o+a+i)%i];ne(n),n.focus()}),B.addEventListener("input",()=>{const e=Ct(ee(B,t.getSettings().uiScale));B.value=String(e),v({uiScale:e})}),V.addEventListener("input",()=>{let e=ee(V,t.getResolvedAppearance().tokens.cardLabelScale);e<.5&&(e=.5),e>3&&(e=3),V.value=String(e),y({cardLabelScale:e})}),x.addEventListener("change",()=>{Et(x.value)&&(v({cardOpenMode:x.value}),X.hidden=x.value!=="doubleClick")}),q.addEventListener("input",()=>{v({cardDoubleClickMs:Tt(Number(q.value))}),E()}),L==null||L.addEventListener("change",()=>{v({addToStartDeskMenu:L.checked})}),J.addEventListener("change",()=>{const e=Dt(J.value)?J.value:"startdesk";v({tabTitleMode:e}),ve.hidden=e!=="custom",e==="custom"&&H.focus()}),H.addEventListener("input",()=>{v({customTabTitle:H.value})}),le.addEventListener("click",e=>{e.preventDefault(),Mt(async()=>{const{openShortcuts:a}=await import("./shortcuts-B-Q1P5wF.js");return{openShortcuts:a}},__vite__mapDeps([0,1]),import.meta.url).then(({openShortcuts:a})=>a())});const ce=document.getElementById("settingsTabGeneral"),fe=document.getElementById("settingsTabBackup"),we=document.getElementById("settingsTabDesktops"),ke=document.getElementById("copyBackupButton"),pe=document.getElementById("backupPasteField"),W=document.getElementById("backupStatus"),ye=document.getElementById("restoreBackupButton"),Q=document.querySelector("#settingsPageDesktops [data-desktop-list]");let P=null,F=null;function ue(){P=null;for(const e of Q.children)e.classList.remove("desktopDragSource","desktopDropAbove","desktopDropBelow"),e.removeAttribute("data-drop-position"),e.removeAttribute("aria-grabbed"),e instanceof HTMLElement&&(e.draggable=!1)}function K(e,a,o,i){e.addEventListener("dragenter",n=>{n.preventDefault()}),e.addEventListener("dragover",n=>{if(P===null)return;n.preventDefault();const d=o!==null&&qe(e,n.clientY);e.classList.toggle("desktopDropAbove",d),e.classList.toggle("desktopDropBelow",!d),e.dataset.dropPosition=d?"above":"below"}),e.addEventListener("dragleave",()=>{e.classList.remove("desktopDropAbove","desktopDropBelow"),e.removeAttribute("data-drop-position")}),e.addEventListener("drop",n=>{n.preventDefault();const d=P;if(ue(),d===null)return;const m=i.findIndex(D=>(D==null?void 0:D.id)===d);if(m===-1||m===a)return;let u=a;o!==null&&(u=qe(e,n.clientY)?m<a?a-1:a:m<a?a:a+1,u=Math.max(0,Math.min(u,Fe-1))),t.moveDesktopToSlot(d,u),T()})}function T(){const e=t.listDesktopSlots(),a=t.getCurrentDesktopId();F!==null&&!e.some(d=>(d==null?void 0:d.id)===F)&&(F=null);const o=e.filter(d=>d!==null).length<=1,i=e.some(d=>d===null),n=e.find(d=>(d==null?void 0:d.id)===F)??null;Q.classList.toggle("desktopCopyPending",n!==null),Q.replaceChildren(...e.map((d,m)=>{const u=document.createElement("li");u.classList.add("desktopManageRow","item"),u.dataset.variant="outline",u.dataset.size="sm",u.dataset.desktopSlot=String(m);const D=document.createElement("span");if(D.className="desktopNumberBadge",D.textContent=String(m+1),d!==null&&(D.title=`Press ${m+1} to switch to this Desktop`),d===null){u.classList.add("emptyDesktopSlot"),u.dataset.active="false",D.setAttribute("aria-label",`Desktop slot ${m+1} is empty`),D.title=`Desktop slot ${m+1} is empty`;const g=document.createElement("span");if(g.className="emptyDesktopLabel",g.textContent="Empty",K(u,m,null,e),u.append(D,g),n!==null){const k=document.createElement("button");k.type="button",k.classList.add("btn","menuButton","copyDesktopAtButton"),k.dataset.variant="outline",k.textContent="Copy here",k.title=`Copy ${n.name} to slot ${m+1}`,k.addEventListener("click",()=>{t.copyDesktopToSlot(n.id,m)!==null&&(F=null),T()}),u.append(k)}else{const k=document.createElement("button");k.type="button",k.classList.add("btn","menuButton","createDesktopAtButton"),k.dataset.variant="outline",k.textContent="Create Desktop",k.title=`Create a Desktop in slot ${m+1}`,k.addEventListener("click",()=>{t.createDesktopAt(m),T()}),u.append(k)}return u}u.dataset.desktopId=d.id;const Se=(n==null?void 0:n.id)===d.id,Ne=n!==null;u.classList.toggle("desktopCopySource",Se),d.id===a?(u.classList.add("activeDesktopRow"),u.dataset.active="true"):u.dataset.active="false";const Y=document.createElement("input");Y.type="checkbox",Y.className="input activeDesktopCheckbox",Y.checked=d.id===a,Y.setAttribute("aria-label",`Make ${d.name} the active Desktop`),Y.addEventListener("change",()=>{var g;if(!Y.checked){T();return}t.switchToDesktopAt(m),T(),(g=document.querySelector(`#settingsPageDesktops [data-desktop-id="${d.id}"] .activeDesktopCheckbox`))==null||g.focus()});const $=document.createElement("span");$.className="dragHandle",$.setAttribute("role","button"),$.tabIndex=0,$.setAttribute("aria-label",`Drag ${d.name} to reorder Desktops`),$.title="Drag to reorder",$.addEventListener("mousedown",()=>{u.draggable=!0}),$.addEventListener("mouseup",()=>{u.draggable=!1}),$.addEventListener("keydown",g=>{if(g.code!=="ArrowUp"&&g.code!=="ArrowDown")return;g.preventDefault();const k=g.code==="ArrowUp"?-1:1,Ee=m+k;if(Ee<0||Ee>=Fe)return;t.moveDesktopToSlot(d.id,Ee),T();const Me=document.querySelector(`[data-desktop-id="${d.id}"] .dragHandle`);Me==null||Me.focus()});let Ce=d.name;const Ge=()=>{if(S.value.trim()===""){S.value=Ce;return}t.renameDesktop(d.id,S.value),Ce=S.value},S=document.createElement("input");S.type="text",S.classList.add("input","desktopRenameInput"),S.setAttribute("aria-label",`${d.name} Desktop name`),S.spellcheck=!1,S.value=Ce,S.addEventListener("blur",Ge),S.addEventListener("keydown",g=>{g.code==="Enter"?(g.preventDefault(),Ge()):g.code==="Escape"&&(g.preventDefault(),g.stopPropagation(),S.value=Ce)});const R=document.createElement("button");R.type="button",R.classList.add("btn","menuButton","desktopDeleteButton"),R.dataset.variant="destructive",R.textContent="Delete",o?(R.disabled=!0,R.title="At least one Desktop must remain."):Ne&&(R.disabled=!0,R.title="Finish or cancel the copy first."),R.addEventListener("click",()=>{Be(I,{message:Zt,confirmLabel:"Delete Desktop",onConfirm:()=>{t.deleteDesktop(d.id),T()}})});const M=document.createElement("button");return M.type="button",M.classList.add("btn","menuButton","desktopCopyButton"),M.dataset.variant="outline",M.textContent=Se?"Cancel":"Copy",Se?M.title="Cancel copying this Desktop":Ne?(M.disabled=!0,M.title="Finish or cancel the copy first."):i?M.title="Choose an empty slot for a copy of this Desktop":(M.disabled=!0,M.title="No empty Desktop slots available"),M.addEventListener("click",()=>{var g;F=Se?null:d.id,T(),(g=document.querySelector(`#settingsPageDesktops [data-desktop-id="${d.id}"] .desktopCopyButton`))==null||g.focus()}),u.addEventListener("dragstart",g=>{P=d.id,u.classList.add("desktopDragSource"),u.setAttribute("aria-grabbed","true"),g.dataTransfer&&(g.dataTransfer.setData("text/plain",d.id),g.dataTransfer.effectAllowed="move")}),u.addEventListener("dragend",ue),K(u,m,d.id,e),u.append(Y,$,D,S,R,M),u}))}function be(){T(),Te("desktops")}ce.addEventListener("click",()=>{Te("general")}),fe.addEventListener("click",()=>{Te("backup")}),we.addEventListener("click",be),r==="desktops"?be():r==="backup"&&Te("backup"),(s=document.getElementById(`settingsTab${De[r]}`))==null||s.focus(),ke.addEventListener("click",()=>{is(t.exportBackup(),pe,W)}),ye.addEventListener("click",()=>{const e=pe.value;if(e.trim()===""){te(W,"Paste a backup first.","error");return}Be(I,{message:Yt,confirmLabel:"Restore",onCancel:()=>{te(W,"Restore cancelled.","info")},onConfirm:()=>{const a=t.restoreBackup(e);if(!a.ok){te(W,a.reason,"error");return}pe.value="",te(W,"Restored. Settings and Cards replaced.","success"),l=Ie(t.getCards().map(o=>o.position)),de(),re.hydrate(),T(),xe(t)}})})}export{rs as openSettings};
