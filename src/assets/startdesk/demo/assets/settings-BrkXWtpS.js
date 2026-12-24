const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./shortcuts-Dj0cuvJI.js","./index-wT9ZiyrD.js","./index-BIa1Qg4x.css"])))=>i.map(i=>d[i]);
import{c as ct,l as pt,b as tt,w as ut,g as bt,i as ht,S as st,a as gt,d as mt,e as vt,W as kt,f as ft,h as wt,j as yt,k as _e,p as St,I as Ct,m as Xe,n as at,o as Et,q as Dt,r as Mt,s as Oe,t as Tt,u as Lt,v as Se,x as Bt,y as It,z as xt,A as Rt,D as Fe,B as Ht,C as $t,E as At,F as Pt,G as _t,H as Ot,_ as Nt,J as Ne,K as Gt,L as Wt,M as Ft,U as Ut,N as zt,O as Vt,P as qt,Q as jt,R as Xt,T as Kt,V as ot,X as Yt,Y as Zt,Z as Ke}from"./index-wT9ZiyrD.js";import{e as Jt}from"./styledSelect-B0dU4NQw.js";function lt(e,l,a){const i=(a<0?0:a)+1;return`Cards can occupy up to ${e*l} Tiles. The grid cannot shrink below the last Card on this Desktop (Tile ${i}).`}const Ye=4,Qt=5,es='<svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';function ts(){return`
    <div class="backdropDesktops" data-backdrop-desktops>
      <div class="backdropDesktopsHeader">
        <p class="fieldHelp" id="backdropDesktopsStatus" role="status"></p>
        <button type="button" class="btn" data-variant="outline" data-size="sm" id="backdropDesktopsAll"></button>
      </div>
      <ul class="backdropDesktopsList" aria-label="Desktops to change"></ul>
    </div>`}function ss(e){return e.length<=2?e.join(" and "):`${e.slice(0,-1).join(", ")}, and ${e.at(-1)}`}function as(e){const{root:l,state:a}=e,i=l.querySelector("[data-backdrop-desktops]"),u=i.querySelector(".backdropDesktopsList"),r=i.querySelector("#backdropDesktopsStatus"),D=i.querySelector("#backdropDesktopsAll"),j=l.querySelector("#backdropDesktopsHint"),R=e.previews??ct(a,{siteFaviconStore:e.siteFaviconStore});let T=new Set([a.getCurrentDesktopId()]);function X(){return a.listDesktops().map(p=>p.id).filter(p=>T.has(p))}function F(p){return tt(ut(a.getSettings(),a.getDesktopBackdrop(p)))}function pe(){var B;const p=a.listDesktops();if(p.length===1)return"";const m=a.getCurrentDesktopId(),f=p.filter(({id:M})=>T.has(M)),k=[p.filter(({id:M})=>!T.has(M)).length===0?"Changing every Desktop.":`Changing ${f.length<=3?ss(f.map(({name:M})=>M)):`${f.length} Desktops`}${f.length===1?" only":""}.`],L=F(m);if(f.some(({id:M})=>!pt(F(M),L))){const M=((B=p.find(({id:Y})=>Y===m))==null?void 0:B.name)??"";k.push(`The controls show ${M}'s background.`)}return k.join(" ")}function v(){const p=a.getCurrentDesktopId(),m=a.listDesktops().length;for(const S of u.querySelectorAll("[data-desktop-id]")){const k=S.dataset.desktopId,L=k===p;S.dataset.selected=String(T.has(k)),S.dataset.viewed=String(L),S.querySelector("input").checked=T.has(k);const B=S.querySelector(".backdropDesktopView");L?B.setAttribute("aria-current","true"):B.removeAttribute("aria-current")}i.dataset.single=String(m===1),D.hidden=m===1,j&&(j.hidden=m===1),D.textContent=T.size===m?"Select only this one":"Select all";const f=pe();r.textContent!==f&&(r.textContent=f)}function P(p){p!==a.getCurrentDesktopId()&&(a.setCurrentDesktopId(p),R.refreshBackdrops(),e.onView())}function N(p){const m=new Set(T);m.delete(p)||m.add(p),m.size>0&&(T=m,m.has(a.getCurrentDesktopId())||P(X()[0])),v()}function de(p,m){const f=p.name||"Untitled",S=document.createElement("li");S.className="backdropDesktop",S.dataset.desktopId=p.id;const k=document.createElement("button");k.type="button",k.className="backdropDesktopView",k.setAttribute("aria-label",`Go to ${f}`);const L=document.createElement("span");L.className="backdropDesktopPreview",L.setAttribute("aria-hidden","true");const B=document.createElement("span");B.className="backdropDesktopCaption";const M=document.createElement("kbd");M.className="kbd",M.textContent=String(m+1);const Y=document.createElement("span");Y.className="backdropDesktopName",Y.textContent=f,B.append(M,Y);const se=document.createElement("span");se.className="backdropDesktopViewing",se.innerHTML=`${es}Viewing`,k.append(L,se,B),k.addEventListener("click",()=>{T.has(p.id)||(T=new Set([p.id])),P(p.id),v()});const G=document.createElement("label");G.className="backdropDesktopCheck",G.title=`Change ${f} too`;const I=document.createElement("input");return I.type="checkbox",I.className="input",I.setAttribute("aria-label",`Change ${f}`),I.addEventListener("change",()=>N(p.id)),G.append(I),S.append(k,G),R.show(p.id,L),S}function te(){var k;const p=a.getLayout(),m=p.desktopWidth||window.innerWidth||16,f=p.desktopHeight||window.innerHeight||9;u.style.setProperty("--desktop-preview-width",`${m}px`),u.style.setProperty("--desktop-preview-height",`${f}px`),u.style.setProperty("--backdrop-desktop-aspect",String(m/f));const S=((k=u.querySelector(".backdropDesktopPreview"))==null?void 0:k.clientWidth)??0;S>0&&u.style.setProperty("--desktop-preview-scale",String(S/m))}function U(){const p=a.listDesktopSlots(),m=a.getCurrentDesktopId(),f=X();T=new Set(f.includes(m)?f:[m]);const S=p.flatMap((k,L)=>k?[de(k,L)]:[]);u.replaceChildren(...S),u.style.setProperty("--backdrop-desktop-columns",String(S.length>Ye?Qt:Ye)),te(),v()}D.addEventListener("click",()=>{const p=a.listDesktops().map(({id:m})=>m);T=new Set(T.size===p.length?[a.getCurrentDesktopId()]:p),v()}),U();const H=typeof ResizeObserver>"u"?null:new ResizeObserver(te);H==null||H.observe(u);const z=document.getElementById("desktop");z&&(H==null||H.observe(z));const O=typeof IntersectionObserver>"u"?null:new IntersectionObserver(p=>{i.dataset.inView=String(p.at(-1).isIntersecting)});return O==null||O.observe(i),{selected:X,refresh(){R.refreshBackdrops(),v()},hydrate:U,focus(){var p;(p=u.querySelector('[aria-current="true"]'))==null||p.focus()},destroy(){H==null||H.disconnect(),O==null||O.disconnect(),R.release()}}}const os={color:"Solid color",picture:"Picture",slideshow:"Slideshow"},it={color:"A single color fills the Desktop.",picture:"One Wallpaper fills the Desktop. Images stay in this browser only; they do not sync and are not part of a Backup.",slideshow:"Every selected Wallpaper takes a turn; click one to leave it out. Images stay in this browser only; they do not sync and are not part of a Backup."},$e="Or drop image files here.",ls='<svg class="lucide lucide-save" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>',Ze={fill:"Fill",fit:"Fit",stretch:"Stretch",tile:"Tile",center:"Center"},is=[{label:"Common",modes:[["normal","Normal (none)"],["multiply","Multiply"],["screen","Screen"],["overlay","Overlay"]]},{label:"More effects",modes:[["darken","Darken"],["lighten","Lighten"],["color-dodge","Color dodge"],["color-burn","Color burn"],["hard-light","Hard light"],["soft-light","Soft light"],["difference","Difference"],["exclusion","Exclusion"],["hue","Hue"],["saturation","Saturation"],["color","Color"],["luminosity","Luminosity"]]}],ns="This removes the image from this browser and cannot be undone.";function ds(e){if(e===at)return"New tab";if(e<60)return`${e} minute${e===1?"":"s"}`;if(e<1440){const l=e/60;return`${l} hour${l===1?"":"s"}`}return"1 day"}function Ue(e){return e===at?"Each new tab shows the next picture.":"Open tabs switch on schedule; a new tab shows the current picture."}function Ge(e,l,a){return e.map(i=>`<option value="${i}"${i===a?" selected":""}>${l(i)}</option>`).join("")}function ne(...e){return`data-backdrop-modes="${e.join(" ")}"`}function rs(e){const l=Ge(["color","picture","slideshow"],r=>os[r],e.backdropMode),a=Ge(Object.keys(Ze),r=>Ze[r],e.wallpaperFit),i=Ge(st,ds,e.slideshowMinutes),u=is.map(r=>`<optgroup label="${r.label}">${r.modes.map(([D,j])=>`<option value="${D}"${D===e.backgroundBlendMode?" selected":""}>${j}</option>`).join("")}</optgroup>`).join("");return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <label class="label" for="backdropMode">Background type</label>
        <p id="backdropModeHelp" class="fieldHelp">${it[e.backdropMode]}</p>
      </div>
      <select class="select" id="backdropMode" aria-describedby="backdropModeHelp">${l}</select>
    </div>
    <div class="backdropPickerRow">
      <div class="backdropPicker" data-wallpaper-dropzone>
        <div class="backdropPanel" ${ne("color")}>
          <span class="label" id="solidColorLabel">Choose a color</span>
          <div class="solidColorSwatches" role="radiogroup" aria-labelledby="solidColorLabel" data-solid-swatches></div>
          <div class="backdropPanelActions">
            <button type="button" class="btn" data-variant="outline" data-size="sm" id="customColorButton">Custom color</button>
            <input type="color" id="customColorInput" class="visuallyHiddenColor" tabindex="-1" aria-hidden="true" value="${e.solidColor}">
          </div>
        </div>
        <div class="backdropPanel" ${ne("picture","slideshow")}>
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
            <button type="submit" class="btn" data-variant="outline" data-size="icon" id="saveWallpaperUrlButton" aria-label="Save image URL" title="Save image URL">${ls}</button>
          </form>
        </div>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ne("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowInterval">Change picture every</label>
        <p class="fieldHelp" id="slideshowIntervalHelp">${Ue(e.slideshowMinutes)}</p>
      </div>
      <select class="select" id="slideshowInterval">${i}</select>
    </div>
    <div class="settingsRow" role="group" ${ne("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowShuffle">Shuffle the picture order</label>
      </div>
      <input type="checkbox" class="input" id="slideshowShuffle"${e.slideshowShuffle?" checked":""}>
    </div>
    <div class="settingsRow" role="group" ${ne("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperFit">Wallpaper fit</label>
        <p class="fieldHelp">How the image fills the Desktop.</p>
      </div>
      <select class="select" id="wallpaperFit">${a}</select>
    </div>
    <div class="settingsRow" role="group" ${ne("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBlur">Blur</label>
        <p class="fieldHelp">Softens the image behind Cards.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBlur" min="0" max="${kt}" step="1" value="${e.wallpaperBlur}">
        <output for="wallpaperBlur" id="wallpaperBlurValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ne("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBrightness">Brightness</label>
        <p class="fieldHelp">Darken a busy image so Card labels stay readable.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBrightness" min="${ft}" max="${wt}" step="1" value="${e.wallpaperBrightness}">
        <output for="wallpaperBrightness" id="wallpaperBrightnessValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ne("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="blendMode">Blend mode</label>
        <p class="fieldHelp">Mixes a color into the image.</p>
      </div>
      <select class="select" name="blendMode" id="blendMode">${u}</select>
    </div>
    <div class="settingsRow" role="group" data-blend-color-row>
      <div class="settingsRowText">
        <span class="label" id="blendColorLabel"></span>
        <p class="fieldHelp" id="blendColorHelp"></p>
      </div>
      <input type="color" id="blendColor" value="${e.background}" aria-labelledby="blendColorLabel" aria-describedby="blendColorHelp">
    </div>
  `}function ze(e){const l=Number(e.min),a=Number(e.max),i=(Number(e.value)-l)/(a-l)*100;e.style.setProperty("--slider-value",`${i}%`)}function Ce(e,l){return`${e} ${l}${e===1?"":"s"}`}function cs(e){const{root:l,getBackdrop:a,commit:i}=e,u=bt(),r=s=>l.querySelector(s),D=r("#backdropMode"),j=r("#backdropModeHelp"),R=r("[data-wallpaper-dropzone]"),T=r("[data-solid-swatches]"),X=r("#customColorButton"),F=r("#customColorInput"),pe=r("[data-wallpaper-gallery-label]"),v=r("[data-wallpaper-gallery]"),P=r("#addWallpaperButton"),N=r("#wallpaperFileInput"),de=r("#wallpaperStatus"),te=r("#wallpaperUrlForm"),U=r("#wallpaperUrlInput"),H=r("#saveWallpaperUrlButton"),z=r("#slideshowInterval"),O=r("#slideshowIntervalHelp"),p=r("#slideshowShuffle"),m=r("#wallpaperFit"),f=r("#wallpaperBlur"),S=r("#wallpaperBlurValue"),k=r("#wallpaperBrightness"),L=r("#wallpaperBrightnessValue"),B=r("#blendMode"),M=r("#blendColor"),Y=r("[data-blend-color-row]"),se=r("#blendColorLabel"),G=r("#blendColorHelp");let I=[],Z=!1,ae=0;function _(s){de.textContent=s}function ue(s){var t;const{solidColor:n,slideshowExcludedIds:g,wallpaperImageId:d}=a();if(s==="color")return{backdropMode:s,solidColor:n};if(s==="slideshow")return{backdropMode:s,slideshowExcludedIds:g};const b=I.some(o=>o.id===d);return{backdropMode:s,wallpaperImageId:b?d:((t=I[0])==null?void 0:t.id)??d}}function ke(){const s=a().backdropMode;D.value=s,j.textContent=it[s];for(const n of l.querySelectorAll("[data-backdrop-modes]"))n.hidden=!n.dataset.backdropModes.split(" ").includes(s);pe.textContent=s==="slideshow"?"Slideshow pictures":"Wallpapers",v.dataset.mode=s,x()}function x(){const s=a(),n=s.backgroundBlendMode!=="normal";Y.hidden=!Et(s),se.textContent=n?"Blend color":"Color around the image",G.textContent=n?"Mixed into the image using the blend mode above.":"Fills any space the image leaves empty."}function fe(){const s=a();f.value=String(s.wallpaperBlur),k.value=String(s.wallpaperBrightness),S.textContent=`${s.wallpaperBlur}px`,L.textContent=`${s.wallpaperBrightness}%`,ze(f),ze(k)}function we(){const s=a(),n=s.solidColor.toLowerCase(),g=[...Dt],d=s.customSolidColor||(_e(n)?"":n);d&&!_e(d)&&g.push({color:d,name:"Custom color"}),T.replaceChildren(...g.map(b=>{const t=document.createElement("button");return t.type="button",t.className="solidColorSwatch",t.setAttribute("role","radio"),t.setAttribute("aria-checked",String(b.color===n)),t.setAttribute("aria-label",`${b.name} ${b.color}`),t.title=b.name,t.tabIndex=b.color===n?0:-1,t.style.setProperty("--swatch-color",b.color),t.dataset.color=b.color,t.addEventListener("click",()=>be(b.color)),t}))}function be(s,n=!1,g=!1){var b;if(!yt(s))return;const d=s.toLowerCase();i({backdropMode:"color",solidColor:d,...g&&!_e(d)?{customSolidColor:d}:{}}),F.value=d,we(),n&&((b=T.querySelector('[aria-checked="true"]'))==null||b.focus())}T.addEventListener("keydown",s=>{const g={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[s.key];if(g===void 0)return;s.preventDefault();const d=[...T.querySelectorAll("[data-color]")],b=d.findIndex(o=>o.getAttribute("aria-checked")==="true"),t=d[(b+g+d.length)%d.length];t!=null&&t.dataset.color&&be(t.dataset.color,!0)}),X.addEventListener("click",()=>{const s=a();F.value=s.customSolidColor||s.solidColor,F.click()}),F.addEventListener("input",()=>{be(F.value,!1,!0)});function oe(s){const n=a();return n.backdropMode==="slideshow"?!n.slideshowExcludedIds.includes(s):n.wallpaperImageId===s}function ye(){return a().backdropMode==="slideshow"?"aria-checked":"aria-pressed"}function J(){const s=ye();for(const n of v.querySelectorAll("button[data-wallpaper-id]"))n.setAttribute(s,String(oe(n.dataset.wallpaperId)))}function he(s){i({backdropMode:"picture",wallpaperImageId:s}),J()}function Ae(s){const n=a().slideshowExcludedIds,g=!n.includes(s);i({backdropMode:"slideshow",slideshowExcludedIds:g?[...n,s]:n.filter(b=>b!==s)}),J();const d=I.filter(b=>oe(b.id)).length;_(d===0?"No pictures are selected, so the Desktop is a plain color.":`${Ce(d,"picture")} in the Slideshow.`)}function De(s){const n=s.name||"Wallpaper",g=a().backdropMode==="slideshow",d=document.createElement("button");d.type="button",d.className="wallpaperThumb",d.dataset.wallpaperId=s.id,d.title=s.sourceUrl?`${n}
${s.sourceUrl}${Xe(s)?`
Loads from the web each time`:""}`:n,d.setAttribute("aria-label",n),g&&d.setAttribute("role","checkbox"),d.setAttribute(ye(),String(oe(s.id))),d.addEventListener("click",()=>g?Ae(s.id):he(s.id));const b=document.createElement("img");b.alt="",b.decoding="async";const t=u.peekUrl(s.id,"thumbnail");return t?b.src=t:u.urlFor(s.id,"thumbnail").then(o=>{o&&(b.src=o)}),d.append(b),d}function Me(){const s=a().backdropMode==="slideshow";v.replaceChildren(...I.map(n=>{const g=document.createElement("li");if(g.className="wallpaperGalleryItem",s){const b=document.createElement("span");return b.className="wallpaperCheck",b.setAttribute("aria-hidden","true"),g.append(De(n),b),g}const d=document.createElement("button");return d.type="button",d.className="wallpaperRemove",d.setAttribute("aria-label",`Remove ${n.name||"wallpaper"}`),d.title="Remove",d.textContent="×",d.addEventListener("click",()=>{e.confirmRemove(()=>void re(n.id))}),g.append(De(n),d),g}))}function Te(){const s=a();return I.length===0?"Add images to use them as Wallpapers.":s.backdropMode==="picture"&&s.wallpaperImageId&&!I.some(n=>n.id===s.wallpaperImageId)?"The selected wallpaper is not stored in this browser.":$e}async function le(){I=await u.list("wallpaper");const s=Te();s!==$e&&_(s),Me()}async function re(s){await u.remove(s),e.forgetWallpaper(s),i({}),await le(),_("Wallpaper removed.")}async function Le(s){const n=s.filter(o=>o.type.startsWith("image/"));if(n.length===0||Z){s.length>0&&n.length===0&&_("Choose image files.");return}ie(!0),_(`Adding ${Ce(n.length,"image")}…`);const g=ae;let d=null,b=0;for(const o of n)try{d=await u.add(o,"wallpaper")}catch{b+=1}ie(!1),d&&(ae===g&&a().backdropMode==="picture"?i({backdropMode:"picture",wallpaperImageId:d.id}):i({})),await le();const t=n.length-b;_(b===0?`Added ${Ce(t,"image")}.`:`Added ${Ce(t,"image")}; ${Ce(b,"file")} could not be read.`)}function ie(s){Z=s,P.disabled=s,H.disabled=s}async function ge(){if(Z)return;const s=St(U.value);if(!s){_(U.value.trim()?"Enter a web address that starts with https://.":"Paste an image URL to save it."),U.focus();return}const n=I.find(t=>t.sourceUrl===s);if(n){U.value="",a().backdropMode==="picture"&&he(n.id),_("That image is already in the gallery.");return}ie(!0),_("Saving image…");const g=ae;let d=null,b="";try{d=await u.addFromUrl(s,"wallpaper")}catch(t){b=t instanceof Ct&&t.problem==="invalid"?"Enter a web address that starts with https://.":"No image could be loaded from that address."}if(ie(!1),!d){_(b);return}U.value="",i(ae===g&&a().backdropMode==="picture"?{backdropMode:"picture",wallpaperImageId:d.id}:{}),await le(),_(Xe(d)?"Saved as a link; that site does not let StartDesk keep a copy, so it loads from the web.":"Image saved.")}D.addEventListener("change",()=>{ht(D.value)&&(i(ue(D.value)),ke(),Me(),_(Te()))}),P.addEventListener("click",()=>N.click()),te.addEventListener("submit",s=>{s.preventDefault(),ge()}),N.addEventListener("change",()=>{const s=[...N.files??[]];N.value="",Le(s)}),R.addEventListener("dragover",s=>{var n;a().backdropMode==="color"||!((n=s.dataTransfer)!=null&&n.types.includes("Files"))||(s.preventDefault(),R.dataset.dragOver="true")}),R.addEventListener("dragleave",s=>{R.contains(s.relatedTarget)||delete R.dataset.dragOver}),R.addEventListener("drop",s=>{var n;(n=s.dataTransfer)!=null&&n.files.length&&(s.preventDefault(),delete R.dataset.dragOver,Le([...s.dataTransfer.files]))}),z.addEventListener("change",()=>{const s=Number(z.value);st.includes(s)&&(i({slideshowMinutes:s}),O.textContent=Ue(s))}),p.addEventListener("change",()=>{i({slideshowShuffle:p.checked})}),m.addEventListener("change",()=>{gt(m.value)&&(i({wallpaperFit:m.value}),x())}),f.addEventListener("input",()=>{i({wallpaperBlur:mt(f.value)}),fe()}),k.addEventListener("input",()=>{i({wallpaperBrightness:vt(k.value)}),fe()}),B.addEventListener("change",()=>{i({backgroundBlendMode:B.value}),x()}),M.addEventListener("input",()=>{i({background:M.value})});function Q(){ae+=1,Z||_($e);const s=a();m.value=s.wallpaperFit,z.value=String(s.slideshowMinutes),O.textContent=Ue(s.slideshowMinutes),p.checked=s.slideshowShuffle,B.value=s.backgroundBlendMode,M.value=s.background,F.value=s.solidColor,ke(),fe(),we(),le()}return Q(),{hydrate:Q}}const ps=1e3,us=640,bs=.9,hs=.85,Ee={general:"General",backup:"Backup",desktops:"Desktops"},gs="This replaces all Settings and Cards and cannot be undone.",ms="This deletes this Desktop and cannot be undone. Its Cards go to the Recycle Bin.",vs={auto:"Auto fits the Desktop to the browser's available viewport.",fixed:"Fixed uses the width and height below; the Desktop can be moved.",scale:"Scale fits the Desktop to the window; dragging is disabled."};function Ve(e){return vs[e]}const ks=[{mode:"system",label:"System",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{mode:"light",label:"Light",lucide:"sun",svg:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'},{mode:"dark",label:"Dark",lucide:"moon",svg:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'}];function fs(e){return`<div class="uiModeSwitcher" role="radiogroup" id="uiModeSwitcher" aria-labelledby="uiModeLabel" aria-describedby="uiModeHelp">${ks.map(({mode:a,label:i,lucide:u,svg:r})=>{const D=a===e;return`<button type="button" role="radio" class="uiModeOption" data-ui-mode="${a}" aria-checked="${D}" tabindex="${D?0:-1}" aria-label="${i}" data-tooltip="${i}"><svg class="lucide lucide-${u}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}</svg></button>`}).join("")}</div>`}const ws=[{page:"general",lucide:"sliders-horizontal",svg:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>'},{page:"backup",lucide:"archive",svg:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>'},{page:"desktops",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'}];function ys(){return ws.map(({page:e,lucide:l,svg:a})=>{const i=Ee[e];return`<li><button type="button" id="settingsTab${i}" data-settings-page="${e}"${e==="general"?' data-active="true" aria-current="page"':""} aria-controls="settingsPage${i}" data-tooltip="${i}" data-side="right"><svg class="lucide lucide-${l}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${a}</svg><span>${i}</span></button></li>`}).join("")}const nt="custom",dt="Set your own columns and rows, from 1 to 100 each.",Ss=" — too small for the Cards on this Desktop";function Cs(){return[...Fe.map(e=>`<option value="${e.id}">${e.label}</option>`),`<option value="${nt}">Custom</option>`].join("")}function Es(e,l){var a;return((a=ot(e,l))==null?void 0:a.help)??dt}function Ds(e,l,a){const i=Wt().map(u=>`<option value="${u.id}"${u.id===e.activeStyleProfileId?" selected":""}>${u.displayName}</option>`).join("");return`
    <div class="settingsContainer ${Ft}">
      <aside id="settingsSidebar" class="sidebar settingsSidebar" data-side="left" data-sidebar-initialized>
        <nav aria-label="Settings navigation">
          <section>
            <div role="group" aria-labelledby="settingsNavigationLabel">
              <h3 id="settingsNavigationLabel">Pages</h3>
              <ul>${ys()}</ul>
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
                      <p id="displayModeHelp" class="fieldHelp">${Ve(e.displayMode)}</p>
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
                      <p id="desktopGridPresetHelp" class="fieldHelp">${Es(e.desktopColumns,e.desktopRows)}</p>
                    </div>
                    <select class="select" name="desktopGridPreset" id="desktopGridPreset" aria-describedby="desktopGridPresetHelp">
                      ${Cs()}
                    </select>
                  </div>
                  <div class="settingsRow gridSizeInputsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label">Columns and rows</span>
                      <p id="desktopSizeHelp" class="fieldHelp">${lt(e.desktopColumns,e.desktopRows,a)}</p>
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
                  ${ts()}
                  ${rs(e)}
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
                      ${i}
                    </select>
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" id="uiModeLabel">UI mode</span>
                      <p id="uiModeHelp" class="fieldHelp">Light, dark, or follow the system for StartDesk chrome only.</p>
                    </div>
                    ${fs(e.uiMode)}
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="uiScale">UI scale</label>
                      <p id="uiScaleHelp" class="fieldHelp">Scales menus and modals only; Cards and Tiles keep their sizes.</p>
                    </div>
                    <input class="input" type="number" id="uiScale" value="${e.uiScale}" min="${Ut}" max="${zt}" step="0.01" aria-describedby="uiScaleHelp">
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="fontScale">Card label scale</label>
                      <p id="fontScaleHelp" class="fieldHelp">Scales Card labels only; menus and modals use chrome rem.</p>
                    </div>
                    <input class="input" type="number" id="fontScale" value="${l}" min="0.5" max="3" step="0.01" aria-describedby="fontScaleHelp">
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
                      <input class="input" type="range" id="cardDoubleClickMs" min="${Vt}" max="${qt}" step="50" value="${e.cardDoubleClickMs}" aria-describedby="cardDoubleClickMsHelp">
                      <output for="cardDoubleClickMs" id="cardDoubleClickMsValue" class="settingsSliderValue"></output>
                    </div>
                  </div>
                  ${Xt().addToStartDeskMenu?`<div class="settingsRow" role="group">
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
                    <input class="input" type="text" id="customTabTitle" maxlength="${jt}" placeholder="StartDesk" spellcheck="false" aria-describedby="customTabTitleHelp">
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
                      <p class="fieldHelp">See every keyboard shortcut. Press ${Kt("help")} on the Desktop to open it anytime.</p>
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
  `}function Re(e){Zt(e.getShownSettings(),e.getResolvedAppearance())}function Ms(e){var i;const l=document.getElementById(e),a=(i=l==null?void 0:l.closest(".settingsPage"))==null?void 0:i.parentElement;l&&a&&(a.scrollTop+=l.getBoundingClientRect().top-a.getBoundingClientRect().top)}function rt(){const e=document.documentElement;return{width:e.clientWidth||window.innerWidth||0,height:e.clientHeight||window.innerHeight||0}}function Je(e){const l=rt();return e?{width:Math.min(e.width,l.width),height:Math.min(e.height,l.height)}:{width:Math.min(Math.round(l.width*bs),ps),height:Math.min(Math.round(l.height*hs),us)}}function Qe(e){const l=document.querySelector(".fixedDisplayInputContainer");l&&(l.style.display=e==="fixed"?"flex":"none")}function We(e,l,a){const i=document.getElementById("desktopSizeHelp");i&&(i.textContent=lt(e,l,a))}function Ts(e){return e==="fixed"||e==="scale"||e==="auto"?e:"auto"}function me(e,l){const a=Number(e.value);return Number.isFinite(a)?a:l}function et(e,l){const a=e.getBoundingClientRect();return l<a.top+a.height/2}function He(e){for(const a of Object.keys(Ee)){const i=Ee[a],u=document.getElementById(`settingsTab${i}`),r=document.getElementById(`settingsPage${i}`);if(!u||!r)continue;const D=a===e;u.dataset.active=D?"true":"false",D?u.setAttribute("aria-current","page"):u.removeAttribute("aria-current"),D&&r.hidden&&r.parentElement&&(r.parentElement.scrollTop=0),r.hidden=!D}const l=document.getElementById("settingsPageTitle");l&&(l.textContent=Ee[e])}function ve(e,l,a){e.textContent=l,e.dataset.status=a,e.dataset.variant=a==="error"?"destructive":a,e.setAttribute("aria-live",a==="error"?"assertive":"polite"),e.hidden=l===""}async function Ls(e,l,a){try{await navigator.clipboard.writeText(e),ve(a,"Copied backup.","success")}catch{l.value=e,ve(a,"Clipboard blocked - copy the text below.","error")}}async function xs(e,l="general",a={}){var b;const i=l==="backdrop"?"general":l;if(!await Mt(Se))return;let u=Oe(e.getCards().map(t=>t.position));const r=document.activeElement instanceof HTMLElement?document.activeElement:null;function D(t){t.code!=="Escape"||v.body.querySelector(".confirmOverlay")||(t.preventDefault(),Gt(Se))}let j=null,R=!0;function T(){var c;const t=Je(j),o=rt();R=!0,(c=v.resize)==null||c.call(v,t.width,t.height),R=!1;const C=Math.max(0,o.width-t.width),$=Math.max(0,o.height-t.height),w=(y,h)=>y>=0&&y<=h?y:j?Math.min(Math.max(y,0),h):Math.round(h/2);v.x=w(v.x,C),v.y=w(v.y,$),v.move()}let X;const F=Je(null),pe=Tt(),v=new window.WinBox({id:`winbox-${Se}`,title:"Settings",x:"center",y:"center",width:F.width,minwidth:pe.width,height:F.height,minheight:pe.height,maxwidth:Number.MAX_SAFE_INTEGER,maxheight:Number.MAX_SAFE_INTEGER,class:[Lt,"no-min","no-max","no-full"],onresize(t,o){R||(j={width:t,height:o})},onclose(){Bt(Se),X==null||X(),document.removeEventListener("keydown",D),window.removeEventListener("resize",T),r!=null&&r.isConnected&&r.focus()}});R=!1;const P=v.body.parentElement;P==null||P.setAttribute("role","dialog"),P==null||P.setAttribute("aria-modal","true"),P==null||P.setAttribute("aria-label","Settings"),document.addEventListener("keydown",D),It(Se,v),xt(v),v.body.insertAdjacentHTML("beforeend",Ds(e.getSettings(),e.getResolvedAppearance().tokens.cardLabelScale,u));const N=v.body.querySelector(".settingsContainer")??v.body;Jt(N),v.body.onmousedown=t=>{t.stopPropagation()},Rt(v),window.addEventListener("resize",T);const de=document.getElementById("displayMode"),te=document.getElementById("fixedWidthInput"),U=document.getElementById("fixedHeightInput"),H=document.getElementById("desktopColumns"),z=document.getElementById("desktopRows"),O=document.getElementById("desktopGridPreset"),p=document.getElementById("desktopGridPresetHelp"),m=document.getElementById("styleProfile"),f=document.getElementById("uiModeSwitcher"),S=Array.from(f.querySelectorAll("[data-ui-mode]")),k=document.getElementById("uiScale"),L=document.getElementById("fontScale"),B=document.getElementById("cardOpenMode"),M=document.getElementById("cardDoubleClickMs"),Y=document.getElementById("cardDoubleClickMsValue"),se=v.body.querySelector(".cardDoubleClickRow"),G=document.getElementById("addToStartDeskMenu"),I=document.getElementById("tabTitleMode"),Z=document.getElementById("customTabTitle"),ae=v.body.querySelector(".customTabTitleRow"),_=v.body.querySelector('[data-action="show-shortcuts"]'),ue=document.getElementById("displayModeHelp");function ke(){Y.textContent=`${e.getSettings().cardDoubleClickMs}ms`,ze(M)}function x(t){e.updateSettings(t),Re(e)}function fe(t){e.updateStyleOverlay(t),Re(e)}function we(){const t=e.getSettings().uiMode;for(const o of S){const C=o.dataset.uiMode===t;o.setAttribute("aria-checked",String(C)),o.tabIndex=C?0:-1}}function be(t){const o=t.dataset.uiMode;o!==e.getSettings().uiMode&&x({uiMode:o}),we()}function oe(t){u=Oe(e.getCards().map(w=>w.position));const{desktopColumns:o,desktopRows:C}=e.getSettings(),$=t==="custom"?null:ot(o,C);for(const w of O.options){const c=Fe.find(h=>h.id===w.value);if(!c)continue;const y=Yt(c.columns,c.rows,u);w.disabled=!y,w.textContent=y?c.label:`${c.label}${Ss}`}O.value=($==null?void 0:$.id)??nt,p.textContent=($==null?void 0:$.help)??dt,H.disabled=$!==null,z.disabled=$!==null,H.value=String(o),z.value=String(C),We(o,C,u)}function ye(){const t=e.getSettings();de.value=t.displayMode,te.value=String(t.fixedWidth),U.value=String(t.fixedHeight),oe("match"),m.value=e.getResolvedAppearance().profileId,k.value=String(t.uiScale),L.value=String(e.getResolvedAppearance().tokens.cardLabelScale),B.value=t.cardOpenMode,se.hidden=t.cardOpenMode!=="doubleClick",M.value=String(t.cardDoubleClickMs),ke(),G&&(G.checked=t.addToStartDeskMenu),I.value=t.tabTitleMode,Z.value=t.customTabTitle,ae.hidden=t.tabTitleMode!=="custom",we(),ue&&(ue.textContent=Ve(t.displayMode)),Qe(t.displayMode)}ye(),O.addEventListener("change",()=>{const t=Fe.find(o=>o.id===O.value);if(!t){oe("custom");return}x({desktopColumns:t.columns,desktopRows:t.rows}),oe("match")}),de.addEventListener("change",()=>{const t=Ts(de.value);x({displayMode:t}),ue&&(ue.textContent=Ve(t)),Qe(t)}),te.addEventListener("input",()=>{x({fixedWidth:me(te,e.getSettings().fixedWidth)})}),U.addEventListener("input",()=>{x({fixedHeight:me(U,e.getSettings().fixedHeight)})}),H.addEventListener("input",()=>{const t=e.getSettings(),o=Ht(me(H,t.desktopColumns),t.desktopRows,u);H.value=String(o),x({desktopColumns:o});const C=e.getSettings();We(C.desktopColumns,C.desktopRows,u)}),z.addEventListener("input",()=>{const t=e.getSettings(),o=$t(me(z,t.desktopRows),t.desktopColumns,u);z.value=String(o),x({desktopRows:o});const C=e.getSettings();We(C.desktopColumns,C.desktopRows,u)});const J=as({root:N,state:e,siteFaviconStore:a.siteFaviconStore,onView:()=>{he.hydrate(),oe("match")}});X=()=>J.destroy();const he=cs({root:N,getBackdrop:()=>tt(e.getShownSettings()),commit:t=>{e.updateDesktopBackdrops(J.selected(),t),Re(e),J.refresh()},forgetWallpaper:t=>e.forgetWallpaper(t),confirmRemove:t=>Ne(N,{message:ns,confirmLabel:"Remove",onConfirm:t})});m.addEventListener("change",()=>{x({activeStyleProfileId:m.value}),L.value=String(e.getResolvedAppearance().tokens.cardLabelScale)}),f.addEventListener("click",t=>{const o=t.target.closest("[data-ui-mode]");o&&be(o)}),f.addEventListener("keydown",t=>{const o=t.key==="ArrowRight"||t.key==="ArrowDown"?1:t.key==="ArrowLeft"||t.key==="ArrowUp"?-1:0,C=S.indexOf(t.target);if(o===0||C===-1)return;t.preventDefault();const $=S.length,w=S[(C+o+$)%$];be(w),w.focus()}),k.addEventListener("input",()=>{const t=At(me(k,e.getSettings().uiScale));k.value=String(t),x({uiScale:t})}),L.addEventListener("input",()=>{let t=me(L,e.getResolvedAppearance().tokens.cardLabelScale);t<.5&&(t=.5),t>3&&(t=3),L.value=String(t),fe({cardLabelScale:t})}),B.addEventListener("change",()=>{Pt(B.value)&&(x({cardOpenMode:B.value}),se.hidden=B.value!=="doubleClick")}),M.addEventListener("input",()=>{x({cardDoubleClickMs:_t(Number(M.value))}),ke()}),G==null||G.addEventListener("change",()=>{x({addToStartDeskMenu:G.checked})}),I.addEventListener("change",()=>{const t=Ot(I.value)?I.value:"startdesk";x({tabTitleMode:t}),ae.hidden=t!=="custom",t==="custom"&&Z.focus()}),Z.addEventListener("input",()=>{x({customTabTitle:Z.value})}),_.addEventListener("click",t=>{t.preventDefault(),Nt(async()=>{const{openShortcuts:o}=await import("./shortcuts-Dj0cuvJI.js");return{openShortcuts:o}},__vite__mapDeps([0,1,2]),import.meta.url).then(({openShortcuts:o})=>o())});const Ae=document.getElementById("settingsTabGeneral"),De=document.getElementById("settingsTabBackup"),Me=document.getElementById("settingsTabDesktops"),Te=document.getElementById("copyBackupButton"),le=document.getElementById("backupPasteField"),re=document.getElementById("backupStatus"),Le=document.getElementById("restoreBackupButton"),ie=document.querySelector("#settingsPageDesktops [data-desktop-list]");let ge=null,Q=null;function s(){ge=null;for(const t of ie.children)t.classList.remove("desktopDragSource","desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position"),t.removeAttribute("aria-grabbed"),t instanceof HTMLElement&&(t.draggable=!1)}function n(t,o,C,$){t.addEventListener("dragenter",w=>{w.preventDefault()}),t.addEventListener("dragover",w=>{if(ge===null)return;w.preventDefault();const c=C!==null&&et(t,w.clientY);t.classList.toggle("desktopDropAbove",c),t.classList.toggle("desktopDropBelow",!c),t.dataset.dropPosition=c?"above":"below"}),t.addEventListener("dragleave",()=>{t.classList.remove("desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position")}),t.addEventListener("drop",w=>{w.preventDefault();const c=ge;if(s(),c===null)return;const y=$.findIndex(V=>(V==null?void 0:V.id)===c);if(y===-1||y===o)return;let h=o;C!==null&&(h=et(t,w.clientY)?y<o?o-1:o:y<o?o:o+1,h=Math.max(0,Math.min(h,Ke-1))),e.moveDesktopToSlot(c,h),g()})}function g(){const t=e.listDesktopSlots(),o=e.getCurrentDesktopId();Q!==null&&!t.some(c=>(c==null?void 0:c.id)===Q)&&(Q=null);const C=t.filter(c=>c!==null).length<=1,$=t.some(c=>c===null),w=t.find(c=>(c==null?void 0:c.id)===Q)??null;ie.classList.toggle("desktopCopyPending",w!==null),ie.replaceChildren(...t.map((c,y)=>{const h=document.createElement("li");h.classList.add("desktopManageRow","item"),h.dataset.variant="outline",h.dataset.size="sm",h.dataset.desktopSlot=String(y);const V=document.createElement("span");if(V.className="desktopNumberBadge",V.textContent=String(y+1),c!==null&&(V.title=`Press ${y+1} to switch to this Desktop`),c===null){h.classList.add("emptyDesktopSlot"),h.dataset.active="false",V.setAttribute("aria-label",`Desktop slot ${y+1} is empty`),V.title=`Desktop slot ${y+1} is empty`;const E=document.createElement("span");if(E.className="emptyDesktopLabel",E.textContent="Empty",n(h,y,null,t),h.append(V,E),w!==null){const A=document.createElement("button");A.type="button",A.classList.add("btn","menuButton","copyDesktopAtButton"),A.dataset.variant="outline",A.textContent="Copy here",A.title=`Copy ${w.name} to slot ${y+1}`,A.addEventListener("click",()=>{e.copyDesktopToSlot(w.id,y)!==null&&(Q=null),g()}),h.append(A)}else{const A=document.createElement("button");A.type="button",A.classList.add("btn","menuButton","createDesktopAtButton"),A.dataset.variant="outline",A.textContent="Create Desktop",A.title=`Create a Desktop in slot ${y+1}`,A.addEventListener("click",()=>{e.createDesktopAt(y),g()}),h.append(A)}return h}h.dataset.desktopId=c.id;const Be=(w==null?void 0:w.id)===c.id,qe=w!==null;h.classList.toggle("desktopCopySource",Be),c.id===o?(h.classList.add("activeDesktopRow"),h.dataset.active="true"):h.dataset.active="false";const ce=document.createElement("input");ce.type="checkbox",ce.className="input activeDesktopCheckbox",ce.checked=c.id===o,ce.setAttribute("aria-label",`Make ${c.name} the active Desktop`),ce.addEventListener("change",()=>{var E;if(!ce.checked){g();return}e.switchToDesktopAt(y),g(),(E=document.querySelector(`#settingsPageDesktops [data-desktop-id="${c.id}"] .activeDesktopCheckbox`))==null||E.focus()});const ee=document.createElement("span");ee.className="dragHandle",ee.setAttribute("role","button"),ee.tabIndex=0,ee.setAttribute("aria-label",`Drag ${c.name} to reorder Desktops`),ee.title="Drag to reorder",ee.addEventListener("mousedown",()=>{h.draggable=!0}),ee.addEventListener("mouseup",()=>{h.draggable=!1}),ee.addEventListener("keydown",E=>{if(E.code!=="ArrowUp"&&E.code!=="ArrowDown")return;E.preventDefault();const A=E.code==="ArrowUp"?-1:1,xe=y+A;if(xe<0||xe>=Ke)return;e.moveDesktopToSlot(c.id,xe),g();const Pe=document.querySelector(`[data-desktop-id="${c.id}"] .dragHandle`);Pe==null||Pe.focus()});let Ie=c.name;const je=()=>{if(W.value.trim()===""){W.value=Ie;return}e.renameDesktop(c.id,W.value),Ie=W.value},W=document.createElement("input");W.type="text",W.classList.add("input","desktopRenameInput"),W.setAttribute("aria-label",`${c.name} Desktop name`),W.spellcheck=!1,W.value=Ie,W.addEventListener("blur",je),W.addEventListener("keydown",E=>{E.code==="Enter"?(E.preventDefault(),je()):E.code==="Escape"&&(E.preventDefault(),E.stopPropagation(),W.value=Ie)});const K=document.createElement("button");K.type="button",K.classList.add("btn","menuButton","desktopDeleteButton"),K.dataset.variant="destructive",K.textContent="Delete",C?(K.disabled=!0,K.title="At least one Desktop must remain."):qe&&(K.disabled=!0,K.title="Finish or cancel the copy first."),K.addEventListener("click",()=>{Ne(N,{message:ms,confirmLabel:"Delete Desktop",onConfirm:()=>{e.deleteDesktop(c.id),g()}})});const q=document.createElement("button");return q.type="button",q.classList.add("btn","menuButton","desktopCopyButton"),q.dataset.variant="outline",q.textContent=Be?"Cancel":"Copy",Be?q.title="Cancel copying this Desktop":qe?(q.disabled=!0,q.title="Finish or cancel the copy first."):$?q.title="Choose an empty slot for a copy of this Desktop":(q.disabled=!0,q.title="No empty Desktop slots available"),q.addEventListener("click",()=>{var E;Q=Be?null:c.id,g(),(E=document.querySelector(`#settingsPageDesktops [data-desktop-id="${c.id}"] .desktopCopyButton`))==null||E.focus()}),h.addEventListener("dragstart",E=>{ge=c.id,h.classList.add("desktopDragSource"),h.setAttribute("aria-grabbed","true"),E.dataTransfer&&(E.dataTransfer.setData("text/plain",c.id),E.dataTransfer.effectAllowed="move")}),h.addEventListener("dragend",s),n(h,y,c.id,t),h.append(ce,ee,V,W,K,q),h}))}function d(){g(),He("desktops")}Ae.addEventListener("click",()=>{J.hydrate(),he.hydrate(),He("general")}),De.addEventListener("click",()=>{He("backup")}),Me.addEventListener("click",d),i==="desktops"?d():i==="backup"&&He("backup"),(b=document.getElementById(`settingsTab${Ee[i]}`))==null||b.focus(),l==="backdrop"&&(Ms("backdropTitle"),J.focus()),Te.addEventListener("click",()=>{Ls(e.exportBackup(),le,re)}),Le.addEventListener("click",()=>{const t=le.value;if(t.trim()===""){ve(re,"Paste a backup first.","error");return}Ne(N,{message:gs,confirmLabel:"Restore",onCancel:()=>{ve(re,"Restore cancelled.","info")},onConfirm:()=>{const o=e.restoreBackup(t);if(!o.ok){ve(re,o.reason,"error");return}le.value="",ve(re,"Restored. Settings and Cards replaced.","success"),u=Oe(e.getCards().map(C=>C.position)),ye(),J.hydrate(),he.hydrate(),g(),Re(e)}})})}export{xs as openSettings,Ms as scrollSettingsTo};
