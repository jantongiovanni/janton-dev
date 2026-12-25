const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./iconBrowser-DYoaHDkf.js","./index-CswCweXj.js","./index-BIa1Qg4x.css"])))=>i.map(i=>d[i]);
import{b5 as Q,bk as z,bl as ae,ba as ne,bm as ie,r as ce,W as le,u as re,a as de,m as se,a5 as ue,p as pe,bn as ve,bo as fe,bp as V,ar as he,_ as me,g as be,bq as we,M as J,br as K,bs as ye,C as ke,bt as Se}from"./index-CswCweXj.js";import{e as Ee}from"./styledSelect-B0dU4NQw.js";function Ce(e){return e&&!e.match(/^(?:f|ht)tps?:\/\//i)?`http://${e}`:e}function $e(e){const a={position:e.position,id:e.id};return e.name&&(a.name=e.name),e.link&&(a.link=Ce(e.link)),e.icon&&(a.icon=e.icon),e.iconScale!=="contain"&&(a.iconScale=e.iconScale),e.color!=="#000000"&&(a.color=e.color),a}const Fe=3,Le=.7;function He(e){return`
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
  `}function Z(e,a,r){return Q({position:0,id:"preview",icon:e.icon||void 0,color:e.color||void 0,link:e.link||void 0,iconScale:e.iconScale!=="contain"?e.iconScale:void 0,...x(a,r)},void 0,z).firstElementChild}function x(e,{browserFolder:a,recycleBin:r,inbox:t,home:f,tool:B,cards:h}){return B!==void 0?{[B]:!0}:f?{home:!0}:r?{recycleBin:!0}:t?{inbox:!0}:a!==void 0?{browserFolder:a}:e?{cards:h??[]}:{}}function Ie(e,a,r,{folder:t=!1,browserFolder:f,recycleBin:B,inbox:h,home:C,tool:q,cards:d}={}){const y={browserFolder:f,recycleBin:B,inbox:h,home:C,tool:q,cards:d},v=o=>e.querySelector(o),T=v("[data-preview-stage]"),_=v("[data-preview-scene]"),L=v("[data-preview-tile]"),s=v("[data-preview-hint]"),m=[...e.querySelectorAll("[data-preview-swatch]")],i=v("[data-preview-favicon]"),b=v("[data-preview-favicon-image]"),c={...r},n=Q({position:0,id:"preview",name:c.name||void 0,link:c.link||void 0,...x(t,y)},void 0,z);n.tabIndex=-1,L.append(n);const U=n.querySelector(".cardName");function G(){return[n,...m].map(o=>o.firstElementChild).filter(o=>o!==null)}function R(){var w;(w=n.firstElementChild)==null||w.replaceWith(Z(c,t,y));for(const $ of m)$.replaceChildren(Z(c,t,y));t||n.setAttribute("href",c.link||"_blank"),s.hidden=t||!!(c.link||c.icon);const o=!!(c.icon&&c.link);i.hidden=!o,o?b.src=ae(c.link):b.removeAttribute("src")}function H(){const o=document.getElementById("desktop"),w=(o==null?void 0:o.clientWidth)||window.innerWidth||1,$=(o==null?void 0:o.clientHeight)||window.innerHeight||1,I=L.offsetWidth||1,D=L.offsetHeight||1;let k=(w-I)/2,S=($-D)/2;const A=a===null?null:o==null?void 0:o.querySelector(`.tile[id="${a}"]`);if(o&&A){const g=o.getBoundingClientRect(),N=A.getBoundingClientRect();k=N.left-g.left,S=N.top-g.top}_.style.width=`${w}px`,_.style.height=`${$}px`,L.style.left=`${k}px`,L.style.top=`${S}px`;const l=T.clientWidth,p=T.clientHeight,E=Math.min(Fe,p*Le/D),F=(g,N,te)=>{const Y=N*E;if(Y<=g)return(g-Y)/2;const oe=g/2-te*E;return Math.min(0,Math.max(g-Y,oe))},W=n.offsetWidth?n.offsetLeft:0,M=n.offsetHeight?n.offsetTop:0,j=n.offsetWidth||I,X=n.offsetHeight||D,O=F(l,w,k+W+j/2),ee=F(p,$,S+M+X/2);_.style.transform=`translate(${O}px, ${ee}px) scale(${E})`}R(),H();const u=typeof ResizeObserver>"u"?void 0:new ResizeObserver(()=>H());u==null||u.observe(T);const P=document.getElementById("desktop");return P&&(u==null||u.observe(P)),{update(o){const w=n.firstElementChild instanceof HTMLImageElement&&n.firstElementChild.dataset.defaultIcon!==void 0,$=o.link!==void 0&&o.link!==c.link||o.icon!==void 0&&o.icon!==c.icon||w&&o.color!==void 0&&o.color!==c.color;if(Object.assign(c,o),o.name!==void 0&&(U.textContent=o.name,H()),$){R();return}for(const I of G())o.iconScale!==void 0&&(I.style.objectFit=o.iconScale),o.color!==void 0&&(I.style.color=o.color)},dispose(){u==null||u.disconnect()}}}const ge={light:"#454545",dark:"#bcbcbc"};function Be(e,a,r){const t=a?"Folder":"Card",f=a?"":`
          <div class="cardEditorField field">
            <label class="label" for="url-${e}">URL</label>
            <input class="input" id="url-${e}" placeholder="https://www.example.com" type="text" spellcheck="false" autocomplete="off" aria-required="true" aria-describedby="urlHelp-${e}" />
            <p id="urlHelp-${e}" class="fieldHelp">Required. A missing protocol is supplied when the Card is saved.</p>
          </div>`;return`
    <form id="cardSettings-${e}" class="cardEditorSurface ${ke}" autocomplete="off">
      <div class="cardEditorBody">
        <section class="cardEditorFields" aria-labelledby="cardDetailsTitle-${e}">
          <header class="cardEditorSectionHeader">
            <h2 id="cardDetailsTitle-${e}">${t} details</h2>
            <p>Set the content shown on this ${t}.</p>
          </header>
          <div class="cardEditorField field">
            <label class="label" for="title-${e}">Title</label>
            <input class="input" id="title-${e}" placeholder="Example Title" type="text" spellcheck="false" autocomplete="off" aria-describedby="titleHelp-${e}" />
            <p id="titleHelp-${e}" class="fieldHelp">${a?"Label displayed below the icon. Leave it blank to keep the current name.":"Optional label displayed below the icon."}</p>
          </div>${f}
          <fieldset class="fieldset cardIconFieldset" aria-describedby="customIconHelp-${e}">
            <legend>Custom Icon</legend>
            <p id="customIconHelp-${e}" class="fieldHelp">Choose an Iconify icon or upload an image. A Custom Icon ${a?"replaces the default Folder icon; clear it to go back":"overrides the Site Favicon"}. Uploaded images stay in this browser only.</p>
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
            <p>${a?"This Folder":"This Card on its Tile"} over your Desktop background, with icon checks on light and dark.</p>
          </header>
          ${He(e)}
        </section>
      </div>
      <p id="cardEditorStatus-${e}" class="alert cardEditorStatus" role="status" aria-live="assertive" hidden></p>
      <div class="saveContainer">
        <button type="button" id="cardSettingsButton-${e}" class="btn">Save</button>
        <button type="button" class="btn" data-variant="outline" data-action="cancel">Cancel</button>
      </div>
    </form>
  `}function Te(e,a,r){const t=(e.getDesktopCards(a.desktopId)??[]).map(f=>f.position);return Se(r,t,e.getLayout().slotCount)}async function Ae(e,a,r,t,f,B={}){const h=B.location??{desktopId:e.getCurrentDesktopId(),folderId:null},C=t!==void 0&&ne(t),q=t==null?void 0:t.browserFolder,d=a==="New"?crypto.randomUUID():(t==null?void 0:t.id)??crypto.randomUUID(),y=a==="New"?ie(h,r):d;if(!await ce(y))return;const v={name:t==null?void 0:t.name,link:t==null?void 0:t.link,icon:t==null?void 0:t.icon,iconScale:t==null?void 0:t.iconScale,color:t==null?void 0:t.color};let T=()=>{};const L=C?"Edit Folder":a==="New"?"New Shortcut":"Edit Shortcut",s=new window.WinBox({id:`winbox-${y}`,title:L,x:"center",y:"center",width:"90%",minwidth:"500",maxwidth:"760",height:"85%",maxheight:"640",class:[le,"no-min","no-max","no-full"],onclose(){T(),re(y)}});de(y,s),se(s),s.body.insertAdjacentHTML("beforeend",Be(d,C,t!==void 0&&ue(t))),Ee(s.body),s.body.onmousedown=l=>{l.stopPropagation()},pe(s);const m=document.getElementById(`title-${d}`),i=document.getElementById(`url-${d}`),b=document.getElementById(`icon-${d}`),c=document.getElementById(`iconScale-${d}`),n=document.getElementById(`color-${d}`),U=document.getElementById(`cardSettingsButton-${d}`),G=s.body.querySelector(".previewSection"),R=s.body.querySelector('[data-action="change-icon"]'),H=s.body.querySelector('[data-action="upload-icon"]'),u=s.body.querySelector("[data-icon-file]"),P=s.body.querySelector('[data-action="pick-color"]'),o=s.body.querySelector('[data-action="cancel"]'),w=document.getElementById(`cardEditorStatus-${d}`);m.focus(),m.value=v.name||"",i&&(i.value=v.link||""),b.value=v.icon||"",c.value=v.iconScale||"contain";const I=ve({icon:v.icon}).kind==="iconify"?"#000000":ge[fe(e.getSettings().uiMode)];n.value=v.color||(C?V:I);const D=()=>h.folderId===null&&h.desktopId===e.getCurrentDesktopId(),k=Ie(G,D()?r:null,{name:m.value,link:(i==null?void 0:i.value)??"",icon:b.value,iconScale:c.value,color:n.value},{folder:C,browserFolder:q,recycleBin:t==null?void 0:t.recycleBin,inbox:t==null?void 0:t.inbox,home:t==null?void 0:t.home,tool:t&&he(t),cards:t==null?void 0:t.cards});T=()=>k.dispose();function S(l){w.textContent=l,w.hidden=l===""}m.addEventListener("input",()=>{k.update({name:m.value})}),i==null||i.addEventListener("input",()=>{i.value.trim()&&i.hasAttribute("aria-invalid")&&(i.removeAttribute("aria-invalid"),S("")),k.update({link:i.value})}),b.addEventListener("input",()=>{k.update({icon:b.value})}),c.addEventListener("input",()=>{k.update({iconScale:c.value})}),n.addEventListener("input",()=>{k.update({color:n.value})});const A=window.EyeDropper;A&&(P.hidden=!1,P.addEventListener("click",l=>{l.preventDefault(),new A().open().then(({sRGBHex:p})=>{n.value=p,n.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{})})),R.addEventListener("click",l=>{l.preventDefault(),me(async()=>{const{openIconBrowser:p}=await import("./iconBrowser-DYoaHDkf.js");return{openIconBrowser:p}},__vite__mapDeps([0,1,2]),import.meta.url).then(({openIconBrowser:p})=>p(d,b,n))}),H.addEventListener("click",l=>{l.preventDefault(),u.click()}),u.addEventListener("change",()=>{var p;const l=(p=u.files)==null?void 0:p[0];u.value="",l&&(H.disabled=!0,S(""),be().add(l,"icon").then(E=>{b.value=we(E.id),b.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{S("That image could not be read. Try a PNG, JPEG, WebP, GIF, or SVG.")}).finally(()=>{H.disabled=!1}))}),o.addEventListener("click",l=>{l.preventDefault(),J(y)}),U.addEventListener("click",l=>{if(l.preventDefault(),i&&!i.value.trim()){i.setAttribute("aria-invalid","true"),S("Enter a URL to save this Card."),i.focus();return}try{const p=$e({position:r,id:d,name:m.value,link:(i==null?void 0:i.value.trim())??"",icon:b.value,iconScale:c.value,color:n.value});if(a==="New"){const E=h.folderId===null?Te(e,h,r):r;if(E===null){S("No free Tile on this Desktop.");return}const F={...p,position:E};f?f.execute(()=>K(e,F,h)):D()?e.addCard(F):K(e,F,h)}else{const{name:E,link:F,icon:W,iconScale:M,color:j}=p,X=C?{name:m.value.trim()?m.value:t.name,icon:W,iconScale:M,color:n.value===V?void 0:n.value}:{name:E,link:F,icon:W,iconScale:M,color:j},O=()=>ye(e,d,X,h.desktopId);f?f.execute(O):O()}J(y)}catch{S(`${C?"Folder":"Card"} could not be saved. Check the fields and try again.`)}})}export{Ae as openCardEditor};
