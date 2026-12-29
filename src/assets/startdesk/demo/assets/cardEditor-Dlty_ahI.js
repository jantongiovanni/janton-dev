const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./iconBrowser-DT-dlQQ_.js","./index-DNuoIkt-.js","./index-Hf32b1qv.css"])))=>i.map(i=>d[i]);
import{y as z,z as x,A as ae,D as ne,k as ie,E as ce,r as le,W as re,u as de,c as K,a as se,m as ue,p as pe,F as ve,G as fe,H as V,t as he,_ as me,d as we,I as be,J as Z,K as ye,i as ke,C as Se,L as Ee}from"./index-DNuoIkt-.js";import{e as Ce}from"./styledSelect-B0dU4NQw.js";function $e(e){return e&&!e.match(/^(?:f|ht)tps?:\/\//i)?`http://${e}`:e}function He(e){const a={position:e.position,id:e.id};return e.name&&(a.name=e.name),e.link&&(a.link=$e(e.link)),e.icon&&(a.icon=e.icon),e.iconScale!=="contain"&&(a.iconScale=e.iconScale),e.color!=="#000000"&&(a.color=e.color),a}const Le=3,Fe=.7;function Ie(e){return`
    <div class="cardPreviewStage" data-preview-stage aria-hidden="true">
      <div class="cardPreviewScene" data-preview-scene>
        <div class="cardPreviewBackdrop"></div>
        <div class="cardPreviewTile" data-preview-tile></div>
      </div>
    </div>
    <p id="cardPreviewHint-${e}" class="fieldHelp cardPreviewHint" data-preview-hint hidden>Add a URL to show the Site Favicon.</p>
    <div class="cardPreviewChecks" aria-hidden="true">
      <figure class="cardPreviewCheck">
        <div class="cardPreviewSwatch" data-surface="light" data-preview-swatch></div>
        <figcaption>Light</figcaption>
      </figure>
      <figure class="cardPreviewCheck">
        <div class="cardPreviewSwatch" data-surface="dark" data-preview-swatch></div>
        <figcaption>Dark</figcaption>
      </figure>
      <figure class="cardPreviewCheck" data-preview-favicon hidden>
        <div class="cardPreviewSwatch" data-surface="neutral"><img alt="" data-preview-favicon-image></div>
        <figcaption>Site Favicon</figcaption>
      </figure>
    </div>
  `}function Q(e,a,r){return z({position:0,id:"preview",icon:e.icon||void 0,color:e.color||void 0,link:e.link||void 0,iconScale:e.iconScale!=="contain"?e.iconScale:void 0,...ee(a,r)},void 0,x).firstElementChild}function ee(e,{browserFolder:a,recycleBin:r,inbox:t,home:f,tool:I,cards:h}){return I!==void 0?{[I]:!0}:f?{home:!0}:r?{recycleBin:!0}:t?{inbox:!0}:a!==void 0?{browserFolder:a}:e?{cards:h??[]}:{}}function Be(e,a,r,{folder:t=!1,browserFolder:f,recycleBin:I,inbox:h,home:B,tool:P,cards:U}={}){const d={browserFolder:f,recycleBin:I,inbox:h,home:B,tool:P,cards:U},p=o=>e.querySelector(o),b=p("[data-preview-stage]"),g=p("[data-preview-scene]"),T=p("[data-preview-tile]"),G=p("[data-preview-hint]"),s=[...e.querySelectorAll("[data-preview-swatch]")],y=p("[data-preview-favicon]"),n=p("[data-preview-favicon-image]"),i={...r},c=z({position:0,id:"preview",name:i.name||void 0,link:i.link||void 0,...ee(t,d)},void 0,x);c.tabIndex=-1,T.append(c);const m=c.querySelector(".cardName");function j(){return[c,...s].map(o=>o.firstElementChild).filter(o=>o!==null)}function W(){var w;(w=c.firstElementChild)==null||w.replaceWith(Q(i,t,d));for(const $ of s)$.replaceChildren(Q(i,t,d));t||c.setAttribute("href",i.link||"_blank"),G.hidden=t||!!(i.link||i.icon);const o=i.icon?ae(i.link):"",k=o!=="";y.hidden=!k,k?n.src=o:n.removeAttribute("src")}function A(){const o=document.getElementById("desktop"),k=(o==null?void 0:o.clientWidth)||window.innerWidth||1,w=(o==null?void 0:o.clientHeight)||window.innerHeight||1,$=T.offsetWidth||1,_=T.offsetHeight||1;let D=(k-$)/2,S=(w-_)/2;const E=a===null?null:o==null?void 0:o.querySelector(`.tile[id="${a}"]`);if(o&&E){const F=o.getBoundingClientRect(),R=E.getBoundingClientRect();D=R.left-F.left,S=R.top-F.top}g.style.width=`${k}px`,g.style.height=`${w}px`,T.style.left=`${D}px`,T.style.top=`${S}px`;const M=b.clientWidth,l=b.clientHeight,u=Math.min(Le,l*Fe/_),C=(F,R,te)=>{const J=R*u;if(J<=F)return(F-J)/2;const oe=F/2-te*u;return Math.min(0,Math.max(F-J,oe))},L=c.offsetWidth?c.offsetLeft:0,N=c.offsetHeight?c.offsetTop:0,q=c.offsetWidth||$,X=c.offsetHeight||_,Y=C(M,k,D+L+q/2),O=C(l,w,S+N+X/2);g.style.transform=`translate(${Y}px, ${O}px) scale(${u})`}W(),A();const v=typeof ResizeObserver>"u"?void 0:new ResizeObserver(()=>A());v==null||v.observe(b);const H=document.getElementById("desktop");return H&&(v==null||v.observe(H)),{update(o){const k=c.firstElementChild instanceof HTMLImageElement&&c.firstElementChild.dataset.defaultIcon!==void 0,w=o.link!==void 0&&o.link!==i.link||o.icon!==void 0&&o.icon!==i.icon||k&&o.color!==void 0&&o.color!==i.color;if(Object.assign(i,o),o.name!==void 0&&(m.textContent=o.name,A()),w){W();return}for(const $ of j())o.iconScale!==void 0&&($.style.objectFit=o.iconScale),o.color!==void 0&&($.style.color=o.color)},dispose(){v==null||v.disconnect()}}}const ge={light:"#454545",dark:"#bcbcbc"};function Te(e,a,r){const t=r?"Folder":"shortcut",f=a?"":`
          <div class="cardEditorField field">
            <label class="label" for="url-${e}">URL</label>
            <input class="input" id="url-${e}" placeholder="https://www.example.com" type="text" spellcheck="false" autocomplete="off" aria-required="true" aria-describedby="urlHelp-${e}" />
            <p id="urlHelp-${e}" class="fieldHelp">Required. A missing protocol is supplied when the shortcut is saved.</p>
          </div>`;return`
    <form id="cardSettings-${e}" class="cardEditorSurface ${Se}" autocomplete="off">
      <div class="cardEditorBody">
        <section class="cardEditorFields" aria-labelledby="cardDetailsTitle-${e}">
          <header class="cardEditorSectionHeader">
            <h2 id="cardDetailsTitle-${e}">${r?"Folder":"Shortcut"} details</h2>
            <p>Set the content shown on this ${t}.</p>
          </header>
          <div class="cardEditorField field">
            <label class="label" for="title-${e}">Title</label>
            <input class="input" id="title-${e}" placeholder="Example Title" type="text" spellcheck="false" autocomplete="off" aria-describedby="titleHelp-${e}" />
            <p id="titleHelp-${e}" class="fieldHelp">${a?"Label displayed below the icon. Leave it blank to keep the current name.":"Optional label displayed below the icon."}</p>
          </div>${f}
          <fieldset class="fieldset cardIconFieldset" aria-describedby="customIconHelp-${e}">
            <legend>Custom Icon</legend>
            <p id="customIconHelp-${e}" class="fieldHelp">Choose an Iconify icon or upload an image. A Custom Icon ${a?`replaces the default ${r?"Folder ":""}icon; clear it to go back`:"overrides the Site Favicon"}. Uploaded images stay in this browser only.</p>
            <div class="cardEditorField field">
              <label class="label" for="icon-${e}">Iconify name or uploaded image</label>
              <input id="icon-${e}" class="input" placeholder="iconoir:github-outline" type="text" spellcheck="false" autocomplete="off"/>
              <div class="iconSourceActions">
                <button type="button" class="btn" data-variant="outline" data-action="change-icon">Search Icons</button>
                <button type="button" class="btn" data-variant="outline" data-action="upload-icon">Upload Image</button>
                <input type="file" accept="image/*" data-icon-file hidden>
              </div>
            </div>
            <div class="cardEditorField field">
              <label class="label" for="iconScale-${e}">Image fit</label>
              <select class="select" name="iconScale" id="iconScale-${e}">
                <option value="contain">Contain</option>
                <option value="cover">Cover</option>
                <option value="fill">Fill</option>
                <option value="scale-down">Scale-down</option>
                <option value="none">None</option>
              </select>
            </div>
            <div class="cardEditorField field">
              <label class="label" for="color-${e}">Iconify color</label>
              <div class="iconColorRow">
                <input type="color" id="color-${e}" aria-describedby="iconColorHelp-${e}">
                <button type="button" class="btn" data-variant="outline" data-size="icon" data-action="pick-color" aria-label="Pick color from screen" title="Pick color from screen" hidden>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 9-8.414 8.414A2 2 0 0 0 3 18.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 3.828 21h1.344a2 2 0 0 0 1.414-.586L15 12"/><path d="m18 9 .4.4a1 1 0 1 1-3 3l-3.8-3.8a1 1 0 1 1 3-3l.4.4 3.4-3.4a1 1 0 1 1 3 3z"/><path d="m2 22 .414-.414"/></svg>
                </button>
              </div>
              <p id="iconColorHelp-${e}" class="fieldHelp">${r?"Applies to Iconify icons, and tints the default Folder icon.":a?"Applies to Iconify icons only.":"Applies to Iconify icons only. The preview keeps the Site Favicon in view to sample from."}</p>
            </div>
          </fieldset>
        </section>
        <section class="previewSection" aria-labelledby="cardPreviewTitle-${e}">
          <header class="cardEditorSectionHeader">
            <h2 id="cardPreviewTitle-${e}">Preview</h2>
            <p>${r?"This Folder":"This shortcut on its Tile"} over your Desktop background, with icon checks on light and dark.</p>
          </header>
          ${Ie(e)}
        </section>
      </div>
      <p id="cardEditorStatus-${e}" class="alert cardEditorStatus" role="status" aria-live="assertive" hidden></p>
      <div class="saveContainer">
        <button type="button" id="cardSettingsButton-${e}" class="btn">Save</button>
        <button type="button" class="btn" data-variant="outline" data-action="cancel">Cancel</button>
      </div>
    </form>
  `}function De(e,a,r){const t=(e.getDesktopCards(a.desktopId)??[]).map(f=>f.position);return Ee(r,t,e.getLayout().slotCount)}async function _e(e,a,r,t,f,I={}){const h=I.location??{desktopId:e.getCurrentDesktopId(),folderId:null},B=t!==void 0&&ne(t),P=t!==void 0&&ie(t),U=t==null?void 0:t.browserFolder,d=a==="New"?crypto.randomUUID():(t==null?void 0:t.id)??crypto.randomUUID(),p=a==="New"?ce(h,r):d;if(!await le(p))return;const b={name:t==null?void 0:t.name,link:t==null?void 0:t.link,icon:t==null?void 0:t.icon,iconScale:t==null?void 0:t.iconScale,color:t==null?void 0:t.color};let g=()=>{};const G=P?"Edit Folder":a==="New"?"New Shortcut":"Edit Shortcut",s=new window.WinBox({id:`winbox-${p}`,title:G,x:"center",y:"center",width:"90%",minwidth:"500",maxwidth:"760",height:"85%",maxheight:"640",class:[re,"no-min","no-max","no-full"],onclose(){g(),de(p),K(ke(d))}});se(p,s),ue(s),s.body.insertAdjacentHTML("beforeend",Te(d,B,P)),Ce(s.body),s.body.onmousedown=l=>{l.stopPropagation()},pe(s);const y=document.getElementById(`title-${d}`),n=document.getElementById(`url-${d}`),i=document.getElementById(`icon-${d}`),c=document.getElementById(`iconScale-${d}`),m=document.getElementById(`color-${d}`),j=document.getElementById(`cardSettingsButton-${d}`),W=s.body.querySelector(".previewSection"),A=s.body.querySelector('[data-action="change-icon"]'),v=s.body.querySelector('[data-action="upload-icon"]'),H=s.body.querySelector("[data-icon-file]"),o=s.body.querySelector('[data-action="pick-color"]'),k=s.body.querySelector('[data-action="cancel"]'),w=document.getElementById(`cardEditorStatus-${d}`);y.focus(),y.value=b.name||"",n&&(n.value=b.link||""),i.value=b.icon||"",c.value=b.iconScale||"contain";const _=ve({icon:b.icon}).kind==="iconify"?"#000000":ge[fe(e.getSettings().uiMode)];m.value=b.color||(B?V():_);const D=()=>h.folderId===null&&h.desktopId===e.getCurrentDesktopId(),S=Be(W,D()?r:null,{name:y.value,link:(n==null?void 0:n.value)??"",icon:i.value,iconScale:c.value,color:m.value},{folder:B,browserFolder:U,recycleBin:t==null?void 0:t.recycleBin,inbox:t==null?void 0:t.inbox,home:t==null?void 0:t.home,tool:t&&he(t),cards:t==null?void 0:t.cards});g=()=>S.dispose();function E(l){w.textContent=l,w.hidden=l===""}y.addEventListener("input",()=>{S.update({name:y.value})}),n==null||n.addEventListener("input",()=>{n.value.trim()&&n.hasAttribute("aria-invalid")&&(n.removeAttribute("aria-invalid"),E("")),S.update({link:n.value})}),i.addEventListener("input",()=>{S.update({icon:i.value})}),c.addEventListener("input",()=>{S.update({iconScale:c.value})}),m.addEventListener("input",()=>{S.update({color:m.value})});const M=window.EyeDropper;M&&(o.hidden=!1,o.addEventListener("click",l=>{l.preventDefault(),new M().open().then(({sRGBHex:u})=>{m.value=u,m.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{})})),A.addEventListener("click",l=>{l.preventDefault(),me(async()=>{const{openIconBrowser:u}=await import("./iconBrowser-DT-dlQQ_.js");return{openIconBrowser:u}},__vite__mapDeps([0,1,2]),import.meta.url).then(({openIconBrowser:u})=>u(d,i,m))}),v.addEventListener("click",l=>{l.preventDefault(),H.click()}),H.addEventListener("change",()=>{var u;const l=(u=H.files)==null?void 0:u[0];H.value="",l&&(v.disabled=!0,E(""),we().add(l,"icon").then(C=>{i.value=be(C.id),i.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{E("That image could not be read. Try a PNG, JPEG, WebP, GIF, or SVG.")}).finally(()=>{v.disabled=!1}))}),k.addEventListener("click",l=>{l.preventDefault(),K(p)}),j.addEventListener("click",l=>{if(l.preventDefault(),n&&!n.value.trim()){n.setAttribute("aria-invalid","true"),E("Enter a URL to save this shortcut."),n.focus();return}try{const u=He({position:r,id:d,name:y.value,link:(n==null?void 0:n.value.trim())??"",icon:i.value,iconScale:c.value,color:m.value});if(a==="New"){const C=h.folderId===null?De(e,h,r):r;if(C===null){E("No free Tile on this Desktop.");return}const L={...u,position:C};f?f.execute(()=>Z(e,L,h)):D()?e.addCard(L):Z(e,L,h)}else{const{name:C,link:L,icon:N,iconScale:q,color:X}=u,Y=B?{name:y.value.trim()?y.value:t.name,icon:N,iconScale:q,color:m.value===V()?void 0:m.value}:{name:C,link:L,icon:N,iconScale:q,color:X},O=()=>ye(e,d,Y,h.desktopId);f?f.execute(O):O()}K(p)}catch{E(`${P?"Folder":"Shortcut"} could not be saved. Check the fields and try again.`)}})}export{_e as openCardEditor};
