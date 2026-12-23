'use strict';
// Keep native selects as the source of form values and change events; use an
// anchored, keyboard-operable list for predictable direction and scroll behavior.
let codeZarioOpenSelect=null;
let codeZarioSelectSerial=0;
function closeCodeZarioSelect(focus=false){
 const d=codeZarioOpenSelect;if(!d)return;
 codeZarioOpenSelect=null;
 d.menu.hidden=true;d.trigger.setAttribute('aria-expanded','false');
 if(focus&&d.trigger.isConnected)d.trigger.focus({preventScroll:true});
}
function enhanceCodeZarioSelects(root=document){
 for(const select of root.querySelectorAll('select')){
  if(select.dataset.codezarioNative){select.codeZarioSync?.();continue;}
  if(select.multiple||select.size>1||select.disabled)continue;
  const id='cz-select-'+(++codeZarioSelectSerial);
  const label=(select.labels?.[0]?.cloneNode(true));
  label?.querySelectorAll('select').forEach(el=>el.remove());
  const name=select.id==='theme'?'Appearance':label?.textContent.trim()||select.getAttribute('aria-label')||'Choose an option';
  const wrapper=document.createElement('div');wrapper.className='cz-select';wrapper.dataset.selectId=select.id||select.name||'';
  const trigger=document.createElement('button');trigger.type='button';trigger.className='cz-select-trigger';trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');trigger.setAttribute('aria-controls',id);
  const value=document.createElement('span');value.className='cz-select-value';
  const arrow=document.createElement('span');arrow.className='cz-chevron';arrow.setAttribute('aria-hidden','true');
  trigger.append(value,arrow);
  const menu=document.createElement('div');menu.className='cz-select-menu';menu.id=id;menu.setAttribute('role','listbox');menu.setAttribute('aria-label',name);menu.hidden=true;
  // Wrap only after reading the label, and keep the native field in its form.
  select.before(wrapper);wrapper.append(select,trigger,menu);select.dataset.codezarioNative='true';select.hidden=true;
  let options=[];
  const sync=()=>{
   const selected=select.options[select.selectedIndex];
   value.textContent=selected?.textContent||'Choose an option';
   trigger.setAttribute('aria-label',name+': '+value.textContent);
   trigger.disabled=select.disabled;
   for(const entry of options)entry.button.setAttribute('aria-selected',String(entry.option.index===select.selectedIndex));
  };
  select.codeZarioSync=sync;
  const choose=option=>{
   const before=select.selectedIndex;select.selectedIndex=option.index;sync();closeCodeZarioSelect(true);
   if(before!==select.selectedIndex){select.dispatchEvent(new Event('input',{bubbles:true}));select.dispatchEvent(new Event('change',{bubbles:true}));}
  };
  const draw=()=>{
   menu.replaceChildren();options=[];
   function add(option){
    const b=document.createElement('button');b.type='button';b.className='cz-select-option';b.setAttribute('role','option');b.tabIndex=-1;b.textContent=option.textContent;b.disabled=option.disabled||option.parentElement?.disabled===true;b.onclick=()=>choose(option);menu.append(b);options.push({option,button:b});
   }
   for(const child of select.children){
    if(child.tagName==='OPTGROUP'){const heading=document.createElement('div');heading.className='cz-select-group';heading.textContent=child.label;menu.append(heading);for(const option of child.children)if(option.tagName==='OPTION')add(option);}
    else if(child.tagName==='OPTION')add(child);
   }
   sync();
  };
  function focusOption(entry){
   if(!entry)return;entry.button.focus({preventScroll:true});
   const r=entry.button.getBoundingClientRect(),m=menu.getBoundingClientRect();
   if(r.top<m.top)menu.scrollTop-=m.top-r.top;
   else if(r.bottom>m.bottom)menu.scrollTop+=r.bottom-m.bottom;
  }
  const open=()=>{
   closeCodeZarioSelect();draw();
   const available=Math.max(40,Math.min(320,window.innerHeight-trigger.getBoundingClientRect().bottom-12));
   menu.style.maxHeight=available+'px';menu.hidden=false;trigger.setAttribute('aria-expanded','true');codeZarioOpenSelect={wrapper,menu,trigger};
   focusOption(options.find(entry=>entry.option.index===select.selectedIndex&&!entry.button.disabled)||options.find(entry=>!entry.button.disabled));
  };
  trigger.onclick=e=>{e.preventDefault();if(codeZarioOpenSelect?.wrapper===wrapper)closeCodeZarioSelect(true);else open();};
  trigger.onkeydown=e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(codeZarioOpenSelect?.wrapper!==wrapper)open();}else if(e.key==='Escape'&&codeZarioOpenSelect?.wrapper===wrapper){e.preventDefault();e.stopPropagation();closeCodeZarioSelect(true);}};
  menu.onkeydown=e=>{
   const entries=options.filter(entry=>!entry.button.disabled);if(!entries.length)return;
   let pos=entries.findIndex(entry=>entry.button===document.activeElement);
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeCodeZarioSelect(true);return;}
   if(e.key==='ArrowDown')pos=(pos+1+entries.length)%entries.length;
   else if(e.key==='ArrowUp')pos=(pos-1+entries.length)%entries.length;
   else if(e.key==='Home')pos=0;else if(e.key==='End')pos=entries.length-1;
   else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.key!==' '){const q=e.key.toLowerCase();const match=entries.findIndex((entry,i)=>i>pos&&entry.option.textContent.toLowerCase().startsWith(q));pos=match>=0?match:entries.findIndex(entry=>entry.option.textContent.toLowerCase().startsWith(q));if(pos<0)return;}
   else return;
   e.preventDefault();focusOption(entries[pos]);
  };
  wrapper.addEventListener('focusout',()=>setTimeout(()=>{if(codeZarioOpenSelect?.wrapper===wrapper&&!wrapper.contains(document.activeElement))closeCodeZarioSelect();},0));
  select.addEventListener('change',sync);
  select.closest('details')?.addEventListener('toggle',e=>{if(!e.currentTarget.open&&codeZarioOpenSelect?.wrapper===wrapper)closeCodeZarioSelect();});
  sync();
 }
}
document.addEventListener('pointerdown',e=>{if(codeZarioOpenSelect&&!codeZarioOpenSelect.wrapper.contains(e.target))closeCodeZarioSelect();},true);
document.addEventListener('scroll',e=>{if(codeZarioOpenSelect&&!codeZarioOpenSelect.menu.contains(e.target))closeCodeZarioSelect();},true);
window.addEventListener('resize',()=>closeCodeZarioSelect());
