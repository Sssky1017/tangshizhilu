// Index remains available even on hardware without WebGL; scene markers use the same parent dialog.
(() => {
  const hall=new URLSearchParams(location.search).get('hall')||'A1';
  const items=Object.values(ArtworkInfo.catalog).filter(r=>r.hall===hall);
  const dialog=document.createElement('dialog');dialog.className='walk-index';dialog.setAttribute('aria-label','展厅作品索引');
  dialog.innerHTML='<div class="walk-index-head"><h2></h2><button type="button" class="walk-index-close">关闭 ×</button></div><label><input type="search" placeholder="搜索编号、作品名或作者" aria-label="搜索展厅作品"></label><ul></ul><p class="walk-index-empty" hidden>暂无匹配的作品</p>';
  dialog.querySelector('h2').textContent=hall==='FOYER'?'全展作品索引':hall+' 展厅 · 作品索引';
  document.body.append(dialog);
  const list=dialog.querySelector('ul'),empty=dialog.querySelector('.walk-index-empty');
  const source=hall==='FOYER'?Object.values(ArtworkInfo.catalog):items;
  for(const r of source){
    const li=document.createElement('li'),b=document.createElement('button'),small=document.createElement('small');b.type='button';
    b.textContent='O '+r.id+' · '+r.title;small.textContent=r.artist+' · '+r.year;b.append(small);li.append(b);list.append(li);
    b.onclick=()=>{dialog.close();parent.postMessage({type:'open-artwork',id:String(Number(r.id))},location.origin)};
  }
  if(!source.length)empty.hidden=false;
  dialog.querySelector('input').oninput=e=>{const q=e.target.value.toLowerCase().trim();let n=0;for(const li of list.children){li.hidden=!li.textContent.toLowerCase().includes(q);if(!li.hidden)n++}empty.hidden=Boolean(n)};
  document.querySelectorAll('.art-index-open').forEach(b=>b.onclick=()=>{if(document.pointerLockElement)document.exitPointerLock();if(!dialog.open)dialog.showModal()});
  dialog.querySelector('.walk-index-close').onclick=()=>dialog.close();
})();
