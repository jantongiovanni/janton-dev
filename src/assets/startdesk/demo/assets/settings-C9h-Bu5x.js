const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-Bm6ch26U.js","./picture-v7yeZDWH.js","./index-C-eewXqs.js","./index-Hf32b1qv.css","./topoGenerator-BXHBjKOY.js","./supporterOffer-BucIuygA.js","./shortcuts-CK5xUHd0.js"])))=>i.map(i=>d[i]);
import{b2 as It,b3 as xt,b4 as Rt,b5 as vt,b6 as Bt,d as At,b7 as $t,b8 as kt,b9 as Ht,ba as Pt,bb as Ot,bc as _t,bd as Nt,be as Ft,bf as Gt,bg as je,_ as Je,bh as Wt,bi as Ut,bj as at,bk as wt,bl as zt,bm as qt,bn as ze,bo as Ue,bp as nt,l as it,bq as Vt,r as jt,br as Ae,bs as Ke,e as Kt,W as Xt,u as Yt,a as Jt,m as Zt,p as Qt,bt as Ze,bu as eo,bv as to,bw as oo,bx as so,by as ao,bz as no,c as io,bA as lo,C as ro,bB as co,bC as po,bD as uo,bE as bo,bF as ho,bG as go,bH as mo,bI as yt,bJ as fo,bK as vo,bL as lt}from"./index-C-eewXqs.js";import{o as ko}from"./opens-DmhkYmkz.js";import{S as wo,c as yo}from"./supporterOffer-BucIuygA.js";import{e as So}from"./styledSelect-B0dU4NQw.js";function St(e,a,s){const n=(s<0?0:s)+1;return`Shortcuts can occupy up to ${e*a} Tiles. The grid cannot shrink below the last shortcut on this Desktop (Tile ${n}).`}function Co(e=globalThis){var s,n,l;const a=(s=e.browser)==null?void 0:s.permissions;return!((l=(n=e.browser)==null?void 0:n.runtime)!=null&&l.getBrowserInfo)||!(a!=null&&a.request)?null:i=>a.request({data_collection:i})}function Eo({email:e,about:a}){return["personalCommunications",...e?["personallyIdentifyingInfo"]:[],...a?["technicalAndInteraction"]:[]]}function To(e,a){return a?{async send(s){return await a(Eo(s)).catch(()=>!1)?e.send(s):"declined"}}:e}const Do=2e4;function Mo(e,a=(...s)=>fetch(...s)){return{async send(s){try{const n=await a(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s),credentials:"omit",signal:AbortSignal.timeout(Do)});if(n.status===429)return"busy";const l=await n.json();return n.ok&&(l==null?void 0:l.sent)===!0?"sent":"failed"}catch{return"failed"}}}}const Lo="https://janton.dev/api/feedback";function Io(){return To(Mo(Lo),Co())}const xo=[["Edge",/Edg\/(\d+)/],["Opera",/OPR\/(\d+)/],["Firefox",/Firefox\/(\d+)/],["Chrome",/Chrome\/(\d+)/],["Safari",/Version\/(\d+).*Safari\//]],Ro=[["Windows",/Windows/],["ChromeOS",/CrOS/],["Android",/Android/],["iOS",/iPhone|iPad/],["macOS",/Mac OS X/],["Linux",/Linux/]];function Bo(e){var n;let a="Unknown browser";for(const[l,i]of xo){const S=i.exec(e);if(S){a=`${l} ${S[1]}`;break}}const s=(n=Ro.find(([,l])=>l.test(e)))==null?void 0:n[0];return s?`${a} on ${s}`:a}const Ao="0.1.0",Ct=Ao,$o=[{label:"Website",help:"What StartDesk can do, with a demo to try.",url:"https://janton.dev/startdesk"},{label:"Privacy policy",help:"What stays in your browser, and the little that leaves it.",url:"https://janton.dev/startdesk/privacy"},{label:"Made by Joe Antongiovanni",help:"More of Joe's projects and work.",url:"https://janton.dev"}],Ho='<svg class="lucide lucide-external-link" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';function Po({label:e,help:a,url:s}){return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <span class="label">${e}</span>
        <p class="fieldHelp">${a}</p>
      </div>
      <a class="btn" data-variant="outline" href="${s}" target="_blank" rel="noopener">${s.replace("https://","")}${Ho}</a>
    </div>`}function Oo(){return`
    <div class="settingsBodyContainer">
      <header class="settingsPageIntro aboutIntro">
        <img class="aboutLogo" alt="" src="data:image/svg+xml,${encodeURIComponent(It)}">
        <div>
          <h2>StartDesk</h2>
          <p data-startdesk-version>Version ${Ct}</p>
        </div>
      </header>
      <p class="aboutDescription">StartDesk turns every new tab into a Desktop you arrange yourself. Turn the links you use into shortcuts, group them in Folders, and keep up to nine Desktops, each with its own background.</p>
      <section class="settingsSection" aria-labelledby="aboutLinksTitle">
        <header class="settingsSectionHeader">
          <h2 id="aboutLinksTitle">Links</h2>
        </header>
        <div class="settingsGroup">${$o.map(Po).join("")}</div>
      </section>
    </div>`}const rt=4,_o='<svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';function No(){return`
    <div class="backdropDesktops" data-backdrop-desktops>
      <div class="backdropDesktopsHeader">
        <p class="fieldHelp" id="backdropDesktopsStatus" role="status"></p>
        <button type="button" class="btn" data-variant="outline" data-size="sm" id="backdropDesktopsAll"></button>
      </div>
      <ul class="backdropDesktopsList" aria-label="Desktops to change"></ul>
    </div>`}function Fo(e){return e.length<=2?e.join(" and "):`${e.slice(0,-1).join(", ")}, and ${e.at(-1)}`}function Go(e){const{root:a,state:s}=e,n=a.querySelector("[data-backdrop-desktops]"),l=n.querySelector(".backdropDesktopsList"),i=n.querySelector("#backdropDesktopsStatus"),S=n.querySelector("#backdropDesktopsAll"),B=a.querySelector("#backdropDesktopsHint"),T=e.previews??xt(s,{siteFaviconStore:e.siteFaviconStore});let v=new Set([s.getCurrentDesktopId()]);function U(){return s.listDesktops().map(p=>p.id).filter(p=>v.has(p))}function _(p){return vt(Bt(s.getSettings(),s.getDesktopBackdrop(p)))}function X(){var j;const p=s.listDesktops();if(p.length===1)return"";const f=s.getCurrentDesktopId(),D=p.filter(({id:H})=>v.has(H)),M=[p.filter(({id:H})=>!v.has(H)).length===0?"Changing every Desktop.":`Changing ${D.length<=3?Fo(D.map(({name:H})=>H)):`${D.length} Desktops`}${D.length===1?" only":""}.`],G=_(f);if(D.some(({id:H})=>!Rt(_(H),G))){const H=((j=p.find(({id:Y})=>Y===f))==null?void 0:j.name)??"";M.push(`The controls show ${H}'s background.`)}return M.join(" ")}function N(){const p=s.getCurrentDesktopId(),f=s.listDesktops().length;for(const A of l.querySelectorAll("[data-desktop-id]")){const M=A.dataset.desktopId,G=M===p;A.dataset.selected=String(v.has(M)),A.dataset.viewed=String(G),A.querySelector("input").checked=v.has(M);const j=A.querySelector(".backdropDesktopView");G?j.setAttribute("aria-current","true"):j.removeAttribute("aria-current")}n.dataset.single=String(f===1),S.hidden=f===1,B&&(B.hidden=f===1),S.textContent=v.size===f?"Select only this one":"Select all";const D=X();i.textContent!==D&&(i.textContent=D)}function I(p){p!==s.getCurrentDesktopId()&&(s.setCurrentDesktopId(p),T.refreshBackdrops(),e.onView())}function P(p){const f=new Set(v);f.delete(p)||f.add(p),f.size>0&&(v=f,f.has(s.getCurrentDesktopId())||I(U()[0])),N()}function C(p,f){const D=p.name||"Untitled",A=document.createElement("li");A.className="backdropDesktop",A.dataset.desktopId=p.id;const M=document.createElement("button");M.type="button",M.className="backdropDesktopView",M.setAttribute("aria-label",`Go to ${D}`);const G=document.createElement("span");G.className="backdropDesktopPreview",G.setAttribute("aria-hidden","true");const j=document.createElement("span");j.className="backdropDesktopCaption";const H=document.createElement("kbd");H.className="kbd",H.textContent=String(f+1);const Y=document.createElement("span");Y.className="backdropDesktopName",Y.textContent=D,j.append(H,Y);const J=document.createElement("span");J.className="backdropDesktopViewing",J.innerHTML=`${_o}Viewing`,M.append(G,J,j),M.addEventListener("click",()=>{v.has(p.id)||(v=new Set([p.id])),I(p.id),N()});const Z=document.createElement("label");Z.className="backdropDesktopCheck",Z.title=`Change ${D} too`;const re=document.createElement("input");return re.type="checkbox",re.className="input",re.setAttribute("aria-label",`Change ${D}`),re.addEventListener("change",()=>P(p.id)),Z.append(re),A.append(M,Z),T.show(p.id,G),A}function O(){var M;const p=s.getLayout(),f=p.desktopWidth||window.innerWidth||16,D=p.desktopHeight||window.innerHeight||9;l.style.setProperty("--desktop-preview-width",`${f}px`),l.style.setProperty("--desktop-preview-height",`${D}px`),l.style.setProperty("--backdrop-desktop-aspect",String(f/D));const A=((M=l.querySelector(".backdropDesktopPreview"))==null?void 0:M.clientWidth)??0;A>0&&l.style.setProperty("--desktop-preview-scale",String(A/f))}function h(){const p=s.listDesktopSlots(),f=s.getCurrentDesktopId(),D=U();v=new Set(D.includes(f)?D:[f]);const A=p.flatMap((M,G)=>M?[C(M,G)]:[]);l.replaceChildren(...A),l.style.setProperty("--backdrop-desktop-columns",String(A.length>rt?Math.ceil(A.length/2):rt)),O(),N()}S.addEventListener("click",()=>{const p=s.listDesktops().map(({id:f})=>f);v=new Set(v.size===p.length?[s.getCurrentDesktopId()]:p),N()}),h();const k=typeof ResizeObserver>"u"?null:new ResizeObserver(O);k==null||k.observe(l);const x=document.getElementById("desktop");x&&(k==null||k.observe(x));const y=typeof IntersectionObserver>"u"?null:new IntersectionObserver(p=>{n.dataset.inView=String(p.at(-1).isIntersecting)});return y==null||y.observe(n),{selected:U,refresh(){T.refreshBackdrops(),N()},hydrate:h,focus(){var p;(p=l.querySelector('[aria-current="true"]'))==null||p.focus()},destroy(){k==null||k.disconnect(),y==null||y.disconnect(),T.release()}}}const Wo={color:"Solid color",picture:"Picture",slideshow:"Slideshow"},Et={color:"A single color fills the Desktop.",picture:"One Wallpaper fills the Desktop. Images stay in this browser only; they do not sync and are not part of a Backup.",slideshow:"Every selected Wallpaper takes a turn; click one to leave it out. Images stay in this browser only; they do not sync and are not part of a Backup."},qe="Or drop image files here.",dt={width:320,height:200},Uo='<svg class="lucide lucide-save" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>',ct={fill:"Fill",fit:"Fit",stretch:"Stretch",tile:"Tile",center:"Center"},zo=[{label:"Common",modes:[["normal","Normal (none)"],["multiply","Multiply"],["screen","Screen"],["overlay","Overlay"]]},{label:"More effects",modes:[["darken","Darken"],["lighten","Lighten"],["color-dodge","Color dodge"],["color-burn","Color burn"],["hard-light","Hard light"],["soft-light","Soft light"],["difference","Difference"],["exclusion","Exclusion"],["hue","Hue"],["saturation","Saturation"],["color","Color"],["luminosity","Luminosity"]]}],qo="This removes the image from this browser and cannot be undone.";function Vo(e){if(e===wt)return"New tab";if(e<60)return`${e} minute${e===1?"":"s"}`;if(e<1440){const a=e/60;return`${a} hour${a===1?"":"s"}`}return"1 day"}function Qe(e){return e===wt?"Each new tab shows the next picture.":"Open tabs switch on schedule; a new tab shows the current picture."}function Xe(e,a,s){return e.map(n=>`<option value="${n}"${n===s?" selected":""}>${a(n)}</option>`).join("")}function ge(...e){return`data-backdrop-modes="${e.join(" ")}"`}function jo(e){const a=Xe(["color","picture","slideshow"],i=>Wo[i],e.backdropMode),s=Xe(Object.keys(ct),i=>ct[i],e.wallpaperFit),n=Xe(kt,Vo,e.slideshowMinutes),l=zo.map(i=>`<optgroup label="${i.label}">${i.modes.map(([S,B])=>`<option value="${S}"${S===e.backgroundBlendMode?" selected":""}>${B}</option>`).join("")}</optgroup>`).join("");return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <label class="label" for="backdropMode">Background type</label>
        <p id="backdropModeHelp" class="fieldHelp">${Et[e.backdropMode]}</p>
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
            <p class="fieldHelp wallpaperStatus" id="wallpaperStatus" role="status" aria-live="polite">${qe}</p>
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
            <button type="submit" class="btn" data-variant="outline" data-size="icon" id="saveWallpaperUrlButton" aria-label="Save image URL" title="Save image URL">${Uo}</button>
          </form>
        </div>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ge("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowInterval">Change picture every</label>
        <p class="fieldHelp" id="slideshowIntervalHelp">${Qe(e.slideshowMinutes)}</p>
      </div>
      <select class="select" id="slideshowInterval">${n}</select>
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
        <input class="input" type="range" id="wallpaperBlur" min="0" max="${_t}" step="1" value="${e.wallpaperBlur}">
        <output for="wallpaperBlur" id="wallpaperBlurValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ge("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBrightness">Brightness</label>
        <p class="fieldHelp">Darken a busy image so shortcut labels stay readable.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBrightness" min="${Nt}" max="${Ft}" step="1" value="${e.wallpaperBrightness}">
        <output for="wallpaperBrightness" id="wallpaperBrightnessValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${ge("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="blendMode">Blend mode</label>
        <p class="fieldHelp">Mixes a color into the image.</p>
      </div>
      <select class="select" name="blendMode" id="blendMode">${l}</select>
    </div>
    <div class="settingsRow" role="group" data-blend-color-row>
      <div class="settingsRowText">
        <span class="label" id="blendColorLabel"></span>
        <p class="fieldHelp" id="blendColorHelp"></p>
      </div>
      <input type="color" id="blendColor" value="${e.background}" aria-labelledby="blendColorLabel" aria-describedby="blendColorHelp">
    </div>
  `}function et(e){const a=Number(e.min),s=Number(e.max),n=(Number(e.value)-a)/(s-a)*100;e.style.setProperty("--slider-value",`${n}%`)}function $e(e,a){return`${e} ${a}${e===1?"":"s"}`}function Ko(e){const{root:a,getBackdrop:s,commit:n}=e,l=At(),i=o=>a.querySelector(o),S=i("#backdropMode"),B=i("#backdropModeHelp"),T=i("[data-wallpaper-dropzone]"),v=i("[data-solid-swatches]"),U=i("#customColorButton"),_=i("#customColorInput"),X=i("[data-wallpaper-gallery-label]"),N=i("[data-wallpaper-gallery]"),I=i("#addWallpaperButton"),P=i("#wallpaperFileInput"),C=i("#wallpaperStatus"),O=i("[data-topo-maps]"),h=i("[data-topo-gallery]"),k=i("#makeTopoButton"),x=i("#wallpaperUrlForm"),y=i("#wallpaperUrlInput"),p=i("#saveWallpaperUrlButton"),f=i("#slideshowInterval"),D=i("#slideshowIntervalHelp"),A=i("#slideshowShuffle"),M=i("#wallpaperFit"),G=i("#wallpaperBlur"),j=i("#wallpaperBlurValue"),H=i("#wallpaperBrightness"),Y=i("#wallpaperBrightnessValue"),J=i("#blendMode"),Z=i("#blendColor"),re=i("[data-blend-color-row]"),Pe=i("#blendColorLabel"),pe=i("#blendColorHelp");let K=[],ne=!1,ie=0;function z(o){C.textContent=o}function ke(o){var m;const{solidColor:d,slideshowExcludedIds:g,wallpaperImageId:r}=s();if(o==="color")return{backdropMode:o,solidColor:d};if(o==="slideshow")return{backdropMode:o,slideshowExcludedIds:g};const b=K.some(F=>F.id===r);return{backdropMode:o,wallpaperImageId:b?r:((m=K[0])==null?void 0:m.id)??r}}function De(){const o=s().backdropMode;S.value=o,B.textContent=Et[o];for(const d of a.querySelectorAll("[data-backdrop-modes]"))d.hidden=!d.dataset.backdropModes.split(" ").includes(o);X.textContent=o==="slideshow"?"Slideshow pictures":"Wallpapers",N.dataset.mode=o,q()}function q(){const o=s(),d=o.backgroundBlendMode!=="normal";re.hidden=!zt(o),Pe.textContent=d?"Blend color":"Color around the image",pe.textContent=d?"Mixed into the image using the blend mode above.":"Fills any space the image leaves empty."}function Me(){const o=s();G.value=String(o.wallpaperBlur),H.value=String(o.wallpaperBrightness),j.textContent=`${o.wallpaperBlur}px`,Y.textContent=`${o.wallpaperBrightness}%`,et(G),et(H)}function Le(){const o=s(),d=o.solidColor.toLowerCase(),g=[...qt],r=o.customSolidColor||(je(d)?"":d);r&&!je(r)&&g.push({color:r,name:"Custom color"}),v.replaceChildren(...g.map(b=>{const m=document.createElement("button");return m.type="button",m.className="solidColorSwatch",m.setAttribute("role","radio"),m.setAttribute("aria-checked",String(b.color===d)),m.setAttribute("aria-label",`${b.name} ${b.color}`),m.title=b.name,m.tabIndex=b.color===d?0:-1,m.style.setProperty("--swatch-color",b.color),m.dataset.color=b.color,m.addEventListener("click",()=>we(b.color)),m}))}function we(o,d=!1,g=!1){var b;if(!Gt(o))return;const r=o.toLowerCase();n({backdropMode:"color",solidColor:r,...g&&!je(r)?{customSolidColor:r}:{}}),_.value=r,Le(),d&&((b=v.querySelector('[aria-checked="true"]'))==null||b.focus())}v.addEventListener("keydown",o=>{const g={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[o.key];if(g===void 0)return;o.preventDefault();const r=[...v.querySelectorAll("[data-color]")],b=r.findIndex(F=>F.getAttribute("aria-checked")==="true"),m=r[(b+g+r.length)%r.length];m!=null&&m.dataset.color&&we(m.dataset.color,!0)}),U.addEventListener("click",()=>{const o=s();_.value=o.customSolidColor||o.solidColor,_.click()}),_.addEventListener("input",()=>{we(_.value,!1,!0)});function ue(o){const d=s();return d.backdropMode==="slideshow"?!d.slideshowExcludedIds.includes(o):d.wallpaperImageId===o}function Ie(){return s().backdropMode==="slideshow"?"aria-checked":"aria-pressed"}function se(){const o=Ie();for(const d of N.querySelectorAll("button[data-wallpaper-id]"))d.setAttribute(o,String(ue(d.dataset.wallpaperId)))}function xe(o){n({backdropMode:"picture",wallpaperImageId:o}),se()}function ae(o){const d=s().slideshowExcludedIds,g=!d.includes(o);n({backdropMode:"slideshow",slideshowExcludedIds:g?[...d,o]:d.filter(b=>b!==o)}),se();const r=K.filter(b=>ue(b.id)).length;z(r===0?"No pictures are selected, so the Desktop is a plain color.":`${$e(r,"picture")} in the Slideshow.`)}function me(o){const d=o.name||"Wallpaper",g=s().backdropMode==="slideshow",r=document.createElement("button");r.type="button",r.className="wallpaperThumb",r.dataset.wallpaperId=o.id,r.title=o.sourceUrl?`${d}
${o.sourceUrl}${at(o)?`
Loads from the web each time`:""}`:d,r.setAttribute("aria-label",d),g&&r.setAttribute("role","checkbox"),r.setAttribute(Ie(),String(ue(o.id))),r.addEventListener("click",()=>g?ae(o.id):xe(o.id));const b=document.createElement("img");b.alt="",b.decoding="async";const m=l.peekUrl(o.id,"thumbnail");return m?b.src=m:l.urlFor(o.id,"thumbnail").then(F=>{F&&(b.src=F)}),r.append(b),r}function Oe(){const o=s().backdropMode==="slideshow";N.replaceChildren(...K.map(d=>{const g=document.createElement("li");if(g.className="wallpaperGalleryItem",o){const b=document.createElement("span");return b.className="wallpaperCheck",b.setAttribute("aria-hidden","true"),g.append(me(d),b),g}const r=document.createElement("button");return r.type="button",r.className="wallpaperRemove",r.setAttribute("aria-label",`Remove ${d.name||"wallpaper"}`),r.title="Remove",r.textContent="×",r.addEventListener("click",()=>{e.confirmRemove(()=>void Re(d.id))}),g.append(me(d),r),g}))}function _e(){const o=s();return K.length===0?"Add images to use them as Wallpapers.":o.backdropMode==="picture"&&o.wallpaperImageId&&!K.some(d=>d.id===o.wallpaperImageId)?"The selected wallpaper is not stored in this browser.":qe}async function fe(){K=await l.list("wallpaper");const{backdropMode:o,wallpaperImageId:d}=s();o==="picture"&&d&&!K.some(r=>r.id===d)&&await l.urlFor(d,"thumbnail")&&(K=await l.list("wallpaper"));const g=_e();g!==qe&&z(g),Oe(),Ne()}async function Ne(){if(s().backdropMode==="color")return;const o=await Je(()=>import("./index-Bm6ch26U.js"),__vite__mapDeps([0,1,2,3]),import.meta.url),d=o.TOPO_READY_MADE.filter(({recipe:r})=>!K.some(b=>b.id===o.topoWallpaperId(r))),g=new Map([...h.children].map(r=>[r.dataset.topoName,r]));h.replaceChildren(...d.map(({name:r,recipe:b})=>{const m=g.get(r);if(m)return m;const F=document.createElement("li");F.className="wallpaperGalleryItem",F.dataset.topoName=r;const t=document.createElement("button");t.type="button",t.className="wallpaperThumb",t.title=r,t.setAttribute("aria-label",`Add topo map ${r}`);const c=document.createElement("canvas");return c.width=dt.width,c.height=dt.height,t.append(c),t.addEventListener("click",()=>{ye(o,r,b,t)}),F.append(t),setTimeout(()=>{const L=c.getContext("2d");if(L&&c.isConnected){const{width:W,height:E}=c;o.paintTopo(L,o.topoTerrain(b.map,W,E),b,W,E)}},0),F})),h.hidden=d.length===0,O.hidden=d.length===0&&!e.makeTopo}async function Re(o){await l.remove(o),e.forgetWallpaper(o),n({}),await fe(),z("Wallpaper removed.")}async function be(o){const d=o.filter(F=>F.type.startsWith("image/"));if(d.length===0||ne){o.length>0&&d.length===0&&z("Choose image files.");return}he(!0),z(`Adding ${$e(d.length,"image")}…`);const g=ie;let r=null,b=0;for(const F of d)try{r=await l.add(F,"wallpaper")}catch{b+=1}he(!1),r&&(ie===g&&s().backdropMode==="picture"?n({backdropMode:"picture",wallpaperImageId:r.id}):n({})),await fe();const m=d.length-b;z(b===0?`Added ${$e(m,"image")}.`:`Added ${$e(m,"image")}; ${$e(b,"file")} could not be read.`)}function he(o){ne=o,I.disabled=o,p.disabled=o}async function Be(){if(ne)return;const o=Wt(y.value);if(!o){z(y.value.trim()?"Enter a web address that starts with https://.":"Paste an image URL to save it."),y.focus();return}const d=K.find(m=>m.sourceUrl===o);if(d){y.value="",s().backdropMode==="picture"&&xe(d.id),z("That image is already in the gallery.");return}he(!0),z("Saving image…");const g=ie;let r=null,b="";try{r=await l.addFromUrl(o,"wallpaper")}catch(m){b=m instanceof Ut&&m.problem==="invalid"?"Enter a web address that starts with https://.":"No image could be loaded from that address."}if(he(!1),!r){z(b);return}y.value="",n(ie===g&&s().backdropMode==="picture"?{backdropMode:"picture",wallpaperImageId:r.id}:{}),await fe(),z(at(r)?"Saved as a link; that site does not let StartDesk keep a copy, so it loads from the web.":"Image saved.")}async function ye(o,d,g,r){var F;if(ne)return;he(!0),r.setAttribute("aria-busy","true"),z(`Drawing ${d}…`);const b=ie,m=await o.addTopoWallpaper(l,g).catch(()=>null);if(he(!1),r.setAttribute("aria-busy","false"),!m){z("This browser couldn't draw that map.");return}n(ie===b&&s().backdropMode==="picture"?{backdropMode:"picture",wallpaperImageId:m.id}:{}),await fe(),document.activeElement===document.body&&((F=N.querySelector(`[data-wallpaper-id="${m.id}"]`))==null||F.focus()),z(`Added ${d}.`)}S.addEventListener("change",()=>{$t(S.value)&&(n(ke(S.value)),De(),Oe(),Ne(),z(_e()))}),I.addEventListener("click",()=>P.click()),k.hidden=!e.makeTopo,k.addEventListener("click",()=>{var o;return(o=e.makeTopo)==null?void 0:o.call(e)}),x.addEventListener("submit",o=>{o.preventDefault(),Be()}),P.addEventListener("change",()=>{const o=[...P.files??[]];P.value="",be(o)}),T.addEventListener("dragover",o=>{var d;s().backdropMode==="color"||!((d=o.dataTransfer)!=null&&d.types.includes("Files"))||(o.preventDefault(),T.dataset.dragOver="true")}),T.addEventListener("dragleave",o=>{T.contains(o.relatedTarget)||delete T.dataset.dragOver}),T.addEventListener("drop",o=>{var d;(d=o.dataTransfer)!=null&&d.files.length&&(o.preventDefault(),delete T.dataset.dragOver,be([...o.dataTransfer.files]))}),f.addEventListener("change",()=>{const o=Number(f.value);kt.includes(o)&&(n({slideshowMinutes:o}),D.textContent=Qe(o))}),A.addEventListener("change",()=>{n({slideshowShuffle:A.checked})}),M.addEventListener("change",()=>{Ht(M.value)&&(n({wallpaperFit:M.value}),q())}),G.addEventListener("input",()=>{n({wallpaperBlur:Pt(G.value)}),Me()}),H.addEventListener("input",()=>{n({wallpaperBrightness:Ot(H.value)}),Me()}),J.addEventListener("change",()=>{n({backgroundBlendMode:J.value}),q()}),Z.addEventListener("input",()=>{n({background:Z.value})});function de(){ie+=1,ne||z(qe);const o=s();M.value=o.wallpaperFit,f.value=String(o.slideshowMinutes),D.textContent=Qe(o.slideshowMinutes),A.checked=o.slideshowShuffle,J.value=o.backgroundBlendMode,Z.value=o.background,_.value=o.solidColor,De(),Me(),Le(),fe()}return de(),{hydrate:de}}const Xo=5e3,pt={feedback:"What do you like, miss, or want to change?",bug:"What happened, and what did you expect? What were you doing just before?"},Yo={busy:"Too many messages were sent from your network. Your message is still here, so try again later.",declined:"Not sent, because Firefox wasn't allowed to send it. Your message is still here, so you can try again and allow it.",failed:"Your message may not have been sent. It is still here, so check your connection and try again."},Tt=()=>({kind:"feedback",message:"",email:"",about:!0});let oe=Tt();function Jo(){return`
    <div class="settingsBodyContainer">
      <header class="settingsPageIntro">
        <h2>Send feedback or report a bug</h2>
        <p>Your message goes to Joe, who makes StartDesk.</p>
      </header>
      <form class="feedbackForm" novalidate>
        <div class="feedbackKinds" role="radiogroup" aria-label="Kind of message">
          <label class="label"><input type="radio" class="input" name="feedbackKind" value="feedback">Feedback or idea</label>
          <label class="label"><input type="radio" class="input" name="feedbackKind" value="bug">Bug report</label>
        </div>
        <div class="field">
          <label class="label" for="feedbackMessage">Message</label>
          <textarea id="feedbackMessage" class="textarea" maxlength="${Xo}" required></textarea>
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
    </div>`}function Zo(e,a){const s=I=>e.querySelector(I),n=s("form"),l=[...e.querySelectorAll('[name="feedbackKind"]')],i=s("#feedbackMessage"),S=s("#feedbackEmail"),B=s("#feedbackAbout"),T=s('[type="submit"]'),v=s(".feedbackStatus"),U=`StartDesk ${Ct}, ${Bo(navigator.userAgent)}`;s("#feedbackAboutText").textContent=U;function _(){for(const I of l)I.checked=I.value===oe.kind;i.placeholder=pt[oe.kind],i.value=oe.message,S.value=oe.email,B.checked=oe.about}function X(I,P=!1){v.textContent=I,v.dataset.variant=P?"error":"success",v.setAttribute("aria-live",P?"assertive":"polite")}function N(I,P){I.setAttribute("aria-invalid","true"),X(P,!0),I.focus()}n.addEventListener("input",()=>{var I;oe={kind:((I=l.find(P=>P.checked))==null?void 0:I.value)==="bug"?"bug":"feedback",message:i.value,email:S.value,about:B.checked},i.placeholder=pt[oe.kind],i.removeAttribute("aria-invalid"),S.removeAttribute("aria-invalid"),X("")}),n.addEventListener("submit",async I=>{if(I.preventDefault(),T.disabled)return;const P=oe.message.trim(),C=oe.email.trim();if(!P){N(i,"Write a message first.");return}if(!S.checkValidity()){N(S,"That email address doesn't look right. Fix it, or leave it empty.");return}const O=oe;X(""),T.disabled=!0,T.textContent="Sending…";const h=await a.send({kind:O.kind,message:P,...C?{email:C}:{},...O.about?{about:U}:{}});if(T.disabled=!1,T.textContent="Send",h!=="sent"){X(Yo[h],!0);return}oe===O&&(oe={...Tt(),email:O.email,about:O.about},_()),X(C?"Sent. Thank you! Joe can reply by email.":"Sent. Thank you!")}),_()}const Qo=["folderFull","home","inbox","search","bookmarks"],ut=e=>e[0].toUpperCase()+e.slice(1);function bt(e,a,s){return`
    <div class="settingsRow coreColorRow">
      <div class="settingsRowText">
        <span class="label" id="${e}Label">${a}</span>
        <p class="fieldHelp">${s}</p>
      </div>
      <div class="coreColorChoice">
        <div class="coreColorSwatches" role="radiogroup" aria-labelledby="${e}Label" data-core-color="${e}"></div>
        <div class="coreColorSamples" aria-hidden="true" data-core-color-samples="${e}"></div>
      </div>
    </div>`}function es(){return`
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
          <div class="settingsRow" role="group">
            <div class="settingsRowText">
              <span class="label">Topo generator</span>
              <p class="fieldHelp">Roll topo wallpapers in any colors, for as long as you like.</p>
            </div>
            <button type="button" class="btn" data-variant="outline" data-action="open-topo-generator">Open the generator</button>
          </div>
          ${bt("iconColor","Icon color","For StartDesk's own icons, and Folders without a color of their own.")}
          ${bt("logoColor","StartDesk icon color","For the icon on this browser tab.")}
          <div class="settingsRow" role="group" data-supporter-only>
            <div class="settingsRowText">
              <span class="label">Your key</span>
              <p class="fieldHelp">Kept in this browser. The same key works in your other browsers too.</p>
            </div>
            <button type="button" class="btn" data-variant="outline" data-action="remove-supporter-key">Remove key</button>
          </div>
        </div>
      </section>
    </div>`}function ts(e){const{root:a,state:s,pack:n}=e,l=h=>a.querySelector(h),i=l("[data-supporter-logo]"),S=l("[data-supporter-intro]"),B=l("[data-supporter-try]"),T=l("[data-supporter-offer]"),v=l('[data-action="open-topo-generator"]');let U={};function _(h){return n.isSupporter()?s.getSettings()[h]:U[h]??"blue"}function X(h,k){n.isSupporter()?s.updateSettings({[h]:k}):U[h]=k,I()}function N(h,k){return h==="logoColor"?[it(k)]:Qo.map(x=>Vt(x,{accent:nt[k]}))}function I(){i.src=it(_("logoColor"));for(const h of["iconColor","logoColor"]){const k=_(h);for(const y of a.querySelectorAll(`[data-core-color="${h}"] button`)){const p=y.dataset.color===k;y.setAttribute("aria-checked",String(p)),y.tabIndex=p?0:-1}const x=[...a.querySelectorAll(`[data-core-color-samples="${h}"] img`)];N(h,k).forEach((y,p)=>{x[p].src=y})}}function P(h){const k=l(`[data-core-color="${h}"]`);k.append(...Ue.map(x=>{const y=document.createElement("button");return y.type="button",y.className="solidColorSwatch",y.setAttribute("role","radio"),y.setAttribute("aria-label",ut(x)),y.title=ut(x),y.dataset.color=x,y.style.setProperty("--swatch-color",nt[x]),y.addEventListener("click",()=>X(h,x)),y})),k.addEventListener("keydown",x=>{var D;const y={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[x.key];if(y===void 0)return;x.preventDefault();const p=Ue.length,f=Ue[(Ue.indexOf(_(h))+y+p)%p];X(h,f),(D=k.querySelector(`[data-color="${f}"]`))==null||D.focus()}),l(`[data-core-color-samples="${h}"]`).append(...N(h,"blue").map(()=>{const x=document.createElement("img");return x.alt="",x}))}function C(){const h=n.since(),k=h!==null;S.textContent=k?`Supporter since ${new Intl.DateTimeFormat(void 0,{month:"long",year:"numeric"}).format(h)}. Thank you.`:`StartDesk is free to use. For ${wo}, once, you can make your own topo wallpapers, change the icon colors, and turn off the supporter window.`,B.textContent=k?"":"Try any of it here first.",B.hidden=k;for(const x of a.querySelectorAll("[data-supporter-only]"))x.hidden=!k;k?T.replaceChildren():T.hasChildNodes()||T.append(yo({pack:n,onUnlocked:()=>v.focus()}).element),T.hidden=k,I()}const O=n.onChange(()=>{if(n.isSupporter()&&Object.keys(U).length>0){const h=U;U={},s.updateSettings(h)}C()});return P("iconColor"),P("logoColor"),v.addEventListener("click",e.openGenerator),l('[data-action="remove-supporter-key"]').addEventListener("click",()=>{ze(e.confirmHost,{message:"This turns the pack off in this browser. Your key keeps working, so you can enter it again here or somewhere else.",confirmLabel:"Remove key",onConfirm:()=>{n.lock().catch(()=>{})}})}),C(),{hydrate:C,destroy:O}}const os=1e3,ss=640,as=.9,ns=.85,Te={general:"General",backup:"Backup",desktops:"Desktops",supporter:"Supporter",feedback:"Feedback",about:"About"},is="This replaces all Settings and shortcuts and cannot be undone.",ls="This deletes this Desktop and cannot be undone. Its shortcuts go to the Recycle Bin.",rs={auto:"Auto fits the Desktop to the browser's available viewport.",fixed:"Fixed uses the width and height below; the Desktop can be moved.",scale:"Scale fits the Desktop to the window; dragging is disabled."};function tt(e){return rs[e]}const ds=[{mode:"system",label:"System",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{mode:"light",label:"Light",lucide:"sun",svg:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'},{mode:"dark",label:"Dark",lucide:"moon",svg:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'}];function cs(e){return`<div class="uiModeSwitcher" role="radiogroup" id="uiModeSwitcher" aria-labelledby="uiModeLabel" aria-describedby="uiModeHelp">${ds.map(({mode:s,label:n,lucide:l,svg:i})=>{const S=s===e;return`<button type="button" role="radio" class="uiModeOption" data-ui-mode="${s}" aria-checked="${S}" tabindex="${S?0:-1}" aria-label="${n}" data-tooltip="${n}"><svg class="lucide lucide-${l}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg></button>`}).join("")}</div>`}const ps=[{page:"general",lucide:"sliders-horizontal",svg:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>'},{page:"backup",lucide:"archive",svg:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>'},{page:"desktops",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{page:"supporter",lucide:"heart",svg:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>'}],us=[{page:"feedback",lucide:"message-square",svg:'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>'},{page:"about",lucide:"info",svg:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'}];function ht(e){return e.map(({page:a,lucide:s,svg:n})=>{const l=Te[a];return`<li><button type="button" id="settingsTab${l}" data-settings-page="${a}"${a==="general"?' data-active="true" aria-current="page"':""} aria-controls="settingsPage${l}" data-tooltip="${l}" data-side="right"><svg class="lucide lucide-${s}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg><span>${l}</span></button></li>`}).join("")}const Dt="custom",Mt="Set your own columns and rows, from 1 to 100 each.",bs=" — too small for the shortcuts on this Desktop";function hs(){return[...Ze.map(e=>`<option value="${e.id}">${e.label}</option>`),`<option value="${Dt}">Custom</option>`].join("")}function gs(e,a){var s;return((s=yt(e,a))==null?void 0:s.help)??Mt}function ms(e){return e?`
              <section class="settingsSection" aria-labelledby="opensTitle">
                <header class="settingsSectionHeader">
                  <h2 id="opensTitle">Your StartDesk</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" data-opens-stat>${ko(e)}</span>
                      <p class="fieldHelp">Counts each new tab where you saw StartDesk, in this browser only. Nobody else sees it.</p>
                    </div>
                  </div>
                </div>
              </section>`:""}function fs(e,a,s,n,l,i){const S=ps.filter(({page:v})=>v!=="supporter"||l),B=us.filter(({page:v})=>v!=="feedback"||i),T=lo().map(v=>`<option value="${v.id}"${v.id===e.activeStyleProfileId?" selected":""}>${v.displayName}</option>`).join("");return`
    <div class="settingsContainer ${ro}">
      <aside id="settingsSidebar" class="sidebar settingsSidebar" data-side="left" data-sidebar-initialized>
        <nav aria-label="Settings navigation">
          <section>
            <div role="group" aria-labelledby="settingsNavigationLabel">
              <h3 id="settingsNavigationLabel">Pages</h3>
              <ul>${ht(S)}</ul>
            </div>
            <div role="group" class="settingsSidebarFoot" aria-label="About StartDesk">
              <ul>${ht(B)}</ul>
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
                      <p id="desktopGridPresetHelp" class="fieldHelp">${gs(e.desktopColumns,e.desktopRows)}</p>
                    </div>
                    <select class="select" name="desktopGridPreset" id="desktopGridPreset" aria-describedby="desktopGridPresetHelp">
                      ${hs()}
                    </select>
                  </div>
                  <div class="settingsRow gridSizeInputsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label">Columns and rows</span>
                      <p id="desktopSizeHelp" class="fieldHelp">${St(e.desktopColumns,e.desktopRows,s)}</p>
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
                  ${No()}
                  ${jo(e)}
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
                      ${T}
                    </select>
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" id="uiModeLabel">UI mode</span>
                      <p id="uiModeHelp" class="fieldHelp">Light, dark, or follow the system, for StartDesk's menus and windows only.</p>
                    </div>
                    ${cs(e.uiMode)}
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="uiScale">UI scale</label>
                      <p id="uiScaleHelp" class="fieldHelp">Scales menus and windows only; shortcuts and Tiles keep their sizes.</p>
                    </div>
                    <input class="input" type="number" id="uiScale" value="${e.uiScale}" min="${co}" max="${po}" step="0.01" aria-describedby="uiScaleHelp">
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
                      <input class="input" type="range" id="cardDoubleClickMs" min="${uo}" max="${bo}" step="50" value="${e.cardDoubleClickMs}" aria-describedby="cardDoubleClickMsHelp">
                      <output for="cardDoubleClickMs" id="cardDoubleClickMsValue" class="settingsSliderValue"></output>
                    </div>
                  </div>
                  ${go().addToStartDeskMenu?`<div class="settingsRow" role="group">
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
                    <input class="input" type="text" id="customTabTitle" maxlength="${ho}" placeholder="StartDesk" spellcheck="false" aria-describedby="customTabTitleHelp">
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
                      <p class="fieldHelp">See every keyboard shortcut. Press ${mo("help")} on the Desktop to open it anytime.</p>
                    </div>
                    <button type="button" class="btn" data-variant="outline" data-action="show-shortcuts">Show All</button>
                  </div>
                </div>
              </section>
              ${ms(n)}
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
                <p class="desktopsNote">Each Desktop has a numbered slot. Press the number to switch to it. Check a row to make it active, drag the handle to move it, or use Copy to duplicate it into an empty slot. To move one shortcut to another Desktop, right-click the shortcut, choose Cut or Copy, and paste it there.</p>
              </header>
              <ul class="desktopManageList item-group" data-desktop-list></ul>
            </div>
        </section>
        ${i?`<section class="settingsPage" id="settingsPageFeedback" aria-labelledby="settingsPageTitle" hidden>${Jo()}</section>`:""}
        <section class="settingsPage" id="settingsPageAbout" aria-labelledby="settingsPageTitle" hidden>${Oo()}</section>
        ${l?`<section class="settingsPage" id="settingsPageSupporter" aria-labelledby="settingsPageTitle" hidden>${es()}</section>`:""}
      </main>
    </div>
  `}function He(e){vo(e.getShownSettings(),e.getResolvedAppearance())}function vs(e){var n;const a=document.getElementById(e),s=(n=a==null?void 0:a.closest(".settingsPage"))==null?void 0:n.parentElement;a&&s&&(s.scrollTop+=a.getBoundingClientRect().top-s.getBoundingClientRect().top)}function Lt(){const e=document.documentElement;return{width:e.clientWidth||window.innerWidth||0,height:e.clientHeight||window.innerHeight||0}}function gt(e){const a=Lt();return e?{width:Math.min(e.width,a.width),height:Math.min(e.height,a.height)}:{width:Math.min(Math.round(a.width*as),os),height:Math.min(Math.round(a.height*ns),ss)}}function mt(e){const a=document.querySelector(".fixedDisplayInputContainer");a&&(a.style.display=e==="fixed"?"flex":"none")}function Ye(e,a,s){const n=document.getElementById("desktopSizeHelp");n&&(n.textContent=St(e,a,s))}function ks(e){return e==="fixed"||e==="scale"||e==="auto"?e:"auto"}function Se(e,a){const s=Number(e.value);return Number.isFinite(s)?s:a}function ft(e,a){const s=e.getBoundingClientRect();return a<s.top+s.height/2}function Ce(e){for(const s of Object.keys(Te)){const n=Te[s],l=document.getElementById(`settingsTab${n}`),i=document.getElementById(`settingsPage${n}`);if(!l||!i)continue;const S=s===e;l.dataset.active=S?"true":"false",S?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current"),S&&i.hidden&&i.parentElement&&(i.parentElement.scrollTop=0),i.hidden=!S}const a=document.getElementById("settingsPageTitle");a&&(a.textContent=Te[e])}function Ee(e,a,s){e.textContent=a,e.dataset.status=s,e.dataset.variant=s==="error"?"destructive":s,e.setAttribute("aria-live",s==="error"?"assertive":"polite"),e.hidden=a===""}async function ws(e,a,s){try{await navigator.clipboard.writeText(e),Ee(s,"Copied backup.","success")}catch{a.value=e,Ee(s,"Clipboard blocked - copy the text below.","error")}}async function Ts(e,a="general",s={}){var b,m,F;const n=s.feedbackPort===void 0?Io():s.feedbackPort,l=s.pack??null,i=a==="backdrop"?"general":a,S=await e.readOpens().catch(()=>null);if(!await jt(Ae))return;let B=Ke(e.getCards().map(t=>t.position));const T=document.activeElement instanceof HTMLElement?document.activeElement:null;function v(t){t.code!=="Escape"||C.body.querySelector(".confirmOverlay")||(t.preventDefault(),io(Ae))}let U=null,_=!0;function X(){var u;const t=gt(U),c=Lt();_=!0,(u=C.resize)==null||u.call(C,t.width,t.height),_=!1;const L=Math.max(0,c.width-t.width),W=Math.max(0,c.height-t.height),E=(R,w)=>R>=0&&R<=w?R:U?Math.min(Math.max(R,0),w):Math.round(w/2);C.x=E(C.x,L),C.y=E(C.y,W),C.move()}let N;const I=gt(null),P=Kt(),C=new window.WinBox({id:`winbox-${Ae}`,title:"Settings",x:"center",y:"center",width:I.width,minwidth:P.width,height:I.height,minheight:P.height,maxwidth:Number.MAX_SAFE_INTEGER,maxheight:Number.MAX_SAFE_INTEGER,class:[Xt,"no-min","no-max","no-full"],onresize(t,c){_||(U={width:t,height:c})},onclose(){Yt(Ae),N==null||N(),ae==null||ae.destroy(),document.removeEventListener("keydown",v),window.removeEventListener("resize",X),T!=null&&T.isConnected&&T.focus()}});_=!1;const O=C.body.parentElement;O==null||O.setAttribute("role","dialog"),O==null||O.setAttribute("aria-modal","true"),O==null||O.setAttribute("aria-label","Settings"),document.addEventListener("keydown",v),Jt(Ae,C),Zt(C),C.body.insertAdjacentHTML("beforeend",fs(e.getSettings(),e.getResolvedAppearance().tokens.cardLabelScale,B,S,l!==null,n!==null));const h=C.body.querySelector(".settingsContainer")??C.body;So(h),C.body.onmousedown=t=>{t.stopPropagation()},Qt(C),window.addEventListener("resize",X);const k=document.getElementById("displayMode"),x=document.getElementById("fixedWidthInput"),y=document.getElementById("fixedHeightInput"),p=document.getElementById("desktopColumns"),f=document.getElementById("desktopRows"),D=document.getElementById("desktopGridPreset"),A=document.getElementById("desktopGridPresetHelp"),M=document.getElementById("styleProfile"),G=document.getElementById("uiModeSwitcher"),j=Array.from(G.querySelectorAll("[data-ui-mode]")),H=document.getElementById("uiScale"),Y=document.getElementById("fontScale"),J=document.getElementById("cardOpenMode"),Z=document.getElementById("cardDoubleClickMs"),re=document.getElementById("cardDoubleClickMsValue"),Pe=C.body.querySelector(".cardDoubleClickRow"),pe=document.getElementById("addToStartDeskMenu"),K=document.getElementById("tabTitleMode"),ne=document.getElementById("customTabTitle"),ie=C.body.querySelector(".customTabTitleRow"),z=C.body.querySelector('[data-action="show-shortcuts"]'),ke=document.getElementById("displayModeHelp");function De(){re.textContent=`${e.getSettings().cardDoubleClickMs}ms`,et(Z)}function q(t){e.updateSettings(t),He(e)}function Me(t){e.updateStyleOverlay(t),He(e)}function Le(){const t=e.getSettings().uiMode;for(const c of j){const L=c.dataset.uiMode===t;c.setAttribute("aria-checked",String(L)),c.tabIndex=L?0:-1}}function we(t){const c=t.dataset.uiMode;c!==e.getSettings().uiMode&&q({uiMode:c}),Le()}function ue(t){B=Ke(e.getCards().map(E=>E.position));const{desktopColumns:c,desktopRows:L}=e.getSettings(),W=t==="custom"?null:yt(c,L);for(const E of D.options){const u=Ze.find(w=>w.id===E.value);if(!u)continue;const R=fo(u.columns,u.rows,B);E.disabled=!R,E.textContent=R?u.label:`${u.label}${bs}`}D.value=(W==null?void 0:W.id)??Dt,A.textContent=(W==null?void 0:W.help)??Mt,p.disabled=W!==null,f.disabled=W!==null,p.value=String(c),f.value=String(L),Ye(c,L,B)}function Ie(){const t=e.getSettings();k.value=t.displayMode,x.value=String(t.fixedWidth),y.value=String(t.fixedHeight),ue("match"),M.value=e.getResolvedAppearance().profileId,H.value=String(t.uiScale),Y.value=String(e.getResolvedAppearance().tokens.cardLabelScale),J.value=t.cardOpenMode,Pe.hidden=t.cardOpenMode!=="doubleClick",Z.value=String(t.cardDoubleClickMs),De(),pe&&(pe.checked=t.addToStartDeskMenu),K.value=t.tabTitleMode,ne.value=t.customTabTitle,ie.hidden=t.tabTitleMode!=="custom",Le(),ke&&(ke.textContent=tt(t.displayMode)),mt(t.displayMode)}Ie(),D.addEventListener("change",()=>{const t=Ze.find(c=>c.id===D.value);if(!t){ue("custom");return}q({desktopColumns:t.columns,desktopRows:t.rows}),ue("match")}),k.addEventListener("change",()=>{const t=ks(k.value);q({displayMode:t}),ke&&(ke.textContent=tt(t)),mt(t)}),x.addEventListener("input",()=>{q({fixedWidth:Se(x,e.getSettings().fixedWidth)})}),y.addEventListener("input",()=>{q({fixedHeight:Se(y,e.getSettings().fixedHeight)})}),p.addEventListener("input",()=>{const t=e.getSettings(),c=eo(Se(p,t.desktopColumns),t.desktopRows,B);p.value=String(c),q({desktopColumns:c});const L=e.getSettings();Ye(L.desktopColumns,L.desktopRows,B)}),f.addEventListener("input",()=>{const t=e.getSettings(),c=to(Se(f,t.desktopRows),t.desktopColumns,B);f.value=String(c),q({desktopRows:c});const L=e.getSettings();Ye(L.desktopColumns,L.desktopRows,B)});const se=Go({root:h,state:e,siteFaviconStore:s.siteFaviconStore,onView:()=>{me.hydrate(),ue("match")}});N=()=>se.destroy();function xe(t){Je(async()=>{const{openTopoGenerator:c}=await import("./topoGenerator-BXHBjKOY.js");return{openTopoGenerator:c}},__vite__mapDeps([4,2,3,1,0,5]),import.meta.url).then(({openTopoGenerator:c})=>c({state:e,pack:t,desktops:()=>h.isConnected?se.selected():[e.getCurrentDesktopId()],onChange:()=>{He(e),h.isConnected&&(se.refresh(),me.hydrate(),ae==null||ae.hydrate())}}))}const ae=l?ts({root:document.getElementById("settingsPageSupporter"),confirmHost:h,state:e,pack:l,openGenerator:()=>xe(l)}):null,me=Ko({root:h,getBackdrop:()=>vt(e.getShownSettings()),commit:t=>{e.updateDesktopBackdrops(se.selected(),t),He(e),se.refresh()},forgetWallpaper:t=>e.forgetWallpaper(t),...l?{makeTopo:()=>xe(l)}:{},confirmRemove:t=>ze(h,{message:qo,confirmLabel:"Remove",onConfirm:t})});M.addEventListener("change",()=>{q({activeStyleProfileId:M.value}),Y.value=String(e.getResolvedAppearance().tokens.cardLabelScale)}),G.addEventListener("click",t=>{const c=t.target.closest("[data-ui-mode]");c&&we(c)}),G.addEventListener("keydown",t=>{const c=t.key==="ArrowRight"||t.key==="ArrowDown"?1:t.key==="ArrowLeft"||t.key==="ArrowUp"?-1:0,L=j.indexOf(t.target);if(c===0||L===-1)return;t.preventDefault();const W=j.length,E=j[(L+c+W)%W];we(E),E.focus()}),H.addEventListener("input",()=>{const t=oo(Se(H,e.getSettings().uiScale));H.value=String(t),q({uiScale:t})}),Y.addEventListener("input",()=>{let t=Se(Y,e.getResolvedAppearance().tokens.cardLabelScale);t<.5&&(t=.5),t>3&&(t=3),Y.value=String(t),Me({cardLabelScale:t})}),J.addEventListener("change",()=>{so(J.value)&&(q({cardOpenMode:J.value}),Pe.hidden=J.value!=="doubleClick")}),Z.addEventListener("input",()=>{q({cardDoubleClickMs:ao(Number(Z.value))}),De()}),pe==null||pe.addEventListener("change",()=>{q({addToStartDeskMenu:pe.checked})}),K.addEventListener("change",()=>{const t=no(K.value)?K.value:"startdesk";q({tabTitleMode:t}),ie.hidden=t!=="custom",t==="custom"&&ne.focus()}),ne.addEventListener("input",()=>{q({customTabTitle:ne.value})}),z.addEventListener("click",t=>{t.preventDefault(),Je(async()=>{const{openShortcuts:c}=await import("./shortcuts-CK5xUHd0.js");return{openShortcuts:c}},__vite__mapDeps([6,2,3]),import.meta.url).then(({openShortcuts:c})=>c())});const Oe=document.getElementById("settingsTabGeneral"),_e=document.getElementById("settingsTabBackup"),fe=document.getElementById("settingsTabDesktops"),Ne=document.getElementById("copyBackupButton"),Re=document.getElementById("backupPasteField"),be=document.getElementById("backupStatus"),he=document.getElementById("restoreBackupButton"),Be=document.querySelector("#settingsPageDesktops [data-desktop-list]");let ye=null,de=null;function o(){ye=null;for(const t of Be.children)t.classList.remove("desktopDragSource","desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position"),t.removeAttribute("aria-grabbed"),t instanceof HTMLElement&&(t.draggable=!1)}function d(t,c,L,W){t.addEventListener("dragenter",E=>{E.preventDefault()}),t.addEventListener("dragover",E=>{if(ye===null)return;E.preventDefault();const u=L!==null&&ft(t,E.clientY);t.classList.toggle("desktopDropAbove",u),t.classList.toggle("desktopDropBelow",!u),t.dataset.dropPosition=u?"above":"below"}),t.addEventListener("dragleave",()=>{t.classList.remove("desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position")}),t.addEventListener("drop",E=>{E.preventDefault();const u=ye;if(o(),u===null)return;const R=W.findIndex(ee=>(ee==null?void 0:ee.id)===u);if(R===-1||R===c)return;let w=c;L!==null&&(w=ft(t,E.clientY)?R<c?c-1:c:R<c?c:c+1,w=Math.max(0,Math.min(w,lt-1))),e.moveDesktopToSlot(u,w),g()})}function g(){const t=e.listDesktopSlots(),c=e.getCurrentDesktopId();de!==null&&!t.some(u=>(u==null?void 0:u.id)===de)&&(de=null);const L=t.filter(u=>u!==null).length<=1,W=t.some(u=>u===null),E=t.find(u=>(u==null?void 0:u.id)===de)??null;Be.classList.toggle("desktopCopyPending",E!==null),Be.replaceChildren(...t.map((u,R)=>{const w=document.createElement("li");w.classList.add("desktopManageRow","item"),w.dataset.variant="outline",w.dataset.size="sm",w.dataset.desktopSlot=String(R);const ee=document.createElement("span");if(ee.className="desktopNumberBadge",ee.textContent=String(R+1),u!==null&&(ee.title=`Press ${R+1} to switch to this Desktop`),u===null){w.classList.add("emptyDesktopSlot"),w.dataset.active="false",ee.setAttribute("aria-label",`Desktop slot ${R+1} is empty`),ee.title=`Desktop slot ${R+1} is empty`;const $=document.createElement("span");if($.className="emptyDesktopLabel",$.textContent="Empty",d(w,R,null,t),w.append(ee,$),E!==null){const V=document.createElement("button");V.type="button",V.classList.add("btn","menuButton","copyDesktopAtButton"),V.dataset.variant="outline",V.textContent="Copy here",V.title=`Copy ${E.name} to slot ${R+1}`,V.addEventListener("click",()=>{e.copyDesktopToSlot(E.id,R)!==null&&(de=null),g()}),w.append(V)}else{const V=document.createElement("button");V.type="button",V.classList.add("btn","menuButton","createDesktopAtButton"),V.dataset.variant="outline",V.textContent="Create Desktop",V.title=`Create a Desktop in slot ${R+1}`,V.addEventListener("click",()=>{e.createDesktopAt(R),g()}),w.append(V)}return w}w.dataset.desktopId=u.id;const Fe=(E==null?void 0:E.id)===u.id,ot=E!==null;w.classList.toggle("desktopCopySource",Fe),u.id===c?(w.classList.add("activeDesktopRow"),w.dataset.active="true"):w.dataset.active="false";const ve=document.createElement("input");ve.type="checkbox",ve.className="input activeDesktopCheckbox",ve.checked=u.id===c,ve.setAttribute("aria-label",`Make ${u.name} the active Desktop`),ve.addEventListener("change",()=>{var $;if(!ve.checked){g();return}e.switchToDesktopAt(R),g(),($=document.querySelector(`#settingsPageDesktops [data-desktop-id="${u.id}"] .activeDesktopCheckbox`))==null||$.focus()});const ce=document.createElement("span");ce.className="dragHandle",ce.setAttribute("role","button"),ce.tabIndex=0,ce.setAttribute("aria-label",`Drag ${u.name} to reorder Desktops`),ce.title="Drag to reorder",ce.addEventListener("mousedown",()=>{w.draggable=!0}),ce.addEventListener("mouseup",()=>{w.draggable=!1}),ce.addEventListener("keydown",$=>{if($.code!=="ArrowUp"&&$.code!=="ArrowDown")return;$.preventDefault();const V=$.code==="ArrowUp"?-1:1,We=R+V;if(We<0||We>=lt)return;e.moveDesktopToSlot(u.id,We),g();const Ve=document.querySelector(`[data-desktop-id="${u.id}"] .dragHandle`);Ve==null||Ve.focus()});let Ge=u.name;const st=()=>{if(Q.value.trim()===""){Q.value=Ge;return}e.renameDesktop(u.id,Q.value),Ge=Q.value},Q=document.createElement("input");Q.type="text",Q.classList.add("input","desktopRenameInput"),Q.setAttribute("aria-label",`${u.name} Desktop name`),Q.spellcheck=!1,Q.value=Ge,Q.addEventListener("blur",st),Q.addEventListener("keydown",$=>{$.code==="Enter"?($.preventDefault(),st()):$.code==="Escape"&&($.preventDefault(),$.stopPropagation(),Q.value=Ge)});const le=document.createElement("button");le.type="button",le.classList.add("btn","menuButton","desktopDeleteButton"),le.dataset.variant="destructive",le.textContent="Delete",L?(le.disabled=!0,le.title="At least one Desktop must remain."):ot&&(le.disabled=!0,le.title="Finish or cancel the copy first."),le.addEventListener("click",()=>{ze(h,{message:ls,confirmLabel:"Delete Desktop",onConfirm:()=>{e.deleteDesktop(u.id),g()}})});const te=document.createElement("button");return te.type="button",te.classList.add("btn","menuButton","desktopCopyButton"),te.dataset.variant="outline",te.textContent=Fe?"Cancel":"Copy",Fe?te.title="Cancel copying this Desktop":ot?(te.disabled=!0,te.title="Finish or cancel the copy first."):W?te.title="Choose an empty slot for a copy of this Desktop":(te.disabled=!0,te.title="No empty Desktop slots available"),te.addEventListener("click",()=>{var $;de=Fe?null:u.id,g(),($=document.querySelector(`#settingsPageDesktops [data-desktop-id="${u.id}"] .desktopCopyButton`))==null||$.focus()}),w.addEventListener("dragstart",$=>{ye=u.id,w.classList.add("desktopDragSource"),w.setAttribute("aria-grabbed","true"),$.dataTransfer&&($.dataTransfer.setData("text/plain",u.id),$.dataTransfer.effectAllowed="move")}),w.addEventListener("dragend",o),d(w,R,u.id,t),w.append(ve,ce,ee,Q,le,te),w}))}function r(){g(),Ce("desktops")}Oe.addEventListener("click",()=>{se.hydrate(),me.hydrate(),Ce("general")}),_e.addEventListener("click",()=>{Ce("backup")}),fe.addEventListener("click",r),n&&Zo(document.getElementById("settingsPageFeedback"),n);for(const t of["feedback","about"])(b=document.getElementById(`settingsTab${Te[t]}`))==null||b.addEventListener("click",()=>Ce(t));(m=document.getElementById("settingsTabSupporter"))==null||m.addEventListener("click",()=>{ae==null||ae.hydrate(),Ce("supporter")}),i==="desktops"?r():i!=="general"&&Ce(i),(F=document.getElementById(`settingsTab${Te[i]}`))==null||F.focus(),a==="backdrop"&&(vs("backdropTitle"),se.focus()),Ne.addEventListener("click",()=>{ws(e.exportBackup(),Re,be)}),he.addEventListener("click",()=>{const t=Re.value;if(t.trim()===""){Ee(be,"Paste a backup first.","error");return}ze(h,{message:is,confirmLabel:"Restore",onCancel:()=>{Ee(be,"Restore cancelled.","info")},onConfirm:()=>{const c=e.restoreBackup(t);if(!c.ok){Ee(be,c.reason,"error");return}Re.value="",Ee(be,"Restored. Settings and shortcuts replaced.","success"),B=Ke(e.getCards().map(L=>L.position)),Ie(),se.hydrate(),me.hydrate(),g(),He(e)}})})}export{Ts as openSettings};
