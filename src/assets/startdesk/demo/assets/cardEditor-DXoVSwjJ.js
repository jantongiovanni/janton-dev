const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./iconBrowser-fJqLBhe2.js","./index-CQGWaY4a.js"])))=>i.map(i=>d[i]);
import{aO as Q,b4 as z,b5 as oe,aY as ae,b6 as ne,r as ie,n as ce,u as le,q as re,s as de,X as se,t as ue,b7 as pe,b8 as ve,b9 as V,_ as fe,g as he,ba as me,C as J,bb as K,bc as be,F as we,bd as ye}from"./index-CQGWaY4a.js";import{e as ke}from"./styledSelect-B0dU4NQw.js";function Se(e){return e&&!e.match(/^(?:f|ht)tps?:\/\//i)?`http://${e}`:e}function Ee(e){const a={position:e.position,id:e.id};return e.name&&(a.name=e.name),e.link&&(a.link=Se(e.link)),e.icon&&(a.icon=e.icon),e.iconScale!=="contain"&&(a.iconScale=e.iconScale),e.color!=="#000000"&&(a.color=e.color),a}const Ce=3,$e=.7;function Fe(e){return`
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
  `}function Z(e,a,d){return Q({position:0,id:"preview",icon:e.icon||void 0,color:e.color||void 0,link:e.link||void 0,iconScale:e.iconScale!=="contain"?e.iconScale:void 0,...x(a,d)},void 0,z).firstElementChild}function x(e,{browserFolder:a,recycleBin:d,inbox:t,settings:f,cards:D}){return f?{settings:!0}:d?{recycleBin:!0}:t?{inbox:!0}:a!==void 0?{browserFolder:a}:e?{cards:D??[]}:{}}function ge(e,a,d,{folder:t=!1,browserFolder:f,recycleBin:D,inbox:m,settings:$,cards:q}={}){const r={browserFolder:f,recycleBin:D,inbox:m,settings:$,cards:q},p=o=>e.querySelector(o),b=p("[data-preview-stage]"),H=p("[data-preview-scene]"),I=p("[data-preview-tile]"),U=p("[data-preview-hint]"),s=[...e.querySelectorAll("[data-preview-swatch]")],w=p("[data-preview-favicon]"),i=p("[data-preview-favicon-image]"),n={...d},c=Q({position:0,id:"preview",name:n.name||void 0,link:n.link||void 0,...x(t,r)},void 0,z);c.tabIndex=-1,I.append(c);const h=c.querySelector(".cardName");function G(){return[c,...s].map(o=>o.firstElementChild).filter(o=>o!==null)}function _(){var y;(y=c.firstElementChild)==null||y.replaceWith(Z(n,t,r));for(const k of s)k.replaceChildren(Z(n,t,r));t||c.setAttribute("href",n.link||"_blank"),U.hidden=t||!!(n.link||n.icon);const o=!!(n.icon&&n.link);w.hidden=!o,o?i.src=oe(n.link):i.removeAttribute("src")}function P(){const o=document.getElementById("desktop"),y=(o==null?void 0:o.clientWidth)||window.innerWidth||1,k=(o==null?void 0:o.clientHeight)||window.innerHeight||1,B=I.offsetWidth||1,A=I.offsetHeight||1;let T=(y-B)/2,S=(k-A)/2;const E=a===null?null:o==null?void 0:o.querySelector(`.tile[id="${a}"]`);if(o&&E){const L=o.getBoundingClientRect(),N=E.getBoundingClientRect();T=N.left-L.left,S=N.top-L.top}H.style.width=`${y}px`,H.style.height=`${k}px`,I.style.left=`${T}px`,I.style.top=`${S}px`;const R=b.clientWidth,l=b.clientHeight,u=Math.min(Ce,l*$e/A),C=(L,N,ee)=>{const Y=N*u;if(Y<=L)return(L-Y)/2;const te=L/2-ee*u;return Math.min(0,Math.max(L-Y,te))},g=c.offsetWidth?c.offsetLeft:0,W=c.offsetHeight?c.offsetTop:0,M=c.offsetWidth||B,j=c.offsetHeight||A,X=C(R,y,T+g+M/2),O=C(l,k,S+W+j/2);H.style.transform=`translate(${X}px, ${O}px) scale(${u})`}_(),P();const v=typeof ResizeObserver>"u"?void 0:new ResizeObserver(()=>P());v==null||v.observe(b);const F=document.getElementById("desktop");return F&&(v==null||v.observe(F)),{update(o){const y=c.firstElementChild instanceof HTMLImageElement&&c.firstElementChild.dataset.defaultIcon!==void 0,k=o.link!==void 0&&o.link!==n.link||o.icon!==void 0&&o.icon!==n.icon||y&&o.color!==void 0&&o.color!==n.color;if(Object.assign(n,o),o.name!==void 0&&(h.textContent=o.name,P()),k){_();return}for(const B of G())o.iconScale!==void 0&&(B.style.objectFit=o.iconScale),o.color!==void 0&&(B.style.color=o.color)},dispose(){v==null||v.disconnect()}}}const Le={light:"#454545",dark:"#bcbcbc"};function He(e,a,d){const t=a?"Folder":"Card",f=a?"":`
          <div class="cardEditorField field">
            <label class="label" for="url-${e}">URL</label>
            <input class="input" id="url-${e}" placeholder="https://www.example.com" type="text" spellcheck="false" autocomplete="off" aria-required="true" aria-describedby="urlHelp-${e}" />
            <p id="urlHelp-${e}" class="fieldHelp">Required. A missing protocol is supplied when the Card is saved.</p>
          </div>`;return`
    <form id="cardSettings-${e}" class="cardEditorSurface ${we}" autocomplete="off">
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
              <p id="iconColorHelp-${e}" class="fieldHelp">${d?"Applies to Iconify icons, and tints the default Folder icon.":a?"Applies to Iconify icons only.":"Applies to Iconify icons only. The preview keeps the Site Favicon in view to sample from."}</p>
            </div>
          </fieldset>
        </section>
        <section class="previewSection" aria-labelledby="cardPreviewTitle-${e}">
          <header class="cardEditorSectionHeader">
            <h2 id="cardPreviewTitle-${e}">Preview</h2>
            <p>${a?"This Folder":"This Card on its Tile"} over your Desktop backdrop, with icon checks on light and dark.</p>
          </header>
          ${Fe(e)}
        </section>
      </div>
      <p id="cardEditorStatus-${e}" class="alert cardEditorStatus" role="status" aria-live="assertive" hidden></p>
      <div class="saveContainer">
        <button type="button" id="cardSettingsButton-${e}" class="btn">Save</button>
        <button type="button" class="btn" data-variant="outline" data-action="cancel">Cancel</button>
      </div>
    </form>
  `}function Ie(e,a,d){const t=(e.getDesktopCards(a.desktopId)??[]).map(f=>f.position);return ye(d,t,e.getLayout().slotCount)}async function De(e,a,d,t,f,D={}){const m=D.location??{desktopId:e.getCurrentDesktopId(),folderId:null},$=t!==void 0&&ae(t),q=t==null?void 0:t.browserFolder,r=a==="New"?crypto.randomUUID():(t==null?void 0:t.id)??crypto.randomUUID(),p=a==="New"?ne(m,d):r;if(!await ie(p))return;const b={name:t==null?void 0:t.name,link:t==null?void 0:t.link,icon:t==null?void 0:t.icon,iconScale:t==null?void 0:t.iconScale,color:t==null?void 0:t.color};let H=()=>{};const U=$?"Edit Folder":a==="New"?"New Shortcut":"Edit Shortcut",s=new window.WinBox({id:`winbox-${p}`,title:U,x:"center",y:"center",width:"90%",minwidth:"500",maxwidth:"760",height:"85%",maxheight:"640",class:[ce,"no-min","no-max","no-full"],onclose(){H(),le(p)}});re(p,s),de(s),s.body.insertAdjacentHTML("beforeend",He(r,$,t!==void 0&&se(t))),ke(s.body),s.body.onmousedown=l=>{l.stopPropagation()},ue(s);const w=document.getElementById(`title-${r}`),i=document.getElementById(`url-${r}`),n=document.getElementById(`icon-${r}`),c=document.getElementById(`iconScale-${r}`),h=document.getElementById(`color-${r}`),G=document.getElementById(`cardSettingsButton-${r}`),_=s.body.querySelector(".previewSection"),P=s.body.querySelector('[data-action="change-icon"]'),v=s.body.querySelector('[data-action="upload-icon"]'),F=s.body.querySelector("[data-icon-file]"),o=s.body.querySelector('[data-action="pick-color"]'),y=s.body.querySelector('[data-action="cancel"]'),k=document.getElementById(`cardEditorStatus-${r}`);w.focus(),w.value=b.name||"",i&&(i.value=b.link||""),n.value=b.icon||"",c.value=b.iconScale||"contain";const A=pe({icon:b.icon}).kind==="iconify"?"#000000":Le[ve(e.getSettings().uiMode)];h.value=b.color||($?V:A);const T=()=>m.folderId===null&&m.desktopId===e.getCurrentDesktopId(),S=ge(_,T()?d:null,{name:w.value,link:(i==null?void 0:i.value)??"",icon:n.value,iconScale:c.value,color:h.value},{folder:$,browserFolder:q,recycleBin:t==null?void 0:t.recycleBin,inbox:t==null?void 0:t.inbox,settings:t==null?void 0:t.settings,cards:t==null?void 0:t.cards});H=()=>S.dispose();function E(l){k.textContent=l,k.hidden=l===""}w.addEventListener("input",()=>{S.update({name:w.value})}),i==null||i.addEventListener("input",()=>{i.value.trim()&&i.hasAttribute("aria-invalid")&&(i.removeAttribute("aria-invalid"),E("")),S.update({link:i.value})}),n.addEventListener("input",()=>{S.update({icon:n.value})}),c.addEventListener("input",()=>{S.update({iconScale:c.value})}),h.addEventListener("input",()=>{S.update({color:h.value})});const R=window.EyeDropper;R&&(o.hidden=!1,o.addEventListener("click",l=>{l.preventDefault(),new R().open().then(({sRGBHex:u})=>{h.value=u,h.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{})})),P.addEventListener("click",l=>{l.preventDefault(),fe(async()=>{const{openIconBrowser:u}=await import("./iconBrowser-fJqLBhe2.js");return{openIconBrowser:u}},__vite__mapDeps([0,1]),import.meta.url).then(({openIconBrowser:u})=>u(r,n,h))}),v.addEventListener("click",l=>{l.preventDefault(),F.click()}),F.addEventListener("change",()=>{var u;const l=(u=F.files)==null?void 0:u[0];F.value="",l&&(v.disabled=!0,E(""),he().add(l,"icon").then(C=>{n.value=me(C.id),n.dispatchEvent(new Event("input",{bubbles:!0}))}).catch(()=>{E("That image could not be read. Try a PNG, JPEG, WebP, GIF, or SVG.")}).finally(()=>{v.disabled=!1}))}),y.addEventListener("click",l=>{l.preventDefault(),J(p)}),G.addEventListener("click",l=>{if(l.preventDefault(),i&&!i.value.trim()){i.setAttribute("aria-invalid","true"),E("Enter a URL to save this Card."),i.focus();return}try{const u=Ee({position:d,id:r,name:w.value,link:(i==null?void 0:i.value.trim())??"",icon:n.value,iconScale:c.value,color:h.value});if(a==="New"){const C=m.folderId===null?Ie(e,m,d):d;if(C===null){E("No free Tile on this Desktop.");return}const g={...u,position:C};f?f.execute(()=>K(e,g,m)):T()?e.addCard(g):K(e,g,m)}else{const{name:C,link:g,icon:W,iconScale:M,color:j}=u,X=$?{name:w.value.trim()?w.value:t.name,icon:W,iconScale:M,color:h.value===V?void 0:h.value}:{name:C,link:g,icon:W,iconScale:M,color:j},O=()=>be(e,r,X,m.desktopId);f?f.execute(O):O()}J(p)}catch{E(`${$?"Folder":"Card"} could not be saved. Check the fields and try again.`)}})}export{De as openCardEditor};
