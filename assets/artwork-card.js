/* One centred, reversible artwork card for the plan, 3D and gallery. */
(() => {
  function mount(stage) {
    stage.classList.add('artwork-card-stage');
    stage.innerHTML='<div class="exhibit-card" tabindex="0" role="button" aria-label="翻转查看作品展签" aria-pressed="false"><div class="exhibit-face exhibit-front"><img alt=""><div class="exhibit-missing" hidden><span>作品图像</span><small></small></div></div><div class="exhibit-face exhibit-back" aria-hidden="true"><div class="exhibit-label"></div></div></div><button type="button" class="exhibit-flip">查看作品展签 ↻</button>';
    const card=stage.querySelector('.exhibit-card'),front=stage.querySelector('.exhibit-front'),back=stage.querySelector('.exhibit-back'),img=stage.querySelector('img'),missing=stage.querySelector('.exhibit-missing'),label=stage.querySelector('.exhibit-label'),hint=stage.querySelector('.exhibit-flip');
    let flipped=false,scale=1,aspect=1.4,entry=null;
    function apply(){
      card.classList.toggle('is-flipped',flipped);card.style.setProperty('--artwork-scale',scale);
      card.setAttribute('aria-pressed',String(flipped));card.setAttribute('aria-label',flipped?'翻转查看作品照片':'翻转查看作品展签');
      front.setAttribute('aria-hidden',String(flipped));back.setAttribute('aria-hidden',String(!flipped));
      hint.textContent=flipped?'返回作品图像 ↻':'查看作品展签 ↻';
    }
    function fit(){
      if(!stage.clientWidth||!stage.clientHeight)return;
      const maxW=Math.min(940,stage.clientWidth-16),maxH=Math.min(690,stage.clientHeight-75);
      const r=Math.max(.2,Math.min(8,aspect));
      const intrinsic=img.naturalWidth&&!img.hidden?img.naturalWidth:760;
      let w=Math.min(maxW,maxH*r,intrinsic),h=w/r;
      w=Math.max(w,Math.min(340,maxW));h=Math.max(h,Math.min(320,maxH));
      w=Math.min(w,maxW);h=Math.min(h,maxH);
      card.style.width=w+'px';card.style.height=h+'px';hint.style.top=((stage.clientHeight+h)/2+12)+'px';hint.style.bottom='auto';
    }
    function flip(){if(!entry)return;flipped=!flipped;scale=1;apply();if(flipped)back.scrollTop=0}
    function imageMissing(message){img.hidden=true;missing.hidden=false;missing.querySelector('small').textContent=message;flipped=true;scale=1;apply();fit()}
    function show({id,src,alt,extra='',ratio=1.4,fallback=''}){
      entry=ArtworkInfo.get(id);scale=1;flipped=!src;aspect=ratio||1.4;
      ArtworkInfo.render(label,id,extra);back.scrollTop=0;
      img.onload=null;img.onerror=null;img.removeAttribute('src');img.alt=alt||entry.title;img.hidden=!src;
      missing.hidden=Boolean(src);missing.querySelector('small').textContent=entry.imageStatus||'待补充';
      if(src){
        img.onload=()=>{if(img.naturalWidth&&img.naturalHeight){aspect=img.naturalWidth/img.naturalHeight;fit()}};
        img.onerror=()=>{if(fallback&&img.getAttribute('src')!==fallback){img.src=fallback;return}imageMissing('图像暂时无法加载')};
        img.src=src;
      }
      fit();apply();
    }
    card.onclick=e=>{e.stopPropagation();if(window.getSelection()?.toString())return;flip()};
    card.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();e.stopPropagation();flip()}};
    hint.onclick=e=>{e.stopPropagation();flip()};
    new ResizeObserver(fit).observe(stage);
    const zoom=f=>{if(!flipped&&!img.hidden){scale=Math.min(3,Math.max(.5,scale*f));apply()}};
    function reset(){scale=1;apply()}
    function clear(){entry=null;img.onload=null;img.onerror=null;img.removeAttribute('src');flipped=false;scale=1;apply()}
    return {show,fit,flip,zoom,reset,clear,get flipped(){return flipped}};
  }
  window.ArtworkCard={mount};
})();
