const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./index-DcUoCoQB.js","./picture-_6PF5uHK.js","./index-BNF5rn2n.js","./index-BXjct44v.css","./topoGenerator-CTP5B1sp.js","./supporterOffer-Cn-7-0zQ.js","./shortcuts-GxFzXjY-.js"])))=>i.map(i=>d[i]);
import{bh as xt,bi as It,bj as Rt,bk as Bt,bl as vt,bm as At,x as $t,bn as Ht,bo as kt,bp as Pt,bq as Ot,br as _t,bs as Nt,bt as Ft,bu as Gt,bv as Wt,bw as je,_ as Je,bx as Ut,by as zt,bz as ot,bA as wt,bB as Vt,bC as qt,bD as ze,bE as Ue,bF as nt,t as it,bG as jt,r as Kt,S as Be,bH as Ke,y as Xt,n as Yt,W as Jt,u as Zt,a as Qt,m as es,p as ts,bI as Ze,bJ as ss,bK as as,bL as os,bM as ns,bN as is,bO as ls,c as rs,bP as ds,C as cs,bQ as ps,bR as us,bS as bs,bT as hs,bU as gs,bV as ms,ac as fs,bW as yt,bX as vs,bY as ks,bZ as lt}from"./index-BNF5rn2n.js";import{o as ws}from"./opens-DmhkYmkz.js";import{S as ys,c as Ss}from"./supporterOffer-Cn-7-0zQ.js";import{e as Cs}from"./styledSelect-B0dU4NQw.js";function St(e,o,a){const i=(a<0?0:a)+1;return`Shortcuts can occupy up to ${e*o} Tiles. The grid cannot shrink below the last shortcut on this Desktop (Tile ${i}).`}function Es({email:e,about:o}){return["personalCommunications",...e?["personallyIdentifyingInfo"]:[],...o?["technicalAndInteraction"]:[]]}function Ts(e,o){return o?{async send(a){return await o(Es(a)).catch(()=>!1)?e.send(a):"declined"}}:e}const Ds=2e4;function Ms(e,o=(...a)=>fetch(...a)){return{async send(a){try{const i=await o(e,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a),credentials:"omit",signal:AbortSignal.timeout(Ds)});if(i.status===429)return"busy";const d=await i.json();return i.ok&&(d==null?void 0:d.sent)===!0?"sent":"failed"}catch{return"failed"}}}}const Ls="https://janton.dev/api/feedback";function xs(){return Ts(Ms(Ls),xt())}const Is=[["Edge",/Edg\/(\d+)/],["Opera",/OPR\/(\d+)/],["Firefox",/Firefox\/(\d+)/],["Chrome",/Chrome\/(\d+)/],["Safari",/Version\/(\d+).*Safari\//]],Rs=[["Windows",/Windows/],["ChromeOS",/CrOS/],["Android",/Android/],["iOS",/iPhone|iPad/],["macOS",/Mac OS X/],["Linux",/Linux/]];function Bs(e){var i;let o="Unknown browser";for(const[d,l]of Is){const y=l.exec(e);if(y){o=`${d} ${y[1]}`;break}}const a=(i=Rs.find(([,d])=>d.test(e)))==null?void 0:i[0];return a?`${o} on ${a}`:o}const As="0.1.0",Ct=As,$s=[{label:"Website",help:"What StartDesk can do, with a demo to try.",url:"https://janton.dev/startdesk"},{label:"Privacy policy",help:"What stays in your browser, and the little that leaves it.",url:"https://janton.dev/startdesk/privacy"},{label:"Terms of Service",help:"The terms for StartDesk and the Supporter Pack, refunds included.",url:"https://janton.dev/startdesk/terms"},{label:"Made by Joe Antongiovanni",help:"More of my projects and work.",url:"https://janton.dev"}],Hs='<svg class="lucide lucide-external-link" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>';function Ps({label:e,help:o,url:a}){return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <span class="label">${e}</span>
        <p class="fieldHelp">${o}</p>
      </div>
      <a class="btn" data-variant="outline" href="${a}" target="_blank" rel="noopener">${a.replace("https://","")}${Hs}</a>
    </div>`}function Os(){return`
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
        <div class="settingsGroup">${$s.map(Ps).join("")}</div>
      </section>
    </div>`}const rt=4,_s='<svg class="lucide lucide-eye" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';function Ns(){return`
    <div class="backdropDesktops" data-backdrop-desktops>
      <div class="backdropDesktopsHeader">
        <p class="fieldHelp" id="backdropDesktopsStatus" role="status"></p>
        <button type="button" class="btn" data-variant="outline" data-size="sm" id="backdropDesktopsAll"></button>
      </div>
      <ul class="backdropDesktopsList" aria-label="Desktops to change"></ul>
    </div>`}function Fs(e){return e.length<=2?e.join(" and "):`${e.slice(0,-1).join(", ")}, and ${e.at(-1)}`}function Gs(e){const{root:o,state:a}=e,i=o.querySelector("[data-backdrop-desktops]"),d=i.querySelector(".backdropDesktopsList"),l=i.querySelector("#backdropDesktopsStatus"),y=i.querySelector("#backdropDesktopsAll"),B=o.querySelector("#backdropDesktopsHint"),D=e.previews??Rt(a,{siteFaviconStore:e.siteFaviconStore});let f=new Set([a.getCurrentDesktopId()]);function U(){return a.listDesktops().map(p=>p.id).filter(p=>f.has(p))}function _(p){return vt(At(a.getSettings(),a.getDesktopBackdrop(p)))}function K(){var q;const p=a.listDesktops();if(p.length===1)return"";const m=a.getCurrentDesktopId(),M=p.filter(({id:H})=>f.has(H)),L=[p.filter(({id:H})=>!f.has(H)).length===0?"Changing every Desktop.":`Changing ${M.length<=3?Fs(M.map(({name:H})=>H)):`${M.length} Desktops`}${M.length===1?" only":""}.`],G=_(m);if(M.some(({id:H})=>!Bt(_(H),G))){const H=((q=p.find(({id:X})=>X===m))==null?void 0:q.name)??"";L.push(`The controls show ${H}'s background.`)}return L.join(" ")}function N(){const p=a.getCurrentDesktopId(),m=a.listDesktops().length;for(const A of d.querySelectorAll("[data-desktop-id]")){const L=A.dataset.desktopId,G=L===p;A.dataset.selected=String(f.has(L)),A.dataset.viewed=String(G),A.querySelector("input").checked=f.has(L);const q=A.querySelector(".backdropDesktopView");G?q.setAttribute("aria-current","true"):q.removeAttribute("aria-current")}i.dataset.single=String(m===1),y.hidden=m===1,B&&(B.hidden=m===1),y.textContent=f.size===m?"Select only this one":"Select all";const M=K();l.textContent!==M&&(l.textContent=M)}function x(p){p!==a.getCurrentDesktopId()&&(a.setCurrentDesktopId(p),D.refreshBackdrops(),e.onView())}function P(p){const m=new Set(f);m.delete(p)||m.add(p),m.size>0&&(f=m,m.has(a.getCurrentDesktopId())||x(U()[0])),N()}function C(p,m){const M=p.name||"Untitled",A=document.createElement("li");A.className="backdropDesktop",A.dataset.desktopId=p.id;const L=document.createElement("button");L.type="button",L.className="backdropDesktopView",L.setAttribute("aria-label",`Go to ${M}`);const G=document.createElement("span");G.className="backdropDesktopPreview",G.setAttribute("aria-hidden","true");const q=document.createElement("span");q.className="backdropDesktopCaption";const H=document.createElement("kbd");H.className="kbd",H.textContent=String(m+1);const X=document.createElement("span");X.className="backdropDesktopName",X.textContent=M,q.append(H,X);const Y=document.createElement("span");Y.className="backdropDesktopViewing",Y.innerHTML=`${_s}Viewing`,L.append(G,Y,q),L.addEventListener("click",()=>{f.has(p.id)||(f=new Set([p.id])),x(p.id),N()});const J=document.createElement("label");J.className="backdropDesktopCheck",J.title=`Change ${M} too`;const ie=document.createElement("input");return ie.type="checkbox",ie.className="input",ie.setAttribute("aria-label",`Change ${M}`),ie.addEventListener("change",()=>P(p.id)),J.append(ie),A.append(L,J),D.show(p.id,G),A}function O(){var L;const p=a.getLayout(),m=p.desktopWidth||window.innerWidth||16,M=p.desktopHeight||window.innerHeight||9;d.style.setProperty("--desktop-preview-width",`${m}px`),d.style.setProperty("--desktop-preview-height",`${M}px`),d.style.setProperty("--backdrop-desktop-aspect",String(m/M));const A=((L=d.querySelector(".backdropDesktopPreview"))==null?void 0:L.clientWidth)??0;A>0&&d.style.setProperty("--desktop-preview-scale",String(A/m))}function h(){const p=a.listDesktopSlots(),m=a.getCurrentDesktopId(),M=U();f=new Set(M.includes(m)?M:[m]);const A=p.flatMap((L,G)=>L?[C(L,G)]:[]);d.replaceChildren(...A),d.style.setProperty("--backdrop-desktop-columns",String(A.length>rt?Math.ceil(A.length/2):rt)),O(),N()}y.addEventListener("click",()=>{const p=a.listDesktops().map(({id:m})=>m);f=new Set(f.size===p.length?[a.getCurrentDesktopId()]:p),N()}),h();const v=typeof ResizeObserver>"u"?null:new ResizeObserver(O);v==null||v.observe(d);const I=document.getElementById("desktop");I&&(v==null||v.observe(I));const w=typeof IntersectionObserver>"u"?null:new IntersectionObserver(p=>{i.dataset.inView=String(p.at(-1).isIntersecting)});return w==null||w.observe(i),{selected:U,refresh(){D.refreshBackdrops(),N()},hydrate:h,focus(){var p;(p=d.querySelector('[aria-current="true"]'))==null||p.focus()},destroy(){v==null||v.disconnect(),w==null||w.disconnect(),D.release()}}}const Ws={color:"Solid color",picture:"Picture",slideshow:"Slideshow"},Et={color:"A single color fills the Desktop.",picture:"One Wallpaper fills the Desktop. Images stay in this browser only; they do not sync and are not part of a Backup.",slideshow:"Every selected Wallpaper takes a turn; click one to leave it out. Images stay in this browser only; they do not sync and are not part of a Backup."},Ve="Or drop image files here.",dt={width:320,height:200},Us='<svg class="lucide lucide-save" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h7"/></svg>',ct={fill:"Fill",fit:"Fit",stretch:"Stretch",tile:"Tile",center:"Center"},zs=[{label:"Common",modes:[["normal","Normal (none)"],["multiply","Multiply"],["screen","Screen"],["overlay","Overlay"]]},{label:"More effects",modes:[["darken","Darken"],["lighten","Lighten"],["color-dodge","Color dodge"],["color-burn","Color burn"],["hard-light","Hard light"],["soft-light","Soft light"],["difference","Difference"],["exclusion","Exclusion"],["hue","Hue"],["saturation","Saturation"],["color","Color"],["luminosity","Luminosity"]]}],Vs="This removes the image from this browser and cannot be undone.";function qs(e){if(e===wt)return"New tab";if(e<60)return`${e} minute${e===1?"":"s"}`;if(e<1440){const o=e/60;return`${o} hour${o===1?"":"s"}`}return"1 day"}function Qe(e){return e===wt?"Each new tab shows the next picture.":"Open tabs switch on schedule; a new tab shows the current picture."}function Xe(e,o,a){return e.map(i=>`<option value="${i}"${i===a?" selected":""}>${o(i)}</option>`).join("")}function he(...e){return`data-backdrop-modes="${e.join(" ")}"`}function js(e){const o=Xe(["color","picture","slideshow"],l=>Ws[l],e.backdropMode),a=Xe(Object.keys(ct),l=>ct[l],e.wallpaperFit),i=Xe(kt,qs,e.slideshowMinutes),d=zs.map(l=>`<optgroup label="${l.label}">${l.modes.map(([y,B])=>`<option value="${y}"${y===e.backgroundBlendMode?" selected":""}>${B}</option>`).join("")}</optgroup>`).join("");return`
    <div class="settingsRow" role="group">
      <div class="settingsRowText">
        <label class="label" for="backdropMode">Background type</label>
        <p id="backdropModeHelp" class="fieldHelp">${Et[e.backdropMode]}</p>
      </div>
      <select class="select" id="backdropMode" aria-describedby="backdropModeHelp">${o}</select>
    </div>
    <div class="backdropPickerRow">
      <div class="backdropPicker" data-wallpaper-dropzone>
        <div class="backdropPanel" ${he("color")}>
          <span class="label" id="solidColorLabel">Choose a color</span>
          <div class="solidColorSwatches" role="radiogroup" aria-labelledby="solidColorLabel" data-solid-swatches></div>
          <div class="backdropPanelActions">
            <button type="button" class="btn" data-variant="outline" data-size="sm" id="customColorButton">Custom color</button>
            <input type="color" id="customColorInput" class="visuallyHiddenColor" tabindex="-1" aria-hidden="true" value="${e.solidColor}">
          </div>
        </div>
        <div class="backdropPanel" ${he("picture","slideshow")}>
          <span class="label" id="wallpaperGalleryLabel" data-wallpaper-gallery-label>Wallpapers</span>
          <ul class="wallpaperGallery" data-wallpaper-gallery aria-labelledby="wallpaperGalleryLabel"></ul>
          <div class="backdropPanelActions">
            <button type="button" class="btn" data-variant="outline" data-size="sm" id="addWallpaperButton">Add images</button>
            <input type="file" id="wallpaperFileInput" accept="image/*" multiple hidden>
            <p class="fieldHelp wallpaperStatus" id="wallpaperStatus" role="status" aria-live="polite">${Ve}</p>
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
            <button type="submit" class="btn" data-variant="outline" data-size="icon" id="saveWallpaperUrlButton" aria-label="Save image URL" title="Save image URL">${Us}</button>
          </form>
        </div>
      </div>
    </div>
    <div class="settingsRow" role="group" ${he("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowInterval">Change picture every</label>
        <p class="fieldHelp" id="slideshowIntervalHelp">${Qe(e.slideshowMinutes)}</p>
      </div>
      <select class="select" id="slideshowInterval">${i}</select>
    </div>
    <div class="settingsRow" role="group" ${he("slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="slideshowShuffle">Shuffle the picture order</label>
      </div>
      <input type="checkbox" class="input" id="slideshowShuffle"${e.slideshowShuffle?" checked":""}>
    </div>
    <div class="settingsRow" role="group" ${he("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperFit">Wallpaper fit</label>
        <p class="fieldHelp">How the image fills the Desktop.</p>
      </div>
      <select class="select" id="wallpaperFit">${a}</select>
    </div>
    <div class="settingsRow" role="group" ${he("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBlur">Blur</label>
        <p class="fieldHelp">Softens the image behind your shortcuts.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBlur" min="0" max="${Nt}" step="1" value="${e.wallpaperBlur}">
        <output for="wallpaperBlur" id="wallpaperBlurValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${he("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="wallpaperBrightness">Brightness</label>
        <p class="fieldHelp">Darken a busy image so shortcut labels stay readable.</p>
      </div>
      <div class="settingsSlider">
        <input class="input" type="range" id="wallpaperBrightness" min="${Ft}" max="${Gt}" step="1" value="${e.wallpaperBrightness}">
        <output for="wallpaperBrightness" id="wallpaperBrightnessValue" class="settingsSliderValue"></output>
      </div>
    </div>
    <div class="settingsRow" role="group" ${he("picture","slideshow")}>
      <div class="settingsRowText">
        <label class="label" for="blendMode">Blend mode</label>
        <p class="fieldHelp">Mixes a color into the image.</p>
      </div>
      <select class="select" name="blendMode" id="blendMode">${d}</select>
    </div>
    <div class="settingsRow" role="group" data-blend-color-row>
      <div class="settingsRowText">
        <span class="label" id="blendColorLabel"></span>
        <p class="fieldHelp" id="blendColorHelp"></p>
      </div>
      <input type="color" id="blendColor" value="${e.background}" aria-labelledby="blendColorLabel" aria-describedby="blendColorHelp">
    </div>
  `}function et(e){const o=Number(e.min),a=Number(e.max),i=(Number(e.value)-o)/(a-o)*100;e.style.setProperty("--slider-value",`${i}%`)}function Ae(e,o){return`${e} ${o}${e===1?"":"s"}`}function Ks(e){const{root:o,getBackdrop:a,commit:i}=e,d=$t(),l=s=>o.querySelector(s),y=l("#backdropMode"),B=l("#backdropModeHelp"),D=l("[data-wallpaper-dropzone]"),f=l("[data-solid-swatches]"),U=l("#customColorButton"),_=l("#customColorInput"),K=l("[data-wallpaper-gallery-label]"),N=l("[data-wallpaper-gallery]"),x=l("#addWallpaperButton"),P=l("#wallpaperFileInput"),C=l("#wallpaperStatus"),O=l("[data-topo-maps]"),h=l("[data-topo-gallery]"),v=l("#makeTopoButton"),I=l("#wallpaperUrlForm"),w=l("#wallpaperUrlInput"),p=l("#saveWallpaperUrlButton"),m=l("#slideshowInterval"),M=l("#slideshowIntervalHelp"),A=l("#slideshowShuffle"),L=l("#wallpaperFit"),G=l("#wallpaperBlur"),q=l("#wallpaperBlurValue"),H=l("#wallpaperBrightness"),X=l("#wallpaperBrightnessValue"),Y=l("#blendMode"),J=l("#blendColor"),ie=l("[data-blend-color-row]"),He=l("#blendColorLabel"),de=l("#blendColorHelp");let j=[],ce=null,pe=!1,le=0;function F(s){C.textContent=s}function Pe(s){var g;const{solidColor:n,slideshowExcludedIds:S,wallpaperImageId:r}=a();if(s==="color")return{backdropMode:s,solidColor:n};if(s==="slideshow")return{backdropMode:s,slideshowExcludedIds:S};const b=j.some(t=>t.id===r);return{backdropMode:s,wallpaperImageId:b?r:((g=j[0])==null?void 0:g.id)??r}}function z(){const s=a().backdropMode;y.value=s,B.textContent=Et[s];for(const n of o.querySelectorAll("[data-backdrop-modes]"))n.hidden=!n.dataset.backdropModes.split(" ").includes(s);K.textContent=s==="slideshow"?"Slideshow pictures":"Wallpapers",N.dataset.mode=s,Me()}function Me(){const s=a(),n=s.backgroundBlendMode!=="normal";ie.hidden=!Vt(s),He.textContent=n?"Blend color":"Color around the image",de.textContent=n?"Mixed into the image using the blend mode above.":"Fills any space the image leaves empty."}function ke(){const s=a();G.value=String(s.wallpaperBlur),H.value=String(s.wallpaperBrightness),q.textContent=`${s.wallpaperBlur}px`,X.textContent=`${s.wallpaperBrightness}%`,et(G),et(H)}function Le(){const s=a(),n=s.solidColor.toLowerCase(),S=[...qt],r=s.customSolidColor||(je(n)?"":n);r&&!je(r)&&S.push({color:r,name:"Custom color"}),f.replaceChildren(...S.map(b=>{const g=document.createElement("button");return g.type="button",g.className="solidColorSwatch",g.setAttribute("role","radio"),g.setAttribute("aria-checked",String(b.color===n)),g.setAttribute("aria-label",`${b.name} ${b.color}`),g.title=b.name,g.tabIndex=b.color===n?0:-1,g.style.setProperty("--swatch-color",b.color),g.dataset.color=b.color,g.addEventListener("click",()=>ue(b.color)),g}))}function ue(s,n=!1,S=!1){var b;if(!Wt(s))return;const r=s.toLowerCase();i({backdropMode:"color",solidColor:r,...S&&!je(r)?{customSolidColor:r}:{}}),_.value=r,Le(),n&&((b=f.querySelector('[aria-checked="true"]'))==null||b.focus())}f.addEventListener("keydown",s=>{const S={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[s.key];if(S===void 0)return;s.preventDefault();const r=[...f.querySelectorAll("[data-color]")],b=r.findIndex(t=>t.getAttribute("aria-checked")==="true"),g=r[(b+S+r.length)%r.length];g!=null&&g.dataset.color&&ue(g.dataset.color,!0)}),U.addEventListener("click",()=>{const s=a();_.value=s.customSolidColor||s.solidColor,_.click()}),_.addEventListener("input",()=>{ue(_.value,!1,!0)});function we(s){const n=a();return n.backdropMode==="slideshow"?!n.slideshowExcludedIds.includes(s):n.wallpaperImageId===s}function ae(){return a().backdropMode==="slideshow"?"aria-checked":"aria-pressed"}function xe(){const s=ae();for(const n of N.querySelectorAll("button[data-wallpaper-id]"))n.setAttribute(s,String(we(n.dataset.wallpaperId)))}function Q(s){i({backdropMode:"picture",wallpaperImageId:s}),xe()}function ye(s){const n=a().slideshowExcludedIds,S=!n.includes(s);i({backdropMode:"slideshow",slideshowExcludedIds:S?[...n,s]:n.filter(b=>b!==s)}),xe();const r=j.filter(b=>we(b.id)).length;F(r===0?"No pictures are selected, so the Desktop is a plain color.":`${Ae(r,"picture")} in the Slideshow.`)}function Oe(s){const n=s.name||"Wallpaper",S=a().backdropMode==="slideshow",r=document.createElement("button");r.type="button",r.className="wallpaperThumb",r.dataset.wallpaperId=s.id,r.title=s.sourceUrl?`${n}
${s.sourceUrl}${ot(s)?`
Loads from the web each time`:""}`:n,r.setAttribute("aria-label",n),S&&r.setAttribute("role","checkbox"),r.setAttribute(ae(),String(we(s.id))),r.addEventListener("click",()=>S?ye(s.id):Q(s.id));const b=document.createElement("img");b.alt="",b.decoding="async";const g=d.peekUrl(s.id,"thumbnail");return g?b.src=g:d.urlFor(s.id,"thumbnail").then(t=>{t&&(b.src=t)}),r.append(b),r}function Ie(){const s=a().backdropMode==="slideshow";N.replaceChildren(...j.map(n=>{const S=document.createElement("li");if(S.className="wallpaperGalleryItem",s){const b=document.createElement("span");return b.className="wallpaperCheck",b.setAttribute("aria-hidden","true"),S.append(Oe(n),b),S}const r=document.createElement("button");return r.type="button",r.className="wallpaperRemove",r.setAttribute("aria-label",`Remove ${n.name||"wallpaper"}`),r.title="Remove",r.textContent="×",r.addEventListener("click",()=>{e.confirmRemove(()=>void fe(n.id))}),S.append(Oe(n),r),S}))}function _e(){const s=a();return j.length===0?"Add images to use them as Wallpapers.":s.backdropMode==="picture"&&s.wallpaperImageId&&!j.some(n=>n.id===s.wallpaperImageId)?"The selected wallpaper is not stored in this browser.":Ve}async function ge(){j=await d.list("wallpaper");const{backdropMode:s,wallpaperImageId:n}=a();s==="picture"&&n&&!j.some(r=>r.id===n)&&(ce=n,Ie(),me(),await d.urlFor(n,"thumbnail"),ce=null,j=await d.list("wallpaper"));const S=_e();S!==Ve&&F(S),Ie(),me()}async function me(){if(a().backdropMode==="color")return;const s=await Je(()=>import("./index-DcUoCoQB.js"),__vite__mapDeps([0,1,2,3]),import.meta.url),n=s.TOPO_READY_MADE.filter(({recipe:r})=>{const b=s.topoWallpaperId(r);return b!==ce&&!j.some(g=>g.id===b)}),S=new Map([...h.children].map(r=>[r.dataset.topoName,r]));h.replaceChildren(...n.map(({name:r,recipe:b})=>{const g=S.get(r);if(g)return g;const t=document.createElement("li");t.className="wallpaperGalleryItem",t.dataset.topoName=r;const c=document.createElement("button");c.type="button",c.className="wallpaperThumb",c.title=r,c.setAttribute("aria-label",`Add topo map ${r}`);const E=document.createElement("canvas");return E.width=dt.width,E.height=dt.height,c.append(E),c.addEventListener("click",()=>{be(s,r,b,c)}),t.append(c),setTimeout(()=>{const W=E.getContext("2d");if(W&&E.isConnected){const{width:T,height:u}=E;s.paintTopo(W,s.topoTerrain(b.map,T,u),b,T,u)}},0),t})),h.hidden=n.length===0,O.hidden=n.length===0&&!e.makeTopo}async function fe(s){await d.remove(s),e.forgetWallpaper(s),i({}),await ge(),F("Wallpaper removed.")}async function Ne(s){const n=s.filter(t=>t.type.startsWith("image/"));if(n.length===0||pe){s.length>0&&n.length===0&&F("Choose image files.");return}oe(!0),F(`Adding ${Ae(n.length,"image")}…`);const S=le;let r=null,b=0;for(const t of n)try{r=await d.add(t,"wallpaper")}catch{b+=1}oe(!1),r&&(le===S&&a().backdropMode==="picture"?i({backdropMode:"picture",wallpaperImageId:r.id}):i({})),await ge();const g=n.length-b;F(b===0?`Added ${Ae(g,"image")}.`:`Added ${Ae(g,"image")}; ${Ae(b,"file")} could not be read.`)}function oe(s){pe=s,x.disabled=s,p.disabled=s}async function Se(){if(pe)return;const s=Ut(w.value);if(!s){F(w.value.trim()?"Enter a web address that starts with https://.":"Paste an image URL to save it."),w.focus();return}const n=j.find(g=>g.sourceUrl===s);if(n){w.value="",a().backdropMode==="picture"&&Q(n.id),F("That image is already in the gallery.");return}oe(!0),F("Saving image…");const S=le;let r=null,b="";try{r=await d.addFromUrl(s,"wallpaper")}catch(g){b=g instanceof zt&&g.problem==="invalid"?"Enter a web address that starts with https://.":"No image could be loaded from that address."}if(oe(!1),!r){F(b);return}w.value="",i(le===S&&a().backdropMode==="picture"?{backdropMode:"picture",wallpaperImageId:r.id}:{}),await ge(),F(ot(r)?"Saved as a link; that site does not let StartDesk keep a copy, so it loads from the web.":"Image saved.")}async function be(s,n,S,r){var t;if(pe)return;oe(!0),r.setAttribute("aria-busy","true"),F(`Drawing ${n}…`);const b=le,g=await s.addTopoWallpaper(d,S).catch(()=>null);if(oe(!1),r.setAttribute("aria-busy","false"),!g){F("This browser couldn't draw that map.");return}i(le===b&&a().backdropMode==="picture"?{backdropMode:"picture",wallpaperImageId:g.id}:{}),await ge(),document.activeElement===document.body&&((t=N.querySelector(`[data-wallpaper-id="${g.id}"]`))==null||t.focus()),F(`Added ${n}.`)}y.addEventListener("change",()=>{Ht(y.value)&&(i(Pe(y.value)),z(),Ie(),me(),F(_e()))}),x.addEventListener("click",()=>P.click()),v.hidden=!e.makeTopo,v.addEventListener("click",()=>{var s;return(s=e.makeTopo)==null?void 0:s.call(e)}),I.addEventListener("submit",s=>{s.preventDefault(),Se()}),P.addEventListener("change",()=>{const s=[...P.files??[]];P.value="",Ne(s)}),D.addEventListener("dragover",s=>{var n;a().backdropMode==="color"||!((n=s.dataTransfer)!=null&&n.types.includes("Files"))||(s.preventDefault(),D.dataset.dragOver="true")}),D.addEventListener("dragleave",s=>{D.contains(s.relatedTarget)||delete D.dataset.dragOver}),D.addEventListener("drop",s=>{var n;(n=s.dataTransfer)!=null&&n.files.length&&(s.preventDefault(),delete D.dataset.dragOver,Ne([...s.dataTransfer.files]))}),m.addEventListener("change",()=>{const s=Number(m.value);kt.includes(s)&&(i({slideshowMinutes:s}),M.textContent=Qe(s))}),A.addEventListener("change",()=>{i({slideshowShuffle:A.checked})}),L.addEventListener("change",()=>{Pt(L.value)&&(i({wallpaperFit:L.value}),Me())}),G.addEventListener("input",()=>{i({wallpaperBlur:Ot(G.value)}),ke()}),H.addEventListener("input",()=>{i({wallpaperBrightness:_t(H.value)}),ke()}),Y.addEventListener("change",()=>{i({backgroundBlendMode:Y.value}),Me()}),J.addEventListener("input",()=>{i({background:J.value})});function Re(){le+=1,pe||F(Ve);const s=a();L.value=s.wallpaperFit,m.value=String(s.slideshowMinutes),M.textContent=Qe(s.slideshowMinutes),A.checked=s.slideshowShuffle,Y.value=s.backgroundBlendMode,J.value=s.background,_.value=s.solidColor,z(),ke(),Le(),ge()}return Re(),{hydrate:Re}}const Xs=5e3,pt={feedback:"What do you like, miss, or want to change?",bug:"What happened, and what did you expect? What were you doing just before?"},Ys={busy:"Too many messages were sent from your network. Your message is still here, so try again later.",declined:"Not sent, because Firefox wasn't allowed to send it. Your message is still here, so you can try again and allow it.",failed:"Your message may not have been sent. It is still here, so check your connection and try again."},Tt=()=>({kind:"feedback",message:"",email:"",about:!0});let se=Tt();function Js(){return`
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
          <textarea id="feedbackMessage" class="textarea" maxlength="${Xs}" required></textarea>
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
    </div>`}function Zs(e,o){const a=x=>e.querySelector(x),i=a("form"),d=[...e.querySelectorAll('[name="feedbackKind"]')],l=a("#feedbackMessage"),y=a("#feedbackEmail"),B=a("#feedbackAbout"),D=a('[type="submit"]'),f=a(".feedbackStatus"),U=`StartDesk ${Ct}, ${Bs(navigator.userAgent)}`;a("#feedbackAboutText").textContent=U;function _(){for(const x of d)x.checked=x.value===se.kind;l.placeholder=pt[se.kind],l.value=se.message,y.value=se.email,B.checked=se.about}function K(x,P=!1){f.textContent=x,f.dataset.variant=P?"error":"success",f.setAttribute("aria-live",P?"assertive":"polite")}function N(x,P){x.setAttribute("aria-invalid","true"),K(P,!0),x.focus()}i.addEventListener("input",()=>{var x;se={kind:((x=d.find(P=>P.checked))==null?void 0:x.value)==="bug"?"bug":"feedback",message:l.value,email:y.value,about:B.checked},l.placeholder=pt[se.kind],l.removeAttribute("aria-invalid"),y.removeAttribute("aria-invalid"),K("")}),i.addEventListener("submit",async x=>{if(x.preventDefault(),D.disabled)return;const P=se.message.trim(),C=se.email.trim();if(!P){N(l,"Write a message first.");return}if(!y.checkValidity()){N(y,"That email address doesn't look right. Fix it, or leave it empty.");return}const O=se;K(""),D.disabled=!0,D.textContent="Sending…";const h=await o.send({kind:O.kind,message:P,...C?{email:C}:{},...O.about?{about:U}:{}});if(D.disabled=!1,D.textContent="Send",h!=="sent"){K(Ys[h],!0);return}se===O&&(se={...Tt(),email:O.email,about:O.about},_()),K(C?"Sent. Thank you! Any reply will come by email.":"Sent. Thank you!")}),_()}const Qs=["folderFull","home","inbox","search","bookmarks"],ut=e=>e[0].toUpperCase()+e.slice(1);function bt(e,o,a){return`
    <div class="settingsRow coreColorRow">
      <div class="settingsRowText">
        <span class="label" id="${e}Label">${o}</span>
        <p class="fieldHelp">${a}</p>
      </div>
      <div class="coreColorChoice">
        <div class="coreColorSwatches" role="radiogroup" aria-labelledby="${e}Label" data-core-color="${e}"></div>
        <div class="coreColorSamples" aria-hidden="true" data-core-color-samples="${e}"></div>
      </div>
    </div>`}function ea(){return`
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
    </div>`}function ta(e){const{root:o,state:a,pack:i}=e,d=h=>o.querySelector(h),l=d("[data-supporter-logo]"),y=d("[data-supporter-intro]"),B=d("[data-supporter-try]"),D=d("[data-supporter-offer]"),f=d('[data-action="open-topo-generator"]');let U={};function _(h){return i.isSupporter()?a.getSettings()[h]:U[h]??"blue"}function K(h,v){i.isSupporter()?a.updateSettings({[h]:v}):U[h]=v,x()}function N(h,v){return h==="logoColor"?[it(v)]:Qs.map(I=>jt(I,{accent:nt[v]}))}function x(){l.src=it(_("logoColor"));for(const h of["iconColor","logoColor"]){const v=_(h);for(const w of o.querySelectorAll(`[data-core-color="${h}"] button`)){const p=w.dataset.color===v;w.setAttribute("aria-checked",String(p)),w.tabIndex=p?0:-1}const I=[...o.querySelectorAll(`[data-core-color-samples="${h}"] img`)];N(h,v).forEach((w,p)=>{I[p].src=w})}}function P(h){const v=d(`[data-core-color="${h}"]`);v.append(...Ue.map(I=>{const w=document.createElement("button");return w.type="button",w.className="solidColorSwatch",w.setAttribute("role","radio"),w.setAttribute("aria-label",ut(I)),w.title=ut(I),w.dataset.color=I,w.style.setProperty("--swatch-color",nt[I]),w.addEventListener("click",()=>K(h,I)),w})),v.addEventListener("keydown",I=>{var M;const w={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[I.key];if(w===void 0)return;I.preventDefault();const p=Ue.length,m=Ue[(Ue.indexOf(_(h))+w+p)%p];K(h,m),(M=v.querySelector(`[data-color="${m}"]`))==null||M.focus()}),d(`[data-core-color-samples="${h}"]`).append(...N(h,"blue").map(()=>{const I=document.createElement("img");return I.alt="",I}))}function C(){const h=i.since(),v=h!==null;y.textContent=v?`Supporter since ${new Intl.DateTimeFormat(void 0,{month:"long",year:"numeric"}).format(h)}. Thank you.`:`StartDesk is free to use. For ${ys}, once, you can make your own topo wallpapers, change the icon colors, and turn off the supporter window.`,B.textContent=v?"":"Try any of it here first.",B.hidden=v;for(const I of o.querySelectorAll("[data-supporter-only]"))I.hidden=!v;v?D.replaceChildren():D.hasChildNodes()||D.append(Ss({pack:i,onUnlocked:()=>f.focus()}).element),D.hidden=v,x()}const O=i.onChange(()=>{if(i.isSupporter()&&Object.keys(U).length>0){const h=U;U={},a.updateSettings(h)}C()});return P("iconColor"),P("logoColor"),f.addEventListener("click",e.openGenerator),d('[data-action="remove-supporter-key"]').addEventListener("click",()=>{ze(e.confirmHost,{message:"This turns the pack off in this browser. Your key keeps working, so you can enter it again here or somewhere else.",confirmLabel:"Remove key",onConfirm:()=>{i.lock().catch(()=>{})}})}),C(),{hydrate:C,destroy:O}}const sa=1e3,aa=640,oa=.9,na=.85,De={general:"General",backup:"Backup",desktops:"Desktops",supporter:"Supporter",feedback:"Feedback",about:"About"},ia="This replaces all Settings and shortcuts and cannot be undone.",la="This deletes this Desktop and cannot be undone. Its shortcuts go to the Recycle Bin.",ra={auto:"Auto fits the Desktop to the browser's available viewport.",fixed:"Fixed uses the width and height below; the Desktop can be moved.",scale:"Scale fits the Desktop to the window; dragging is disabled."};function tt(e){return ra[e]}const da=[{mode:"system",label:"System",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{mode:"light",label:"Light",lucide:"sun",svg:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>'},{mode:"dark",label:"Dark",lucide:"moon",svg:'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>'}];function ca(e){return`<div class="uiModeSwitcher" role="radiogroup" id="uiModeSwitcher" aria-labelledby="uiModeLabel" aria-describedby="uiModeHelp">${da.map(({mode:a,label:i,lucide:d,svg:l})=>{const y=a===e;return`<button type="button" role="radio" class="uiModeOption" data-ui-mode="${a}" aria-checked="${y}" tabindex="${y?0:-1}" aria-label="${i}" data-tooltip="${i}"><svg class="lucide lucide-${d}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${l}</svg></button>`}).join("")}</div>`}const pa=[{page:"general",lucide:"sliders-horizontal",svg:'<path d="M10 5H3"/><path d="M12 19H3"/><path d="M14 3v4"/><path d="M16 17v4"/><path d="M21 12h-9"/><path d="M21 19h-5"/><path d="M21 5h-7"/><path d="M8 10v4"/><path d="M8 12H3"/>'},{page:"backup",lucide:"archive",svg:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>'},{page:"desktops",lucide:"monitor",svg:'<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>'},{page:"supporter",lucide:"heart",svg:'<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"/>'}],ua=[{page:"feedback",lucide:"message-square",svg:'<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>'},{page:"about",lucide:"info",svg:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>'}];function ht(e){return e.map(({page:o,lucide:a,svg:i})=>{const d=De[o];return`<li><button type="button" id="settingsTab${d}" data-settings-page="${o}"${o==="general"?' data-active="true" aria-current="page"':""} aria-controls="settingsPage${d}" data-tooltip="${d}" data-side="right"><svg class="lucide lucide-${a}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${i}</svg><span>${d}</span></button></li>`}).join("")}const Dt="custom",Mt="Set your own columns and rows, from 1 to 100 each.",ba=" — too small for the shortcuts on this Desktop";function ha(){return[...Ze.map(e=>`<option value="${e.id}">${e.label}</option>`),`<option value="${Dt}">Custom</option>`].join("")}function ga(e,o){var a;return((a=yt(e,o))==null?void 0:a.help)??Mt}function ma(e){return e?`
              <section class="settingsSection" aria-labelledby="opensTitle">
                <header class="settingsSectionHeader">
                  <h2 id="opensTitle">Your StartDesk</h2>
                </header>
                <div class="settingsGroup">
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" data-opens-stat>${ws(e)}</span>
                      <p class="fieldHelp">Counts each new tab where you saw StartDesk, in this browser only. Nobody else sees it.</p>
                    </div>
                  </div>
                </div>
              </section>`:""}function fa(e,o,a,i,d,l){const y=pa.filter(({page:f})=>f!=="supporter"||d),B=ua.filter(({page:f})=>f!=="feedback"||l),D=ds().map(f=>`<option value="${f.id}"${f.id===e.activeStyleProfileId?" selected":""}>${f.displayName}</option>`).join("");return`
    <div class="settingsContainer ${cs}">
      <aside id="settingsSidebar" class="sidebar settingsSidebar" data-side="left" data-sidebar-initialized>
        <nav aria-label="Settings navigation">
          <section>
            <div role="group" aria-labelledby="settingsNavigationLabel">
              <h3 id="settingsNavigationLabel">Pages</h3>
              <ul>${ht(y)}</ul>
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
                      <p id="desktopGridPresetHelp" class="fieldHelp">${ga(e.desktopColumns,e.desktopRows)}</p>
                    </div>
                    <select class="select" name="desktopGridPreset" id="desktopGridPreset" aria-describedby="desktopGridPresetHelp">
                      ${ha()}
                    </select>
                  </div>
                  <div class="settingsRow gridSizeInputsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label">Columns and rows</span>
                      <p id="desktopSizeHelp" class="fieldHelp">${St(e.desktopColumns,e.desktopRows,a)}</p>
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
                  ${Ns()}
                  ${js(e)}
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
                      ${D}
                    </select>
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <span class="label" id="uiModeLabel">UI mode</span>
                      <p id="uiModeHelp" class="fieldHelp">Light, dark, or follow the system, for StartDesk's menus and windows only.</p>
                    </div>
                    ${ca(e.uiMode)}
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="uiScale">UI scale</label>
                      <p id="uiScaleHelp" class="fieldHelp">Scales menus and windows only; shortcuts and Tiles keep their sizes.</p>
                    </div>
                    <input class="input" type="number" id="uiScale" value="${e.uiScale}" min="${ps}" max="${us}" step="0.01" aria-describedby="uiScaleHelp">
                  </div>
                  <div class="settingsRow" role="group">
                    <div class="settingsRowText">
                      <label class="label" for="fontScale">Shortcut label scale</label>
                      <p id="fontScaleHelp" class="fieldHelp">Scales shortcut labels only; UI scale changes menus and windows.</p>
                    </div>
                    <input class="input" type="number" id="fontScale" value="${o}" min="0.5" max="3" step="0.01" aria-describedby="fontScaleHelp">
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
                      <input class="input" type="range" id="cardDoubleClickMs" min="${bs}" max="${hs}" step="50" value="${e.cardDoubleClickMs}" aria-describedby="cardDoubleClickMsHelp">
                      <output for="cardDoubleClickMs" id="cardDoubleClickMsValue" class="settingsSliderValue"></output>
                    </div>
                  </div>
                  ${ms().addToStartDeskMenu?`<div class="settingsRow" role="group">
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
                    <input class="input" type="text" id="customTabTitle" maxlength="${gs}" placeholder="StartDesk" spellcheck="false" aria-describedby="customTabTitleHelp">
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
                      <p class="fieldHelp">See every keyboard shortcut. Press ${fs("help")} on the Desktop to open it anytime.</p>
                    </div>
                    <button type="button" class="btn" data-variant="outline" data-action="show-shortcuts">Show All</button>
                  </div>
                </div>
              </section>
              ${ma(i)}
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
        ${l?`<section class="settingsPage" id="settingsPageFeedback" aria-labelledby="settingsPageTitle" hidden>${Js()}</section>`:""}
        <section class="settingsPage" id="settingsPageAbout" aria-labelledby="settingsPageTitle" hidden>${Os()}</section>
        ${d?`<section class="settingsPage" id="settingsPageSupporter" aria-labelledby="settingsPageTitle" hidden>${ea()}</section>`:""}
      </main>
    </div>
  `}function $e(e){ks(e.getShownSettings(),e.getResolvedAppearance())}function va(e){var i;const o=document.getElementById(e),a=(i=o==null?void 0:o.closest(".settingsPage"))==null?void 0:i.parentElement;o&&a&&(a.scrollTop+=o.getBoundingClientRect().top-a.getBoundingClientRect().top)}function Lt(){const e=document.documentElement;return{width:e.clientWidth||window.innerWidth||0,height:e.clientHeight||window.innerHeight||0}}function gt(e){const o=Lt();return e?{width:Math.min(e.width,o.width),height:Math.min(e.height,o.height)}:{width:Math.min(Math.round(o.width*oa),sa),height:Math.min(Math.round(o.height*na),aa)}}function mt(e){const o=document.querySelector(".fixedDisplayInputContainer");o&&(o.style.display=e==="fixed"?"flex":"none")}function Ye(e,o,a){const i=document.getElementById("desktopSizeHelp");i&&(i.textContent=St(e,o,a))}function ka(e){return e==="fixed"||e==="scale"||e==="auto"?e:"auto"}function Ce(e,o){const a=Number(e.value);return Number.isFinite(a)?a:o}function ft(e,o){const a=e.getBoundingClientRect();return o<a.top+a.height/2}function Ee(e){for(const a of Object.keys(De)){const i=De[a],d=document.getElementById(`settingsTab${i}`),l=document.getElementById(`settingsPage${i}`);if(!d||!l)continue;const y=a===e;d.dataset.active=y?"true":"false",y?d.setAttribute("aria-current","page"):d.removeAttribute("aria-current"),y&&l.hidden&&l.parentElement&&(l.parentElement.scrollTop=0),l.hidden=!y}const o=document.getElementById("settingsPageTitle");o&&(o.textContent=De[e])}function Te(e,o,a){e.textContent=o,e.dataset.status=a,e.dataset.variant=a==="error"?"destructive":a,e.setAttribute("aria-live",a==="error"?"assertive":"polite"),e.hidden=o===""}async function wa(e,o,a){try{await navigator.clipboard.writeText(e),Te(a,"Copied backup.","success")}catch{o.value=e,Te(a,"Clipboard blocked - copy the text below.","error")}}async function Ta(e,o="general",a={}){var r,b,g;const i=a.feedbackPort===void 0?xs():a.feedbackPort,d=a.pack??null,l=o==="backdrop"?"general":o,y=await e.readOpens().catch(()=>null);if(!await Kt(Be))return;let B=Ke(e.getCards().map(t=>t.position));const D=document.activeElement instanceof HTMLElement?document.activeElement:null;function f(t){t.code!=="Escape"||C.body.querySelector(".confirmOverlay")||(t.preventDefault(),rs(Be))}let U=null,_=!0;function K(){var u;const t=gt(U),c=Lt();_=!0,(u=C.resize)==null||u.call(C,t.width,t.height),_=!1;const E=Math.max(0,c.width-t.width),W=Math.max(0,c.height-t.height),T=(R,k)=>R>=0&&R<=k?R:U?Math.min(Math.max(R,0),k):Math.round(k/2);C.x=T(C.x,E),C.y=T(C.y,W),C.move()}let N;const x=gt(null),P=Xt(),C=Yt({id:`winbox-${Be}`,title:"Settings",x:"center",y:"center",width:x.width,minwidth:P.width,height:x.height,minheight:P.height,maxwidth:Number.MAX_SAFE_INTEGER,maxheight:Number.MAX_SAFE_INTEGER,class:[Jt,"no-min","no-max","no-full"],onresize(t,c){_||(U={width:t,height:c})},onclose(){Zt(Be),N==null||N(),Q==null||Q.destroy(),document.removeEventListener("keydown",f),window.removeEventListener("resize",K),D!=null&&D.isConnected&&D.focus()}});_=!1;const O=C.body.parentElement;O==null||O.setAttribute("role","dialog"),O==null||O.setAttribute("aria-modal","true"),O==null||O.setAttribute("aria-label","Settings"),document.addEventListener("keydown",f),Qt(Be,C),es(C),C.body.insertAdjacentHTML("beforeend",fa(e.getSettings(),e.getResolvedAppearance().tokens.cardLabelScale,B,y,d!==null,i!==null));const h=C.body.querySelector(".settingsContainer")??C.body;Cs(h),C.body.onmousedown=t=>{t.stopPropagation()},ts(C),window.addEventListener("resize",K);const v=document.getElementById("displayMode"),I=document.getElementById("fixedWidthInput"),w=document.getElementById("fixedHeightInput"),p=document.getElementById("desktopColumns"),m=document.getElementById("desktopRows"),M=document.getElementById("desktopGridPreset"),A=document.getElementById("desktopGridPresetHelp"),L=document.getElementById("styleProfile"),G=document.getElementById("uiModeSwitcher"),q=Array.from(G.querySelectorAll("[data-ui-mode]")),H=document.getElementById("uiScale"),X=document.getElementById("fontScale"),Y=document.getElementById("cardOpenMode"),J=document.getElementById("cardDoubleClickMs"),ie=document.getElementById("cardDoubleClickMsValue"),He=C.body.querySelector(".cardDoubleClickRow"),de=document.getElementById("addToStartDeskMenu"),j=document.getElementById("tabTitleMode"),ce=document.getElementById("customTabTitle"),pe=C.body.querySelector(".customTabTitleRow"),le=C.body.querySelector('[data-action="show-shortcuts"]'),F=document.getElementById("displayModeHelp");function Pe(){ie.textContent=`${e.getSettings().cardDoubleClickMs}ms`,et(J)}function z(t){e.updateSettings(t),$e(e)}function Me(t){e.updateStyleOverlay(t),$e(e)}function ke(){const t=e.getSettings().uiMode;for(const c of q){const E=c.dataset.uiMode===t;c.setAttribute("aria-checked",String(E)),c.tabIndex=E?0:-1}}function Le(t){const c=t.dataset.uiMode;c!==e.getSettings().uiMode&&z({uiMode:c}),ke()}function ue(t){B=Ke(e.getCards().map(T=>T.position));const{desktopColumns:c,desktopRows:E}=e.getSettings(),W=t==="custom"?null:yt(c,E);for(const T of M.options){const u=Ze.find(k=>k.id===T.value);if(!u)continue;const R=vs(u.columns,u.rows,B);T.disabled=!R,T.textContent=R?u.label:`${u.label}${ba}`}M.value=(W==null?void 0:W.id)??Dt,A.textContent=(W==null?void 0:W.help)??Mt,p.disabled=W!==null,m.disabled=W!==null,p.value=String(c),m.value=String(E),Ye(c,E,B)}function we(){const t=e.getSettings();v.value=t.displayMode,I.value=String(t.fixedWidth),w.value=String(t.fixedHeight),ue("match"),L.value=e.getResolvedAppearance().profileId,H.value=String(t.uiScale),X.value=String(e.getResolvedAppearance().tokens.cardLabelScale),Y.value=t.cardOpenMode,He.hidden=t.cardOpenMode!=="doubleClick",J.value=String(t.cardDoubleClickMs),Pe(),de&&(de.checked=t.addToStartDeskMenu),j.value=t.tabTitleMode,ce.value=t.customTabTitle,pe.hidden=t.tabTitleMode!=="custom",ke(),F&&(F.textContent=tt(t.displayMode)),mt(t.displayMode)}we(),M.addEventListener("change",()=>{const t=Ze.find(c=>c.id===M.value);if(!t){ue("custom");return}z({desktopColumns:t.columns,desktopRows:t.rows}),ue("match")}),v.addEventListener("change",()=>{const t=ka(v.value);z({displayMode:t}),F&&(F.textContent=tt(t)),mt(t)}),I.addEventListener("input",()=>{z({fixedWidth:Ce(I,e.getSettings().fixedWidth)})}),w.addEventListener("input",()=>{z({fixedHeight:Ce(w,e.getSettings().fixedHeight)})}),p.addEventListener("input",()=>{const t=e.getSettings(),c=ss(Ce(p,t.desktopColumns),t.desktopRows,B);p.value=String(c),z({desktopColumns:c});const E=e.getSettings();Ye(E.desktopColumns,E.desktopRows,B)}),m.addEventListener("input",()=>{const t=e.getSettings(),c=as(Ce(m,t.desktopRows),t.desktopColumns,B);m.value=String(c),z({desktopRows:c});const E=e.getSettings();Ye(E.desktopColumns,E.desktopRows,B)});const ae=Gs({root:h,state:e,siteFaviconStore:a.siteFaviconStore,onView:()=>{ye.hydrate(),ue("match")}});N=()=>ae.destroy();function xe(t){Je(async()=>{const{openTopoGenerator:c}=await import("./topoGenerator-CTP5B1sp.js");return{openTopoGenerator:c}},__vite__mapDeps([4,2,3,1,0,5]),import.meta.url).then(({openTopoGenerator:c})=>c({state:e,pack:t,desktops:()=>h.isConnected?ae.selected():[e.getCurrentDesktopId()],onChange:()=>{$e(e),h.isConnected&&(ae.refresh(),ye.hydrate(),Q==null||Q.hydrate())}}))}const Q=d?ta({root:document.getElementById("settingsPageSupporter"),confirmHost:h,state:e,pack:d,openGenerator:()=>xe(d)}):null,ye=Ks({root:h,getBackdrop:()=>vt(e.getShownSettings()),commit:t=>{e.updateDesktopBackdrops(ae.selected(),t),$e(e),ae.refresh()},forgetWallpaper:t=>e.forgetWallpaper(t),...d?{makeTopo:()=>xe(d)}:{},confirmRemove:t=>ze(h,{message:Vs,confirmLabel:"Remove",onConfirm:t})});L.addEventListener("change",()=>{z({activeStyleProfileId:L.value}),X.value=String(e.getResolvedAppearance().tokens.cardLabelScale)}),G.addEventListener("click",t=>{const c=t.target.closest("[data-ui-mode]");c&&Le(c)}),G.addEventListener("keydown",t=>{const c=t.key==="ArrowRight"||t.key==="ArrowDown"?1:t.key==="ArrowLeft"||t.key==="ArrowUp"?-1:0,E=q.indexOf(t.target);if(c===0||E===-1)return;t.preventDefault();const W=q.length,T=q[(E+c+W)%W];Le(T),T.focus()}),H.addEventListener("input",()=>{const t=os(Ce(H,e.getSettings().uiScale));H.value=String(t),z({uiScale:t})}),X.addEventListener("input",()=>{let t=Ce(X,e.getResolvedAppearance().tokens.cardLabelScale);t<.5&&(t=.5),t>3&&(t=3),X.value=String(t),Me({cardLabelScale:t})}),Y.addEventListener("change",()=>{ns(Y.value)&&(z({cardOpenMode:Y.value}),He.hidden=Y.value!=="doubleClick")}),J.addEventListener("input",()=>{z({cardDoubleClickMs:is(Number(J.value))}),Pe()}),de==null||de.addEventListener("change",()=>{z({addToStartDeskMenu:de.checked})}),j.addEventListener("change",()=>{const t=ls(j.value)?j.value:"startdesk";z({tabTitleMode:t}),pe.hidden=t!=="custom",t==="custom"&&ce.focus()}),ce.addEventListener("input",()=>{z({customTabTitle:ce.value})}),le.addEventListener("click",t=>{t.preventDefault(),Je(async()=>{const{openShortcuts:c}=await import("./shortcuts-GxFzXjY-.js");return{openShortcuts:c}},__vite__mapDeps([6,2,3]),import.meta.url).then(({openShortcuts:c})=>c())});const Oe=document.getElementById("settingsTabGeneral"),Ie=document.getElementById("settingsTabBackup"),_e=document.getElementById("settingsTabDesktops"),ge=document.getElementById("copyBackupButton"),me=document.getElementById("backupPasteField"),fe=document.getElementById("backupStatus"),Ne=document.getElementById("restoreBackupButton"),oe=document.querySelector("#settingsPageDesktops [data-desktop-list]");let Se=null,be=null;function Re(){Se=null;for(const t of oe.children)t.classList.remove("desktopDragSource","desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position"),t.removeAttribute("aria-grabbed"),t instanceof HTMLElement&&(t.draggable=!1)}function s(t,c,E,W){t.addEventListener("dragenter",T=>{T.preventDefault()}),t.addEventListener("dragover",T=>{if(Se===null)return;T.preventDefault();const u=E!==null&&ft(t,T.clientY);t.classList.toggle("desktopDropAbove",u),t.classList.toggle("desktopDropBelow",!u),t.dataset.dropPosition=u?"above":"below"}),t.addEventListener("dragleave",()=>{t.classList.remove("desktopDropAbove","desktopDropBelow"),t.removeAttribute("data-drop-position")}),t.addEventListener("drop",T=>{T.preventDefault();const u=Se;if(Re(),u===null)return;const R=W.findIndex(ee=>(ee==null?void 0:ee.id)===u);if(R===-1||R===c)return;let k=c;E!==null&&(k=ft(t,T.clientY)?R<c?c-1:c:R<c?c:c+1,k=Math.max(0,Math.min(k,lt-1))),e.moveDesktopToSlot(u,k),n()})}function n(){const t=e.listDesktopSlots(),c=e.getCurrentDesktopId();be!==null&&!t.some(u=>(u==null?void 0:u.id)===be)&&(be=null);const E=t.filter(u=>u!==null).length<=1,W=t.some(u=>u===null),T=t.find(u=>(u==null?void 0:u.id)===be)??null;oe.classList.toggle("desktopCopyPending",T!==null),oe.replaceChildren(...t.map((u,R)=>{const k=document.createElement("li");k.classList.add("desktopManageRow","item"),k.dataset.variant="outline",k.dataset.size="sm",k.dataset.desktopSlot=String(R);const ee=document.createElement("span");if(ee.className="desktopNumberBadge",ee.textContent=String(R+1),u!==null&&(ee.title=`Press ${R+1} to switch to this Desktop`),u===null){k.classList.add("emptyDesktopSlot"),k.dataset.active="false",ee.setAttribute("aria-label",`Desktop slot ${R+1} is empty`),ee.title=`Desktop slot ${R+1} is empty`;const $=document.createElement("span");if($.className="emptyDesktopLabel",$.textContent="Empty",s(k,R,null,t),k.append(ee,$),T!==null){const V=document.createElement("button");V.type="button",V.classList.add("btn","menuButton","copyDesktopAtButton"),V.dataset.variant="outline",V.textContent="Copy here",V.title=`Copy ${T.name} to slot ${R+1}`,V.addEventListener("click",()=>{e.copyDesktopToSlot(T.id,R)!==null&&(be=null),n()}),k.append(V)}else{const V=document.createElement("button");V.type="button",V.classList.add("btn","menuButton","createDesktopAtButton"),V.dataset.variant="outline",V.textContent="Create Desktop",V.title=`Create a Desktop in slot ${R+1}`,V.addEventListener("click",()=>{e.createDesktopAt(R),n()}),k.append(V)}return k}k.dataset.desktopId=u.id;const Fe=(T==null?void 0:T.id)===u.id,st=T!==null;k.classList.toggle("desktopCopySource",Fe),u.id===c?(k.classList.add("activeDesktopRow"),k.dataset.active="true"):k.dataset.active="false";const ve=document.createElement("input");ve.type="checkbox",ve.className="input activeDesktopCheckbox",ve.checked=u.id===c,ve.setAttribute("aria-label",`Make ${u.name} the active Desktop`),ve.addEventListener("change",()=>{var $;if(!ve.checked){n();return}e.switchToDesktopAt(R),n(),($=document.querySelector(`#settingsPageDesktops [data-desktop-id="${u.id}"] .activeDesktopCheckbox`))==null||$.focus()});const re=document.createElement("span");re.className="dragHandle",re.setAttribute("role","button"),re.tabIndex=0,re.setAttribute("aria-label",`Drag ${u.name} to reorder Desktops`),re.title="Drag to reorder",re.addEventListener("mousedown",()=>{k.draggable=!0}),re.addEventListener("mouseup",()=>{k.draggable=!1}),re.addEventListener("keydown",$=>{if($.code!=="ArrowUp"&&$.code!=="ArrowDown")return;$.preventDefault();const V=$.code==="ArrowUp"?-1:1,We=R+V;if(We<0||We>=lt)return;e.moveDesktopToSlot(u.id,We),n();const qe=document.querySelector(`[data-desktop-id="${u.id}"] .dragHandle`);qe==null||qe.focus()});let Ge=u.name;const at=()=>{if(Z.value.trim()===""){Z.value=Ge;return}e.renameDesktop(u.id,Z.value),Ge=Z.value},Z=document.createElement("input");Z.type="text",Z.classList.add("input","desktopRenameInput"),Z.setAttribute("aria-label",`${u.name} Desktop name`),Z.spellcheck=!1,Z.value=Ge,Z.addEventListener("blur",at),Z.addEventListener("keydown",$=>{$.key==="Enter"?($.preventDefault(),at()):$.key==="Escape"&&($.preventDefault(),$.stopPropagation(),Z.value=Ge)});const ne=document.createElement("button");ne.type="button",ne.classList.add("btn","menuButton","desktopDeleteButton"),ne.dataset.variant="destructive",ne.textContent="Delete",E?(ne.disabled=!0,ne.title="At least one Desktop must remain."):st&&(ne.disabled=!0,ne.title="Finish or cancel the copy first."),ne.addEventListener("click",()=>{ze(h,{message:la,confirmLabel:"Delete Desktop",onConfirm:()=>{e.deleteDesktop(u.id),n()}})});const te=document.createElement("button");return te.type="button",te.classList.add("btn","menuButton","desktopCopyButton"),te.dataset.variant="outline",te.textContent=Fe?"Cancel":"Copy",Fe?te.title="Cancel copying this Desktop":st?(te.disabled=!0,te.title="Finish or cancel the copy first."):W?te.title="Choose an empty slot for a copy of this Desktop":(te.disabled=!0,te.title="No empty Desktop slots available"),te.addEventListener("click",()=>{var $;be=Fe?null:u.id,n(),($=document.querySelector(`#settingsPageDesktops [data-desktop-id="${u.id}"] .desktopCopyButton`))==null||$.focus()}),k.addEventListener("dragstart",$=>{Se=u.id,k.classList.add("desktopDragSource"),k.setAttribute("aria-grabbed","true"),$.dataTransfer&&($.dataTransfer.setData("text/plain",u.id),$.dataTransfer.effectAllowed="move")}),k.addEventListener("dragend",Re),s(k,R,u.id,t),k.append(ve,re,ee,Z,ne,te),k}))}function S(){n(),Ee("desktops")}Oe.addEventListener("click",()=>{ae.hydrate(),ye.hydrate(),Ee("general")}),Ie.addEventListener("click",()=>{Ee("backup")}),_e.addEventListener("click",S),i&&Zs(document.getElementById("settingsPageFeedback"),i);for(const t of["feedback","about"])(r=document.getElementById(`settingsTab${De[t]}`))==null||r.addEventListener("click",()=>Ee(t));(b=document.getElementById("settingsTabSupporter"))==null||b.addEventListener("click",()=>{Q==null||Q.hydrate(),Ee("supporter")}),l==="desktops"?S():l!=="general"&&Ee(l),(g=document.getElementById(`settingsTab${De[l]}`))==null||g.focus(),o==="backdrop"&&(va("backdropTitle"),ae.focus()),ge.addEventListener("click",()=>{wa(e.exportBackup(),me,fe)}),Ne.addEventListener("click",()=>{const t=me.value;if(t.trim()===""){Te(fe,"Paste a backup first.","error");return}ze(h,{message:ia,confirmLabel:"Restore",onCancel:()=>{Te(fe,"Restore cancelled.","info")},onConfirm:()=>{const c=e.restoreBackup(t);if(!c.ok){Te(fe,c.reason,"error");return}me.value="",Te(fe,"Restored. Settings and shortcuts replaced.","success"),B=Ke(e.getCards().map(E=>E.position)),we(),ae.hydrate(),ye.hydrate(),n(),$e(e)}})})}export{Ta as openSettings};
