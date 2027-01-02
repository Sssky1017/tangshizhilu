(() => {
  const home = document.createElement('section'); home.className='home-experience'; home.setAttribute('aria-label','唐诗之路展览首页');
  const asset = './assets/ink/';
  const chars = {qing:{n:'青',path:'M160 120 Q480 40 810 180 L230 320 Q610 330 790 420 L230 575 Q440 630 820 695 L200 810 Q520 880 860 950'},shan:{n:'山',path:'M190 150 Q230 420 120 660 Q350 910 490 550 Q570 250 790 170 Q830 510 700 850'},xing:{n:'行',path:'M570 70 Q680 90 790 280 Q800 560 550 820 L360 950 Q170 780 210 450 L280 80'},bu:{n:'不',path:'M120 220 Q410 40 870 165 Q400 360 180 690 Q500 470 820 750 L900 940'},jin:{n:'尽',path:'M200 100 Q530 15 840 280 L240 400 Q760 390 770 550 L170 730 Q600 680 840 910'}};
  function glyph(name,prefix=''){const d=chars[name],key=prefix+name,id='ink-mask-'+key;return `<div class="ink-glyph glyph-${key}" data-glyph="${key}" aria-hidden="true"><svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000"><path class="ink-sweep" pathLength="1" d="${d.path}"/><rect class="ink-complete" width="1000" height="1000" fill="white"/></mask></defs><image href="${asset+name}.webp" width="1000" height="1000" preserveAspectRatio="xMidYMid meet" mask="url(#${id})"/></svg></div>`}
  const hallData=window.HALL_GALLERY_DATA||{};
  const info=window.ArtworkInfo;
  const labelText=r=>[r.artist,r.title].filter(Boolean).join(" · ");
  const infoText=r=>[r.category,r.dimensions,r.year].filter(Boolean).join(" · ");
  const hallMeta={"A":{"num":"01","name":"灵表","sub":"A1 / A2","subtitle":"精神原乡的瓯江山水","theme":"精神与信仰","english":"SPIRIT & FAITH","quote":"心赏出石室山，表灵出江中孤屿","source":"","body":["立足中华文脉赓续溯源瓯江山水诗路文化，聚焦“历史文脉传承与现代社会发展的有机统一”，引出瓯江流域古老文化基因的当代转化发展主旨。","版块提取谢灵运山水诗中的空间坐标，重构“从自然地貌向审美客体”的视觉转换过程，以瓯江作为中国审美与自然哲学的视觉发源地，确立全展的视觉基调。"]},"B":{"num":"02","name":"妙物","sub":"B","subtitle":"造化物衍的瓯江山水","theme":"物质与技艺","english":"MATERIAL & CRAFT","quote":"妙物莫为赏，芳醑谁与伐","source":"","body":["历史经典产业中蕴含的深厚文化底蕴，是浙江文化的瑰宝。立足温州、丽水百工风物，聚焦文化遗产的“固本创新”，讲述瓯江文化传承发展中最物化、最具生活温度的篇章——物衍。","版块解构人、物与自然深度纠缠的地方造物系统，呈现文化遗产的活态生成与演化。","通过提取龙泉青瓷、青田石雕、黄杨木雕、瓯塑瓯窑等物料样本，建立从泥土烧制、物理雕刻到数字形态生成的非遗档案现体系，挖掘区域“历史经典产业+”典型案例，展现人与自然深度纠缠的地方造物智慧与非遗活化。"]},"C":{"num":"03","name":"洄沿","sub":"C1 / C2","subtitle":"经济人文的瓯江山水","theme":"经济与社会","english":"ECONOMY & SOCIETY","quote":"山行穷登顿，水涉尽洄沿","source":"《过始宁墅》","body":["立足区域经济社会发展中的人文经济发展，聚焦“文化+”创新，探索诠释“经世致用”思想对区域文化性格养成、经济社会模式发展的重要影响。","版块依托内陆古水路、古港和海丝之路航运数据等内容，绘制瓯江水运的实体流通网络图。","围绕“创新文化基因”，挖掘区域侨乡文化、海外浙商文化的创新因子，挖掘传统文化资源IP化实践，彰显水系作为瓯越经济社会大动脉的开放性，及其作为跨区域能量交换、海洋文明与社会拓扑网络的开放枢纽，展现区域文化与经济双向赋能。"]},"D":{"num":"04","name":"新阳","sub":"D","subtitle":"可游可居的瓯江山水","theme":"城市与生态","english":"CITY & ECOLOGY","quote":"初景革绪风，新阳改故阴。","source":"《登池上楼》","body":["立足历代山水诗中的瓯江意向，围绕新时代城市更新和历史文脉、人文地理、自然景观保护有机统一，展瓯江山水诗路“文化遗产”向当代“发展动能”转化的探索实践和城市日新。","版块汇集瓯江山水诗路的当代文旅与建筑案例，营造融合自然声景与实体空间设计的体验场域，将自然生态与当代都市网络折叠，聚焦“山水斗城”“千年商港 海丝名城”“秀山丽水活力城”等城市名片和区域标识，映射当代浙江文旅融合与未来生态人居的图景。"]}};
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cachedThumbs=new Set(["image1.jpeg","image10.png","image100.png","image101.jpeg","image102.jpeg","image103.png","image104.png","image105.jpeg","image106.png","image107.png","image108.png","image109.jpeg","image110.jpeg","image111.jpeg","image112.jpeg","image113.png","image30.jpeg","image63.jpeg","image131.png"]);
  const thumbSrc=r=>window.PREVIEW_PHOTOS?.[r.full]||(cachedThumbs.has(r.full)?'./assets/gallery-thumbs/'+r.full+'.jpg':'./assets/works-hq/'+r.full);
  const fullSrc=r=>window.PREVIEW_PHOTOS?.[r.full]||'./assets/works-hq/'+r.full;
  const hallCounts=k=>({works:new Set((hallData[k]||[]).map(r=>r.id)).size,photos:(hallData[k]||[]).filter(r=>r.full).length});
  const photo=k=>{const a=hallData[k][0],c=hallCounts(k);return `<figure class="ink-photo"><button type="button" data-hall-open="${k}" aria-label="打开 ${hallMeta[k].name}作品画廊"><img src="${thumbSrc(a)}" alt="${esc(a.artist+' '+a.title)}" decoding="async" ${k==='A'?'fetchpriority="high"':'loading="lazy"'}></button><button type="button" class="hall-photo-upper" data-hall-open="${k}" aria-label="进入${hallMeta[k].name}作品画廊">作品画廊 <i>＋</i></button><figcaption class="artwork-compact" title="${esc(labelText(a)+' · '+infoText(a))}"><span class="compact-title">${esc(labelText(a))}</span><span class="compact-meta">${esc(infoText(a))}</span></figcaption></figure>`};
  const letters=s=>`<div aria-hidden="true" class="ink-letter-column">${s.split('').map(c=>`<span>${c}</span>`).join('')}</div>`;
  const chapters=['A','B','C','D'];
  const nav=()=>`<nav class="chapter-nav" aria-label="展览章节"><button type="button" data-chapter-jump="opening"><span>00</span>开篇</button>${chapters.map(k=>`<button type="button" data-chapter-jump="${k}"><span>${hallMeta[k].num}</span>${hallMeta[k].name}</button>`).join('')}</nav>`;
  const chapterBlock=k=>{const m=hallMeta[k];return `<div class="chapter-heading"><p class="chapter-kicker"><span>${m.num} / 04</span><span>${m.sub} 展厅</span></p><h2>${m.name}</h2><p class="chapter-subtitle">${m.subtitle}</p><p class="chapter-theme">${m.theme}<small>${m.english}</small></p><button class="chapter-about" type="button" data-hall-intro="${k}">展厅介绍 <span>＋</span></button></div>`};
  const verse=k=>{const m=hallMeta[k];const q=m.quote.split('，');return `<div class="ink-caption chapter-verse"><p class="verse-lines">${esc(q[0])}<span class="verse-comma">，</span><br>${esc(q.slice(1).join('，'))}</p>${m.source?`<p class="verse-source">${m.source}</p>`:''}</div>`};
  const openingPhoto=(k,i)=>{const a=hallData[k][0];return `<figure class="cover-photo cover-photo-${i}" data-cover-photo="${i}"><img src="${thumbSrc(a)}" alt="${esc(a.artist+' '+a.title)}" decoding="async"><figcaption class="artwork-compact" title="${esc(labelText(a)+' · '+infoText(a))}"><span class="compact-title">${esc(labelText(a))}</span><span class="compact-meta">${esc(infoText(a))}</span></figcaption></figure>`};
  const opening=`<section class="ink-scene ink-cover" aria-label="总展开场" data-chapter="opening">
    <div class="ink-ghost"></div><div class="cover-title"><p>唐诗之路艺术展 · 第六回</p><h1>瓯江山水<br>诗路艺术展</h1><div class="cover-english">The Poetic Ou River<small>THE WAY TOWARD POETRY · VOL. 6</small></div><button class="guide-info-entry cover-overview" type="button" aria-haspopup="dialog">展览总览 <span aria-hidden="true">↗</span></button></div>
    <div class="cover-mark" aria-hidden="true">06<span>THE WAY<br>TOWARD POETRY</span></div>
    ${openingPhoto('D',0)}${openingPhoto('B',1)}${openingPhoto('C',2)}
    ${['qing','shan','xing','bu','jin'].map(n=>glyph(n,'cover-')).join('')}
    <div class="cover-meta"><div><strong>2027.01.18 — 02.20</strong></div><div><p>浙江展览馆 4、5、6 馆</p><small>杭州市拱墅区环城北路197号</small></div></div>
    <button type="button" class="cover-enter" data-cover-enter>开始探索 <span>↓</span></button>
  </section>`;
  home.innerHTML=`
  <header class="home-top"><div class="home-brand"><em>6</em><span>唐诗之路艺术展<small>THE WAY TOWARD POETRY</small></span></div>${nav()}<nav class="home-actions" aria-label="首页导航"><button class="home-info" type="button" aria-haspopup="dialog">展览总览</button><button class="home-mobile" type="button">手机版</button><button class="home-map" type="button">导览地图</button></nav></header>
  ${opening}
  <section class="ink-scene ink-hero" data-chapter="A" aria-label="灵表 · A 展厅"><div class="ink-ghost"></div><div class="ink-type">${chapterBlock('A')}</div>
  ${photo('A')}${glyph('qing')}${glyph('shan')}${letters('Endless')}
  ${verse('A')}</section>
  <section class="ink-scene ink-second" data-chapter="B" aria-label="妙物 · B 展厅"><div class="ink-ghost"></div><div class="ink-type">${chapterBlock('B')}</div>${photo('B')}${glyph('xing')}${verse('B')}</section>
  <section class="ink-scene ink-third" data-chapter="C" aria-label="洄沿 · C 展厅"><div class="ink-ghost"></div><div class="ink-type">${chapterBlock('C')}</div>${photo('C')}${glyph('bu')}${letters('River')}${verse('C')}</section>
  <section class="ink-scene ink-fourth" data-chapter="D" aria-label="新阳 · D 展厅"><div class="ink-ghost"></div><div class="ink-type">${chapterBlock('D')}</div>${photo('D')}${glyph('jin')}${verse('D')}</section>
  <section class="ink-info" id="ink-info"><h2>唐诗<br>之路<span>THE WAY TOWARD<br>POETRY VOL. 6</span></h2><div><p>青山行不尽——瓯江山水诗路艺术展</p><p class="info-place">2027.1.18 — 2.20<br>浙江展览馆 4、5、6 馆<br>杭州市拱墅区环城北路197号</p><div class="info-chapters">${chapters.map(k=>`<button type="button" data-hall-intro="${k}"><small>${hallMeta[k].num}</small><span>${hallMeta[k].name}</span><small>${hallMeta[k].theme}</small></button>`).join('')}</div><button class="home-map" type="button">进入数字导览地图</button></div></section>`;
  document.body.append(home);
  document.getElementById("home-boot")?.remove();
  const back=document.createElement('button');back.className='home-return';back.type='button';back.textContent='返回首页';back.hidden=true;document.body.append(back);
  const showMap=()=>{document.documentElement.dataset.view='map';home.classList.add('is-hidden');home.inert=true;back.hidden=false;back.focus()};
  home.querySelectorAll('.home-map,.home-mobile').forEach(b=>b.addEventListener('click',showMap));
  back.addEventListener('click',()=>{home.classList.remove('is-hidden');home.inert=false;document.documentElement.dataset.view='home';back.hidden=true;home.querySelector('.home-map').focus({preventScroll:true})});
  const gallery=document.createElement('dialog');gallery.className='hall-gallery';
  gallery.setAttribute('aria-label','展厅作品画廊');
  gallery.innerHTML=`
    <div class="hall-gallery-head"><div class="gallery-brand"><b>唐诗之路</b><small>THE WAY TOWARD POETRY / VOL. 6</small></div>
    <nav class="gallery-halls" aria-label="切换展厅">${'ABCD'.split('').map(k=>`<button type="button" data-hall-tab="${k}"><small>${hallMeta[k].num}</small> ${hallMeta[k].name}</button>`).join('')}</nav>
    <button type="button" class="gallery-close" aria-label="关闭画廊">关闭 <span aria-hidden="true">×</span></button></div>
    <div class="gallery-title"><div class="gallery-chapter-top"><p class="gallery-chapter-kicker"></p><h2></h2><p class="gallery-chapter-subtitle"></p></div><div class="gallery-title-right"><button type="button" class="gallery-about">展厅介绍 ＋</button><div class="gallery-count"></div></div></div>
    <div class="gallery-deck" tabindex="0" aria-label="横向滚动作品照片"></div>
    <div class="gallery-foot"><div class="gallery-hint">横向漫游 · 滚轮 / 滑动浏览</div><div class="gallery-progress"><i></i></div>
    <div class="gallery-controls"><button type="button" class="gallery-prev" aria-label="上一组作品">‹</button><button type="button" class="gallery-play">Ⅱ 暂停滚动</button><button type="button" class="gallery-next" aria-label="下一组作品">›</button></div></div>
    <section class="chapter-intro" aria-label="展厅介绍" hidden>
      <div class="intro-grid"><div class="intro-left"><div class="intro-kicker"></div><h2></h2><p class="intro-subtitle"></p><figure class="intro-art"><img alt=""><figcaption></figcaption></figure></div>
      <div class="intro-right"><div class="intro-theme"></div><blockquote><span></span><cite></cite></blockquote><div class="intro-body"></div><button class="intro-works" type="button">进入作品画廊 <span>＋</span></button></div></div></section>
    <div class="gallery-detail" hidden><button type="button" class="gallery-detail-close">返回作品画廊 ×</button><button type="button" class="gallery-detail-prev" aria-label="上一张作品">‹</button><div class="gallery-card-stage"></div><button type="button" class="gallery-detail-next" aria-label="下一张作品">›</button></div>`;
  document.body.append(gallery);
  const galleryCard=ArtworkCard.mount(gallery.querySelector('.gallery-card-stage'));
  const deck=gallery.querySelector('.gallery-deck'),play=gallery.querySelector('.gallery-play'),progress=gallery.querySelector('.gallery-progress i'),detail=gallery.querySelector('.gallery-detail'),intro=gallery.querySelector('.chapter-intro');
  let currentHall='A',currentItems=[],deckPlaying=false,deckRAF=0,deckClock=0,deckPos=0,firstSet=null,detailIndex=0,detailWasPlaying=false;
  let sourceButton=null,savedHomeY=0,savedHomePlay=false,openingAnimation=null;
  const deckCycle=()=>firstSet?.getBoundingClientRect().width||0;
  function galleryLabel(){play.textContent=deckPlaying?'Ⅱ 暂停滚动':'▶ 继续滚动';play.setAttribute('aria-label',deckPlaying?'暂停作品滚动':'继续作品滚动')}
  function galleryPause(){deckPlaying=false;cancelAnimationFrame(deckRAF);deckRAF=0;galleryLabel()}
  function tickDeck(now){
    deckRAF=0;if(!gallery.open||!deckPlaying||!detail.hidden||!intro.hidden||document.hidden)return;
    const dt=Math.min(.12,Math.max(0,(now-deckClock)/1000));deckClock=now;
    const cycle=deckCycle();if(cycle>0){
      if(Math.abs(deck.scrollLeft-deckPos)>3)deckPos=deck.scrollLeft;
      deckPos+=dt*28; if(deckPos>=cycle)deckPos-=cycle;
      deck.scrollLeft=deckPos;progress.style.transform=`scaleX(${Math.max(.02,deckPos/cycle)})`;
    }deckRAF=requestAnimationFrame(tickDeck);
  }
  function galleryStart(){if(reduced.matches||!gallery.open||!intro.hidden||!detail.hidden)return;deckPlaying=true;galleryLabel();deckPos=deck.scrollLeft;deckClock=performance.now();if(!deckRAF)deckRAF=requestAnimationFrame(tickDeck)}
  function filmCard(r,i,duplicate){
    const f=document.createElement('figure');f.className='film-card';f.style.setProperty('--ratio',Math.min(2.1,Math.max(.56,r.aspect)));
    const b=document.createElement('button');b.type='button';b.className='film-frame';b.dataset.index=i;b.setAttribute('aria-label',`放大作品 ${r.id} ${r.title||''}`);if(duplicate)b.tabIndex=-1;
    if(r.full){const img=document.createElement('img');img.alt=r.title||`作品 ${r.id}`;img.src=thumbSrc(r);img.loading=i<4&&!duplicate?'eager':'lazy';img.decoding='async';img.draggable=false;b.append(img)}else{const placeholder=document.createElement('span');placeholder.className='film-missing';placeholder.textContent='O '+r.id+' · '+(info.get(r.id).imageStatus||'图像待补充');b.append(placeholder)}
    const cap=document.createElement('figcaption');const title=document.createElement('span');title.className='film-title';title.textContent=r.title||`作品 ${r.id}`;
    const meta=document.createElement('span');meta.className='film-meta';meta.textContent=[r.artist,r.year,`${r.sub} / O ${r.id}`].filter(Boolean).join(' · ');
    const specs=document.createElement('span');specs.className='film-specs';specs.textContent=[r.category,r.dimensions].filter(Boolean).join(' · ');cap.title=labelText(r)+' · '+infoText(r);
    cap.append(title,meta,specs);f.append(b,cap);return f;
  }
  function renderHall(k){
    galleryPause();currentHall=k;currentItems=hallData[k]||[];deck.replaceChildren();
    const c=hallCounts(k),m=hallMeta[k];gallery.querySelector('.gallery-title h2').textContent=m.name;gallery.querySelector('.gallery-chapter-kicker').textContent=m.num+' / 04    '+m.sub+' 展厅   /   '+m.english;gallery.querySelector('.gallery-chapter-subtitle').textContent=m.subtitle;gallery.querySelector('.gallery-count').innerHTML=`<b>${c.works}</b> 件作品 <span>/</span> <b>${c.photos}</b> 张图像<small>${hallMeta[k].sub}</small>`;
    gallery.querySelectorAll('[data-hall-tab]').forEach(b=>{b.classList.toggle('selected',b.dataset.hallTab===k);b.setAttribute('aria-pressed',String(b.dataset.hallTab===k))});
    firstSet=document.createElement('div');firstSet.className='film-set';currentItems.forEach((r,i)=>firstSet.append(filmCard(r,i,false)));deck.append(firstSet);
    const copy=document.createElement('div');copy.className='film-set film-repeat';copy.setAttribute('aria-hidden','true');currentItems.forEach((r,i)=>copy.append(filmCard(r,i,true)));deck.append(copy);
    deck.scrollLeft=deckPos=0;progress.style.transform='scaleX(.02)';
  }
  function showIntro(k){
    galleryPause();const m=hallMeta[k],r=hallData[k][0];
    intro.querySelector('.intro-kicker').textContent=m.num+' / 04   '+m.sub+' 展厅';
    intro.querySelector('h2').textContent=m.name;
    intro.querySelector('.intro-subtitle').textContent=m.subtitle;
    intro.querySelector('.intro-theme').textContent=m.theme+' / '+m.english;
    intro.querySelector('blockquote span').textContent=m.quote;
    intro.querySelector('blockquote cite').textContent=m.source;
    intro.querySelector('.intro-body').replaceChildren(...m.body.map(str=>{const p=document.createElement('p');p.textContent=str;return p}));
    const im=intro.querySelector('img');im.src=thumbSrc(r);im.alt=r.title||m.name;
    intro.querySelector('figcaption').textContent=labelText(r)+' · '+infoText(r);
    intro.hidden=false;gallery.classList.add('intro-mode');intro.scrollTop=0;
    intro.querySelector('.intro-works').focus({preventScroll:true});
  }
  function hideIntro(){intro.hidden=true;gallery.classList.remove('intro-mode');gallery.querySelector('.gallery-about').focus({preventScroll:true});galleryStart()}
  function openDetail(i,remember=true){
    if(!currentItems.length)return;if(remember){detailWasPlaying=deckPlaying;galleryPause()}
    detailIndex=(i+currentItems.length)%currentItems.length;const r=currentItems[detailIndex];
    detail.hidden=false;galleryCard.show({id:r.id,src:r.full?fullSrc(r):'',fallback:r.full?thumbSrc(r):'',alt:r.title,ratio:r.aspect,extra:`${detailIndex+1}/${currentItems.length}`});
    detail.querySelector('.gallery-detail-close').focus();
  }
  function closeDetail(){detail.hidden=true;galleryCard.clear();deck.focus({preventScroll:true});if(detailWasPlaying)galleryStart()}
  function openHall(k,button,showAbout=false){
    if(gallery.open)return;sourceButton=button;savedHomeY=home.scrollTop;savedHomePlay=mode==='play';pause();
    const src=button.querySelector('img')||button.closest('.ink-photo')?.querySelector('img');const start=src?.getBoundingClientRect();
    renderHall(k);gallery.showModal();gallery.querySelector('.gallery-close').focus({preventScroll:true});
    if(showAbout){showIntro(k);return}
    const first=deck.querySelector('.film-frame'),finish=first?.getBoundingClientRect();
    if(!reduced.matches&&src&&start&&finish){
      const flying=document.createElement('img');flying.className='gallery-flying';flying.src=src.currentSrc||src.src;flying.alt='';flying.setAttribute('aria-hidden','true');gallery.append(flying);first.style.visibility='hidden';
      openingAnimation=flying.animate([{left:start.left+'px',top:start.top+'px',width:start.width+'px',height:start.height+'px',opacity:1},{left:finish.left+'px',top:finish.top+'px',width:finish.width+'px',height:finish.height+'px',opacity:1}],{duration:630,easing:'cubic-bezier(.25,.7,.2,1)',fill:'forwards'});
      openingAnimation.finished.catch(()=>{}).then(()=>{flying.remove();first.style.visibility='';openingAnimation=null;if(gallery.open)galleryStart()});
    }else galleryStart();
  }
  gallery.querySelector('.gallery-close').addEventListener('click',()=>gallery.close());
  gallery.addEventListener('cancel',e=>{if(!detail.hidden){e.preventDefault();closeDetail()}else if(!intro.hidden){e.preventDefault();hideIntro()}});
  gallery.addEventListener('close',()=>{
    galleryPause();openingAnimation?.cancel();openingAnimation=null;detail.hidden=true;intro.hidden=true;gallery.classList.remove('intro-mode');galleryCard.clear();deck.replaceChildren();firstSet=null;
    home.scrollTop=savedHomeY;sourceButton?.focus({preventScroll:true});sourceButton=null;
    if(savedHomePlay&&!home.classList.contains('is-hidden')&&!reduced.matches){mode='play';label();schedule()}
  });
  gallery.querySelectorAll('[data-hall-tab]').forEach(b=>b.addEventListener('click',()=>{detail.hidden=true;const about=!intro.hidden;renderHall(b.dataset.hallTab);if(about)showIntro(b.dataset.hallTab);else galleryStart()}));
  gallery.querySelector('.gallery-about').onclick=()=>showIntro(currentHall);intro.querySelector('.intro-works').onclick=hideIntro;
  play.addEventListener('click',()=>deckPlaying?galleryPause():galleryStart());
  deck.addEventListener('click',e=>{const b=e.target.closest('[data-index]');if(b)openDetail(Number(b.dataset.index))});
  deck.addEventListener('wheel',e=>{e.preventDefault();galleryPause();const step=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;deck.scrollLeft+=step;deckPos=deck.scrollLeft},{passive:false});
  deck.addEventListener('touchstart',galleryPause,{passive:true});
  deck.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.target===deck)galleryPause()});
  deck.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','PageDown','PageUp','Home','End'].includes(e.key))galleryPause()});
  deck.addEventListener('scroll',()=>{const c=deckCycle();if(c>0&&!deckPlaying){deckPos=deck.scrollLeft;progress.style.transform=`scaleX(${Math.max(.02,Math.min(1,deckPos/c))})`}},{passive:true});
  function moveDeck(dir){galleryPause();deck.scrollBy({left:dir*deck.clientWidth*.78,behavior:reduced.matches?'instant':'smooth'})}
  gallery.querySelector('.gallery-prev').onclick=()=>moveDeck(-1);gallery.querySelector('.gallery-next').onclick=()=>moveDeck(1);
  detail.querySelector('.gallery-detail-close').onclick=closeDetail;detail.querySelector('.gallery-detail-prev').onclick=()=>openDetail(detailIndex-1,false);detail.querySelector('.gallery-detail-next').onclick=()=>openDetail(detailIndex+1,false);
  detail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openDetail(detailIndex-1,false);if(e.key==='ArrowRight')openDetail(detailIndex+1,false)});
  home.querySelectorAll('[data-hall-open]').forEach(b=>b.addEventListener('click',()=>openHall(b.dataset.hallOpen,b)));
  home.querySelectorAll('[data-hall-intro]').forEach(b=>b.addEventListener('click',()=>openHall(b.dataset.hallIntro,b,true)));
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&gallery.open)galleryPause()});
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const scenes=[...home.querySelectorAll('.ink-scene')];
  // Keep every composition on one continuous canvas, so the trailing ink can
  // cross the former page boundaries instead of resetting at every section.
  const journey=document.createElement('div');journey.className='ink-journey';
  scenes[0].before(journey);scenes.forEach(s=>journey.append(s));
  const NS='http://www.w3.org/2000/svg';
  const bridge=document.createElementNS(NS,'svg');bridge.setAttribute('class','ink-bridges');bridge.setAttribute('aria-hidden','true');
  bridge.innerHTML='<defs></defs>';
  journey.append(bridge);
  const links=[
    {from:['cover-qing',.64,.91],to:['cover-shan',.08,.32],begin:2.6,end:4.35,across:false,cover:true},
    {from:['cover-shan',.50,.86],to:['cover-xing',.57,.12],begin:5.1,end:6.8,across:false,cover:true},
    {from:['cover-xing',.41,.85],to:['cover-bu',.36,.28],begin:7.6,end:9.4,across:false,cover:true},
    {from:['cover-bu',.48,.83],to:['cover-jin',.47,.10],begin:10.5,end:12.2,across:false,cover:true},
    ...[
      {from:['qing',.64,.91],to:['shan',.08,.32],begin:3.4,end:5.5,across:false},
      {from:['shan',.50,.86],to:['xing',.57,.12],begin:7.4,end:12.5,across:true},
      {from:['xing',.41,.85],to:['bu',.36,.28],begin:18.5,end:24.5,across:true},
      {from:['bu',.48,.83],to:['jin',.47,.10],begin:31.0,end:37.0,across:true}
    ].map(l=>({...l,begin:l.begin+18.5,end:l.end+18.5}))
  ];
  const ss=(name,attrs={})=>{const el=document.createElementNS(NS,name);for(const [key,v] of Object.entries(attrs))el.setAttribute(key,v);return el};
  const defs=bridge.querySelector('defs');
  links.forEach((l,i)=>{
    l.index=l.cover?i:i-4;
    // Only the ink silhouette is painted. Its dash/round cap lives inside
    // an invisible reveal mask; nothing is drawn as a stroked outline.
    l.mask=ss('mask',{id:'brush-reveal-'+i,maskUnits:'userSpaceOnUse',maskContentUnits:'userSpaceOnUse','mask-type':'alpha',x:0,y:0});
    l.reveal=ss('path',{fill:'none',stroke:'#fff','stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':1,'stroke-dashoffset':1});
    l.mask.append(l.reveal);defs.append(l.mask);
    l.group=ss('g',{'class':'brush-join',mask:'url(#brush-reveal-'+i+')'});
    l.guide=ss('path',{fill:'none',stroke:'none',visibility:'hidden'});
    l.ink=ss('path',{'class':'brush-ink','fill-rule':'evenodd'});
    l.fibers=ss('path',{'class':'brush-ink'});
    l.group.append(l.ink,l.fibers);
    bridge.append(l.guide,l.group);
  });
  // Pressure varies along the pen stroke. The polygon is sampled in the
  // local tangent frame, so every dry fiber and ink break follows the bend.
  function brushGeometry(l,d,w,h){
    l.guide.setAttribute('d',d);l.reveal.setAttribute('d',d);
    l.mask.setAttribute('width',w);l.mask.setAttribute('height',h);
    const len=l.guide.getTotalLength();
    const radius=l.cover?Math.max(3,Math.min(9.5,w*.0062)):Math.max(4.8,Math.min(16.5,w*.0122));
    l.reveal.setAttribute('stroke-width',String(radius*4.1+8));
    const seed=l.index*127+29;
    const rand=n=>{const x=Math.sin(n*127.1+seed*311.7)*43758.5453123;return x-Math.floor(x)};
    const lim=(x,a,b)=>Math.max(a,Math.min(b,x));
    const ease=x=>{x=lim(x,0,1);return x*x*(3-2*x)};
    function pressure(t){
      // Heavy at the first contact, a smaller turn in the middle, then
      // a second pressed stroke at the next glyph.
      const p=.86+.24*Math.sin((t*1.48+.28+l.index*.09)*Math.PI*2)
        +.14*Math.sin((t*3.32+.7+l.index*.17)*Math.PI*2);
      return radius*lim(p+.38*Math.exp(-t*14)+.19*Math.exp(-(1-t)*12),.44,1.5);
    }
    function coord(t,normal){
      const at=t*len,p=l.guide.getPointAtLength(at);
      const a=l.guide.getPointAtLength(Math.max(0,at-1.5)),b=l.guide.getPointAtLength(Math.min(len,at+1.5));
      const dx=b.x-a.x,dy=b.y-a.y,k=Math.hypot(dx,dy)||1;
      return [p.x-dy/k*normal,p.y+dx/k*normal];
    }
    function ribbon(a,b,offset,thickness,{taperStart=false,taperEnd=false,rough=1,tiny=false}={}){
      const n=Math.max(3,Math.ceil((b-a)*len/(tiny?2.2:1.45)));
      const near=[],far=[];
      for(let j=0;j<=n;j++){
        const q=j/n,t=a+(b-a)*q,r=pressure(t);
        // Keep genuine ragged, chisel-like edges, not a glow or a halo.
        const wav=.065*Math.sin(t*len*.63+seed)+.045*Math.sin(t*len*1.73);
        const tap=(taperStart?(.18+.82*ease(q/.13)):1)*(taperEnd?(.08+.92*ease((1-q)/.14)):1);
        const mid=r*(offset+.038*Math.sin(t*len*.091+seed));
        const grain=rough*(.115*(rand(j+Math.round(a*1000))-.5)+wav);
        const grain2=rough*(.11*(rand(j+370+Math.round(a*1000))-.5)-wav*.7);
        near.push(coord(t,mid+r*thickness*tap*(1+grain)));
        far.push(coord(t,mid-r*thickness*tap*(1+grain2)));
      }
      const pts=near.concat(far.reverse());
      return 'M'+pts.map(([x,y])=>x.toFixed(2)+','+y.toFixed(2)).join(' L')+' Z';
    }
    // Short, irregularly spaced dry gaps. One or two bristles carry across
    // the gap, while the main pressure-bearing stroke really breaks.
    const gaps=l.across?[[.344,.356],[.737,.754]]:[[.47,.482]];
    const runs=[];let start=0;
    gaps.forEach(([a,b])=>{runs.push([start,a]);start=b});runs.push([start,1]);
    let ink='',fibers='';
    runs.forEach(([a,b],i)=>{
      ink+=ribbon(a,b,0,.96,{taperStart:i>0,taperEnd:i<runs.length-1,rough:1.3});
      // Longitudinal unpainted tracks. These are actual transparent holes
      // through to the artwork/paper, not a lighter blue overlay.
      const span=b-a;
      const slots=[
        [a+span*.15,a+span*.55,-.34,.075],
        [a+span*.28,a+span*.82,.42,.055],
        [a+span*.67,a+span*.91,.09,.038]
      ];
      slots.forEach(([s,e,o,k],j)=>{
        if((e-s)*len>9)ink+=ribbon(s,e,o,k,{taperStart:true,taperEnd:true,rough:.9,tiny:true});
      });
    });
    gaps.forEach(([a,b],i)=>{
      // Faintness is made with narrow solid-blue strands, never transparency.
      fibers+=ribbon(Math.max(0,a-.023),Math.min(1,b+.027),i%2?.31:-.42,.085,{taperStart:true,taperEnd:true,rough:1.1,tiny:true});
      fibers+=ribbon(Math.max(0,a-.013),Math.min(1,b+.008),i%2?-.17:.25,.04,{taperStart:true,taperEnd:true,rough:1.1,tiny:true});
    });
    l.ink.setAttribute('d',ink);l.fibers.setAttribute('d',fibers);
  }
  const control=document.createElement('button');control.type='button';control.className='ink-playback';control.innerHTML='<span class="ink-play-icon" aria-hidden="true">Ⅱ</span><span class="ink-play-label">暂停漫游</span>';
  control.setAttribute('aria-label','暂停自动漫游');home.append(control);
  const glyphs=[...journey.querySelectorAll('.ink-glyph')];
  const spans={'cover-qing':[.3,3.3],'cover-shan':[3.0,6.1],'cover-xing':[5.65,8.45],'cover-bu':[8.0,10.9],'cover-jin':[10.5,13.6],qing:[18.72,22.85],shan:[23.15,26.9],xing:[29.8,37.3],bu:[41.5,49.7],jin:[54.0,62.1]};
  const photoSpans=[[0,13.8],[19.65,25.4],[29.2,36.7],[40.5,48.6],[53.1,62.0]];
  const coverPhotoSpans=[[2.0,5.9],[5.0,9.6],[8.6,13.5]];
  const clamp=(x)=>Math.max(0,Math.min(1,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
  const range=(t,a,b)=>smooth((t-a)/(b-a));
  const end=65.0;
  let time=0,target=0,mode=reduced.matches?'manual':'play',last=performance.now(),lastAutoScroll=0,raf=0;
  let stops=[0,0,0,0,0],needsLayout=true;
  const label=()=>{const playing=mode==='play';control.querySelector('.ink-play-icon').textContent=playing?'Ⅱ':(time>=end-.05?'↻':'▶');control.querySelector('.ink-play-label').textContent=playing?'暂停漫游':time>=end-.05?'重新漫游':'继续漫游';control.setAttribute('aria-label',playing?'暂停自动漫游':time>=end-.05?'重新播放自动漫游':'继续自动漫游')};
  function point([name,x,y]){
    const svg=journey.querySelector('.glyph-'+name+' svg');
    const matrix=svg.getScreenCTM();if(!matrix)return {x:0,y:0};
    const p=new DOMPoint(x*1000,y*1000).matrixTransform(matrix),r=bridge.getBoundingClientRect();
    return {x:p.x-r.left,y:p.y-r.top};
  }
  function layout(){
    const r=journey.getBoundingClientRect(),header=home.querySelector('.home-top').offsetHeight;
    bridge.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
    stops=scenes.map(s=>s.offsetTop+journey.offsetTop-header);
    stops[0]=0;
    links.forEach(l=>{
      const a=point(l.from),b=point(l.to),dx=b.x-a.x,dy=b.y-a.y,w=r.width;
      // Use the same trajectory; construct a pressure-modulated filled ink silhouette.
      let d;
      if(l.across){
        const bend= Math.min(w*.12,115)*(dx<0?1:-1);
        d=`M ${a.x} ${a.y} C ${a.x+bend} ${a.y+dy*.42}, ${b.x-bend} ${b.y-dy*.42}, ${b.x} ${b.y}`;
      } else {
        const bow=Math.min(w*(l.cover?.045:.09),l.cover?45:90);
        d=`M ${a.x} ${a.y} C ${a.x+dx*.23} ${a.y+bow}, ${b.x-dx*.23} ${b.y-bow}, ${b.x} ${b.y}`;
      }
      brushGeometry(l,d,r.width,r.height);
    });needsLayout=false;
  }
  function camera(t){
    const pans=[[14.6,20.2],[26.3,31.8],[37.5,43.0],[49.8,55.6]];
    for(let i=0;i<pans.length;i++){
      const [a,b]=pans[i];if(t<a)return stops[i];
      if(t<b)return stops[i]+(stops[i+1]-stops[i])*range(t,a,b);
    }return stops[4];
  }
  function scrollTime(y){
    const times=[13.8,26.9,37.5,49.8,end];
    for(let i=0;i<4;i++)if(y<=stops[i+1])return times[i]+clamp((y-stops[i])/Math.max(1,stops[i+1]-stops[i]))*(times[i+1]-times[i]);
    return end;
  }
  function paint(t){
    const active=stops.reduce((best,y,i)=>Math.abs(y-home.scrollTop)<Math.abs(stops[best]-home.scrollTop)?i:best,0);
    home.querySelectorAll('[data-chapter-jump]').forEach((b,i)=>{b.classList.toggle('selected',i===active);b.setAttribute('aria-current',i===active?'true':'false')});
    glyphs.forEach(g=>{
      const [a,b]=spans[g.dataset.glyph],f=reduced.matches?1:range(t,a,b);
      g.querySelector('.ink-sweep').style.strokeDashoffset=String(1-f);
      // Gradual finishing rather than a visible final snap in the mask.
      g.querySelector('.ink-complete').style.opacity=String(reduced.matches?1:range(t,b-.65,b));
      g.classList.toggle('is-complete',f>=.999);
    });
    links.forEach(l=>{
      const f=reduced.matches?1:range(t,l.begin,l.end);
      l.reveal.setAttribute('stroke-dashoffset',String(1-f));l.group.style.opacity=f<.001?'0':'1';
    });
    journey.querySelectorAll('[data-cover-photo]').forEach((f,i)=>{const [a,b]=coverPhotoSpans[i],p=reduced.matches?1:range(t,a,b);f.style.setProperty('--cover-reveal',String(p));f.style.setProperty('--cover-clip',((1-p)*100).toFixed(2)+'%')});
    scenes.forEach((s,i)=>{
      const [a,b]=photoSpans[i],p=reduced.matches?1:range(t,a,b);
      s.style.setProperty('--image-clip',((1-p)*100).toFixed(2)+'%');
      s.style.setProperty('--image-shift',((1-p)*12).toFixed(2)+'px');
      s.style.setProperty('--caption-reveal',String(p));
    });
  }
  function pause(next='pause'){
    if(mode==='play'){mode=next;target=time;label()}
  }
  function frame(now){
    raf=0;const dt=Math.min(.25,(now-last)/1000);last=now;
    if(home.classList.contains('is-hidden'))return;
    if(needsLayout)layout();
    if(reduced.matches){paint(end);return}
    if(mode==='play'){
      time=Math.min(end,time+dt);
      const y=camera(time);lastAutoScroll=y;home.scrollTop=y;
      if(time>=end){mode='pause';target=time;label()}
    }else if(mode==='manual'){
      time+=(target-time)*(1-Math.exp(-dt*2.2));if(Math.abs(target-time)<.025)time=target;
    }
    paint(time);
    if(mode==='play'||(mode==='manual'&&time!==target))raf=requestAnimationFrame(frame);
  }
  const schedule=()=>{if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}};
  function takeControl(){pause('manual');mode='manual';target=time;label();schedule()}
  home.querySelectorAll('[data-chapter-jump]').forEach(b=>b.onclick=()=>{takeControl();home.scrollTo({top:stops[b.dataset.chapterJump==='opening'?0:chapters.indexOf(b.dataset.chapterJump)+1],behavior:reduced.matches?'instant':'smooth'})});
  home.querySelector('[data-cover-enter]').onclick=()=>{takeControl();home.scrollTo({top:stops[1],behavior:reduced.matches?'instant':'smooth'})};
  home.addEventListener('wheel',takeControl,{passive:true});home.addEventListener('touchstart',e=>{if(!e.target.closest('.ink-playback,.home-actions'))takeControl()},{passive:true});
  home.addEventListener('keydown',e=>{if(['PageDown','PageUp','ArrowDown','ArrowUp','Home','End',' '].includes(e.key)&&!e.target.closest('button'))takeControl()});
  home.addEventListener('scroll',()=>{
    if(mode==='play'&&Math.abs(home.scrollTop-lastAutoScroll)<2)return;
    if(mode==='play')pause('manual');
    if(mode!=='manual')mode='manual';
    target=scrollTime(home.scrollTop);label();schedule();
  },{passive:true});
  control.addEventListener('click',()=>{
    if(reduced.matches)return;
    if(mode==='play'){pause();return}
    if(time>=end-.05||home.scrollTop>stops[4]+50){time=target=0;lastAutoScroll=0;home.scrollTop=0}
    mode='play';label();schedule();
  });
  const guide=ExhibitionGuide.mount(hallMeta,(key,button)=>openHall(key,button));
  let guideTrigger=null,guideWasPlaying=false;
  home.querySelectorAll('.home-info,.guide-info-entry').forEach(b=>b.addEventListener('click',()=>{
    guideTrigger=b;guideWasPlaying=mode==='play';pause();guide.open();
  }));
  guide.element.addEventListener('close',()=>{
    guideTrigger?.focus({preventScroll:true});guideTrigger=null;
    if(guideWasPlaying&&!home.classList.contains('is-hidden')&&!reduced.matches){mode='play';label();schedule()}
  });
  home.querySelectorAll('.home-map,.home-mobile').forEach(b=>b.addEventListener('click',()=>pause()));
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
  window.addEventListener('resize',()=>{needsLayout=true;schedule()});
  reduced.addEventListener?.('change',()=>{mode='manual';target=end;control.hidden=reduced.matches;label();schedule()});
  back.addEventListener('click',()=>{needsLayout=true;schedule()});
  control.hidden=reduced.matches;label();schedule();
})();
