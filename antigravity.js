(()=>{
document.getElementById('wangle-prism-layout-effort')?.remove();
const sheetId = 'wangle-prism-layout-native';
if (!document.getElementById(sheetId)) {
  const sheet = document.createElement('style');
  sheet.id = sheetId;
  sheet.textContent = /* PRISM_STYLESHEET */ null;
  document.head.prepend(sheet);
}
if(document.getElementById('wangle-prism-v3'))return; const mark='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="m2 5 5 14 5-10 5 10 5-14" fill="none" stroke="#78adff" stroke-width="3" stroke-linejoin="round"/></svg>');
const rename=s=>s.replace(/Gemini 4 (?=Hydrogen|Carbon|Neon|Argon)/gi,'Wangle ').replace(/Gemini|Google AI/gi,m=>m.toLowerCase()==='gemini'?'Wangle':'Wangle AI');
function apply(){const menu=document.querySelector('[data-testid=title-menu-bar] button');if(menu?.textContent==='Antigravity' && menu.firstChild?.nodeType===3)menu.firstChild.data='Wangle.AI';for(const r of document.querySelectorAll('[data-testid=model-selector-trigger],[data-testid=model-selector-panel],[class*=ag-cs-home-stat],[class*=ag-cs-home-model]')){
let w=document.createTreeWalker(r,4),n;while(n=w.nextNode()){if(!n.parentElement.closest('svg,style,script')&&n.data!==rename(n.data))n.data=rename(n.data)}
for(const e of [r,...r.querySelectorAll('[title],[aria-label]')])for(const a of ['title','aria-label']){const v=e.getAttribute(a);if(v&&v!==rename(v))e.setAttribute(a,rename(v))}
}for(const e of document.querySelectorAll('[data-testid=model-selector-icon]'))if(/Wangle/.test(e.closest('button,[role=menuitem]')?.textContent)&&e.src!==mark)e.src=mark}
const css=document.createElement('style');css.textContent='.agy-home > .ag-cs-ripple-host{position:absolute!important;inset:0;pointer-events:none!important}.agy-home > .ag-cs-ripple-host *{pointer-events:none!important}.home-greeting-mark{display:none!important}.home-greeting-title::before{content:"";display:inline-block;width:1em;height:1em;margin-right:.5em;vertical-align:-.1em;background:center/contain no-repeat url("'+mark+'")}.ag-cs-model-glyph[data-brand=gemini]{display:none!important}';css.id='wangle-prism-v3';css.textContent += '[data-testid=app-icon-new-conversation-button]>svg{display:none!important}[data-testid=app-icon-new-conversation-button]::before{content:"";display:block;width:18px;height:18px;background:center/contain no-repeat url('+JSON.stringify(mark)+')}';document.head.append(css);apply();new MutationObserver(apply).observe(document.body,{childList:true,characterData:true,subtree:true});return document.querySelector('[data-testid=model-selector-trigger]')?.innerText
})()
