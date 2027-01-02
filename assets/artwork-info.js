/* Shared artwork labels, sourced from the exhibition's latest catalogue. */
(() => {
  const catalog=window.ARTWORK_CATALOG||{};
  const key=id=>String(Number(id)).padStart(3,'0');
  const get=id=>catalog[key(id)]||{id:key(id),title:'作品资料待补充',artist:'',material:'',dimensions:'',year:'',hall:'',entries:[],images:[]};
  const title=id=>get(id).title;
  const brief=id=>{const r=get(id);return [r.artist,r.title].filter(Boolean).join(' · ')};
  const line=id=>{const r=get(id);return [r.material,r.dimensions,r.year].filter(Boolean).join(' · ')};
  const add=(parent,tag,cls,value)=>{let el=document.createElement(tag);if(cls)el.className=cls;el.textContent=value;parent.append(el);return el};
  function render(parent,id,extra=''){
    const r=get(id);parent.replaceChildren();
    add(parent,'p','artwork-kicker','O '+r.id+(r.hall?'  /  '+r.hall+' 展厅':'')+(extra?'  /  '+extra:''));
    if(!r.entries.length){add(parent,'h3','artwork-title',r.title);return}
    r.entries.forEach((e,i)=>{
      const block=document.createElement('section');block.className='artwork-entry';
      add(block,'h3','artwork-title',e.title);add(block,'p','artwork-artist',e.artist);
      const dl=document.createElement('dl');dl.className='artwork-fields';
      [['材质 / 媒介',e.material],['尺寸',e.dimensions],['年代',e.year]].forEach(([label,v])=>{add(dl,'dt','',label);add(dl,'dd','',v||'待补充')});
      block.append(dl);parent.append(block);
    })
  }
  window.ArtworkInfo={catalog,get,key,title,brief,line,render};
})();
