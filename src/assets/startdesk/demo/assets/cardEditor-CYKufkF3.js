const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./iconBrowser-4nPLMNdZ.js","./index-CUEKrkxM.js","./index-BXjct44v.css"])))=>i.map(i=>d[i]);
import{M as ee,N as te,O as ce,P as le,E as re,Q as de,r as se,n as ue,a as pe,m as ve,p as fe,U as he,V as me,X as K,I as we,_ as be,x as ye,Y as ke,c as Z,Z as Q,$ as Se,W as Ee,u as Ce,C as ge,a0 as $e,i as Te}from"./index-CUEKrkxM.js";import{e as Le}from"./styledSelect-B0dU4NQw.js";function J(e){return e&&!e.match(/^(?:f|ht)tps?:\/\//i)?`http://${e}`:e}function He(e){const o={position:e.position,id:e.id};return e.name&&(o.name=e.name),e.link&&(o.link=J(e.link)),e.icon&&(o.icon=e.icon),e.iconScale!=="contain"&&(o.iconScale=e.iconScale),e.color!=="#000000"&&(o.color=e.color),o}const Pe=3,Ie=.7;function Be(e){return`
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
  `}function z(e,o,i){return ee({position:0,id:"preview",icon:e.icon||void 0,color:e.color||void 0,link:e.link||void 0,iconScale:e.iconScale!=="contain"?e.iconScale:void 0,...oe(o,i)},void 0,te).firstElementChild}function oe(e,{browserFolder:o,recycleBin:i,inbox:t,home:u,tool:m,cards:p}){return m!==void 0?{[m]:!0}:u?{home:!0}:i?{recycleBin:!0}:t?{inbox:!0}:o!==void 0?{browserFolder:o}:e?{cards:p??[]}:{}}function De(e,o,i,{folder:t=!1,browserFolder:u,recycleBin:m,inbox:p,home:I,tool:_,cards:Y}={}){const d={browserFolder:u,recycleBin:m,inbox:p,home:I,tool:_,cards:Y},v=n=>e.querySelector(n),S=v("[data-preview-stage]"),B=v("[data-preview-scene]"),D=v("[data-preview-tile]"),j=v("[data-preview-hint]"),s=[...e.querySelectorAll("[data-preview-swatch]")],w=v("[data-preview-favicon]"),c=v("[data-preview-favicon-image]"),l={...i},r=ee({position:0,id:"preview",name:l.name||void 0,link:l.link||void 0,...oe(t,d)},void 0,te);r.tabIndex=-1,D.append(r);const b=r.querySelector(".cardName");function G(){return[r,...s].map(n=>n.firstElementChild).filter(n=>n!==null)}function O(){var y;(y=r.firstElementChild)==null||y.replaceWith(z(l,t,d));for(const g of s)g.replaceChildren(z(l,t,d));t||r.setAttribute("href",l.link||"_blank"),j.hidden=t||!!(l.link||l.icon);const n=l.icon?ce(l.link):"",E=n!=="";w.hidden=!E,E?c.src=n:c.removeAttribute("src")}function M(){const n=document.getElementById("desktop"),E=(n==null?void 0:n.clientWidth)||window.innerWidth||1,y=(n==null?void 0:n.clientHeight)||window.innerHeight||1,g=D.offsetWidth||1,W=D.offsetHeight||1;let F=(E-g)/2,k=(y-W)/2;const A=o===null?null:n==null?void 0:n.querySelector(`.tile[id="${o}"]`);if(n&&A){const C=n.getBoundingClientRect(),P=A.getBoundingClientRect();F=P.left-C.left,k=P.top-C.top}B.style.width=`${E}px`,B.style.height=`${y}px`,D.style.left=`${F}px`,D.style.top=`${k}px`;const $=S.clientWidth,U=S.clientHeight,N=Math.min(Pe,U*Ie/W),a=(C,P,ae)=>{const V=P*N;if(V<=C)return(C-V)/2;const ie=C/2-ae*N;return Math.min(0,Math.max(C-V,ie))},h=r.offsetWidth?r.offsetLeft:0,T=r.offsetHeight?r.offsetTop:0,H=r.offsetWidth||g,R=r.offsetHeight||W,q=a($,E,F+h+H/2),X=a(U,y,k+T+R/2);B.style.transform=`translate(${q}px, ${X}px) scale(${N})`}O(),M();const f=typeof ResizeObserver>"u"?void 0:new ResizeObserver(()=>M());f==null||f.observe(S);const L=document.getElementById("desktop");return L&&(f==null||f.observe(L)),{update(n){const E=r.firstElementChild instanceof HTMLImageElement&&r.firstElementChild.dataset.defaultIcon!==void 0,y=n.link!==void 0&&n.link!==l.link||n.icon!==void 0&&n.icon!==l.icon||E&&n.color!==void 0&&n.color!==l.color;if(Object.assign(l,n),n.name!==void 0&&(b.textContent=n.name,M()),y){O();return}for(const g of G())n.iconScale!==void 0&&(g.style.objectFit=n.iconScale),n.color!==void 0&&(g.style.color=n.color)},dispose(){f==null||f.disconnect()}}}const Fe={bbc:"BBC",chatgpt:"ChatGPT",cnn:"CNN",deviantart:"DeviantArt",duckduckgo:"DuckDuckGo",ebay:"eBay",espn:"ESPN",github:"GitHub",gitlab:"GitLab",imdb:"IMDb",linkedin:"LinkedIn",nytimes:"New York Times",paypal:"PayPal",soundcloud:"SoundCloud",stackoverflow:"Stack Overflow",tiktok:"TikTok",whatsapp:"WhatsApp",wordpress:"WordPress",youtube:"YouTube"},Ae={"calendar.google.com":"Google Calendar","docs.google.com":"Google Docs","drive.google.com":"Google Drive","mail.google.com":"Gmail","music.youtube.com":"YouTube Music","news.google.com":"Google News","news.ycombinator.com":"Hacker News","photos.google.com":"Google Photos"};function ne(e){let o;try{o=new URL(J(e.trim())).hostname.replace(/^www\./,"")}catch{return""}const i=o.split(".");return i.length<2||i.some(t=>t==="")?"":o}function x(e){const o=e.trim(),i=J(o);return i===o||ne(o)!==""||/^localhost(?![^:/])/i.test(o)?i:""}function Ne(e){const o=ne(e);if(o==="")return"";const i=o.split("."),t=Ae[o];if(t!==void 0)return t;if(/^[\d.]+$/.test(o)||o.includes("xn--"))return o;const u=i.length>2&&/\.(ac|co|com|edu|go|gov|ne|net|or|org)\.[a-z]{2}$/.test(o),m=i.at(u?-3:-2);return Fe[m]??m.charAt(0).toUpperCase()+m.slice(1)}const _e={light:"#454545",dark:"#bcbcbc"},Me=300;function We(e,o,i,t){const u=i?"Folder":"shortcut",m=o?"Label displayed below the icon. Leave it blank to keep the current name.":t?"Optional label displayed below the icon. Filled in from the URL until you change it.":"Optional label displayed below the icon.",p=o?"":`
          <div class="cardEditorField field">
            <label class="label" for="url-${e}">URL</label>
            <input class="input" id="url-${e}" placeholder="example.com" type="text" spellcheck="false" autocomplete="off" aria-required="true" aria-describedby="urlHelp-${e}" />
            <p id="urlHelp-${e}" class="fieldHelp">Required. Type a site's address or paste a link.</p>
          </div>`;return`
    <form id="cardSettings-${e}" class="cardEditorSurface ${ge}" autocomplete="off">
      <div class="cardEditorBody">
        <section class="cardEditorFields" aria-labelledby="cardDetailsTitle-${e}">
          <header class="cardEditorSectionHeader">
            <h2 id="cardDetailsTitle-${e}">${i?"Folder":"Shortcut"} details</h2>
            <p>Set the content shown on this ${u}.</p>
          </header>${p}
          <div class="cardEditorField field">
            <label class="label" for="title-${e}">Title</label>
            <input class="input" id="title-${e}" placeholder="Example Title" type="text" spellcheck="false" autocomplete="off" aria-describedby="titleHelp-${e}" />
            <p id="titleHelp-${e}" class="fieldHelp">${m}</p>
          </div>
          <fieldset class="fieldset cardIconFieldset" aria-describedby="customIconHelp-${e}">
            <legend>Custom Icon</legend>
            <p id="customIconHelp-${e}" class="fieldHelp">Choose an Iconify icon or upload an image. A Custom Icon ${o?`replaces the default ${i?"Folder ":""}icon; clear it to go back`:"overrides the Site Favicon"}. Uploaded images stay in this browser only.</p>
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
              <p id="iconColorHelp-${e}" class="fieldHelp">${i?"Applies to Iconify icons, and tints the default Folder icon.":o?"Applies to Iconify icons only.":"Applies to Iconify icons only. The preview keeps the Site Favicon in view to sample from."}</p>
            </div>
          </fieldset>
        </section>
        <section class="previewSection" aria-labelledby="cardPreviewTitle-${e}">
          <header class="cardEditorSectionHeader">
            <h2 id="cardPreviewTitle-${e}">Preview</h2>
            <p>${i?"This Folder":"This shortcut on its Tile"} over your Desktop background, with icon checks on light and dark.</p>
          </header>
          ${Be(e)}
        </section>
      </div>
      <p id="cardEditorStatus-${e}" class="alert cardEditorStatus" role="status" aria-live="assertive" hidden></p>
      <div class="saveContainer">
        <button type="button" id="cardSettingsButton-${e}" class="btn">Save</button>
        <button type="button" class="btn" data-variant="outline" data-action="cancel">Cancel</button>
      </div>
    </form>
  `}function Ue(e,o,i){const t=(e.getDesktopCards(o.desktopId)??[]).map(u=>u.position);return $e(i,t,e.getLayout().slotCount)}async function Re(e,o,i,t,u,m={}){const p=m.location??{desktopId:e.getCurrentDesktopId(),folderId:null},I=t!==void 0&&le(t),_=t!==void 0&&re(t),Y=t==null?void 0:t.browserFolder,d=o==="New"?crypto.randomUUID():(t==null?void 0:t.id)??crypto.randomUUID(),v=o==="New"?de(p,i):d;if(!await se(v))return;const S={name:t==null?void 0:t.name,link:t==null?void 0:t.link,icon:t==null?void 0:t.icon,iconScale:t==null?void 0:t.iconScale,color:t==null?void 0:t.color};let B=()=>{};const j=_?"Edit Folder":o==="New"?"New Shortcut":"Edit Shortcut",s=ue({id:`winbox-${v}`,title:j,x:"center",y:"center",width:"90%",minwidth:"500",maxwidth:"760",height:"85%",maxheight:"640",class:[Ee,"no-min","no-max","no-full"],onclose(){B(),Ce(v),Z(Te(d))}});pe(v,s),ve(s),s.body.insertAdjacentHTML("beforeend",We(d,I,_,o==="New")),Le(s.body),s.body.onmousedown=a=>{a.stopPropagation()},fe(s);const w=document.getElementById(`title-${d}`),c=document.getElementById(`url-${d}`),l=document.getElementById(`icon-${d}`),r=document.getElementById(`iconScale-${d}`),b=document.getElementById(`color-${d}`),G=document.getElementById(`cardSettingsButton-${d}`),O=s.body.querySelector(".previewSection"),M=s.body.querySelector('[data-action="change-icon"]'),f=s.body.querySelector('[data-action="upload-icon"]'),L=s.body.querySelector("[data-icon-file]"),n=s.body.querySelector('[data-action="pick-color"]'),E=s.body.querySelector('[data-action="cancel"]'),y=document.getElementById(`cardEditorStatus-${d}`);(o==="New"&&c?c:w).focus(),w.value=S.name||"",c&&(c.value=S.link||""),l.value=S.icon||"",r.value=S.iconScale||"contain";const W=he({icon:S.icon}).kind==="iconify"?"#000000":_e[me(e.getSettings().uiMode)];b.value=S.color||(I?K():W);const F=()=>p.folderId===null&&p.desktopId===e.getCurrentDesktopId(),k=De(O,F()?i:null,{name:w.value,link:x((c==null?void 0:c.value)??""),icon:l.value,iconScale:r.value,color:b.value},{folder:I,browserFolder:Y,recycleBin:t==null?void 0:t.recycleBin,inbox:t==null?void 0:t.inbox,home:t==null?void 0:t.home,tool:t&&we(t),cards:t==null?void 0:t.cards});let A;B=()=>{window.clearTimeout(A),k.dispose()};function $(a){y.textContent=a,y.hidden=a===""}let U=o==="New";w.addEventListener("input",()=>{U=!1,k.update({name:w.value})}),c==null||c.addEventListener("input",()=>{c.value.trim()&&c.hasAttribute("aria-invalid")&&(c.removeAttribute("aria-invalid"),$("")),U&&(w.value=Ne(c.value)),k.update({name:w.value}),window.clearTimeout(A);const a=x(c.value);A=window.setTimeout(()=>k.update({link:a}),a?Me:0)}),l.addEventListener("input",()=>{k.update({icon:l.value})}),r.addEventListener("input",()=>{k.update({iconScale:r.value})}),b.addEventListener("input",()=>{k.update({color:b.value})});const N=window.EyeDropper;N&&(n.hidden=!1,n.addEventListener("click",a=>{a.preventDefault(),new N().open().then(({sRGBHex:h})=>{b.value=h,b.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{})})),M.addEventListener("click",a=>{a.preventDefault(),be(async()=>{const{openIconBrowser:h}=await import("./iconBrowser-4nPLMNdZ.js");return{openIconBrowser:h}},__vite__mapDeps([0,1,2]),import.meta.url).then(({openIconBrowser:h})=>h(d,l,b))}),f.addEventListener("click",a=>{a.preventDefault(),L.click()}),L.addEventListener("change",()=>{var h;const a=(h=L.files)==null?void 0:h[0];L.value="",a&&(f.disabled=!0,$(""),ye().add(a,"icon").then(T=>{l.value=ke(T.id),l.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{$("That image could not be read. Try a PNG, JPEG, WebP, GIF, or SVG.")}).finally(()=>{f.disabled=!1}))}),E.addEventListener("click",a=>{a.preventDefault(),Z(v)}),s.body.addEventListener("keydown",a=>{a.key==="Enter"&&!a.isComposing&&a.target instanceof HTMLInputElement&&a.target.type==="text"&&(a.preventDefault(),G.click())}),G.addEventListener("click",a=>{if(a.preventDefault(),c&&!c.value.trim()){c.setAttribute("aria-invalid","true"),$("Enter a URL to save this shortcut."),c.focus();return}try{const h=He({position:i,id:d,name:w.value,link:(c==null?void 0:c.value.trim())??"",icon:l.value,iconScale:r.value,color:b.value});if(o==="New"){const T=p.folderId===null?Ue(e,p,i):i;if(T===null){$("No free Tile on this Desktop.");return}const H={...h,position:T};u?u.execute(()=>Q(e,H,p)):F()?e.addCard(H):Q(e,H,p)}else{const{name:T,link:H,icon:R,iconScale:q,color:X}=h,C=I?{name:w.value.trim()?w.value:t.name,icon:R,iconScale:q,color:b.value===K()?void 0:b.value}:{name:T,link:H,icon:R,iconScale:q,color:X},P=()=>Se(e,d,C,p.desktopId);u?u.execute(P):P()}Z(v)}catch{$(`${_?"Folder":"Shortcut"} could not be saved. Check the fields and try again.`)}})}export{Re as openCardEditor};
