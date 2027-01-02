/* Editorial exhibition guide. All content is from the supplied exhibition outline
   and the existing, approved chapter introductions. */
window.ExhibitionGuide = {
  mount(hallMeta, onGallery) {
    const guide = document.createElement('dialog');
    guide.className = 'exhibition-guide';
    guide.setAttribute('aria-labelledby','guide-title');
    const chapterText = {
      A:{layer:'超验层',theme:'山水有灵，信仰有寄',quote:'表灵物莫赏，蕴真谁为传',source:'《登江中孤屿》',site:'孤屿即今温州江心屿，瓯江江心。'},
      B:{layer:'物质层',theme:'万物之妙，造物之技',quote:'扬帆采石华，挂席拾海月',source:'《游赤石进帆海》',site:'赤石在永嘉郡南，帆海即今温州湾，瓯江入海之地。'},
      C:{layer:'流动层',theme:'舟行往来，游迹成网',quote:'川渚屡径复，乘流玩回转',source:'《从斤竹涧越岭溪行》',site:'斤竹涧在今乐清东，谢灵运《游名山志》自注神子溪去斤竹涧数里。'},
      D:{layer:'栖居层',theme:'时序更新，城市可居',quote:'初景革绪风，新阳改故阴',source:'《登池上楼》',site:'池上楼在永嘉郡城（今温州市区），瓯江下游南岸。'}
    };
    const groups=[
      ['指导单位',['中共浙江省委宣传部','浙江省文化广电和旅游厅','浙江省文学艺术界联合会']],
      ['主办单位',['浙江省文史研究馆','中国美术学院']],
      ['协办单位',['温州市文史研究馆','丽水市文史研究馆']],
      ['承办单位',['浙江省文史研究馆展览筹备组','中国美术学院科研创作处','中国美术学院视觉传播学院','中国美术学院文化和旅游研究基地','浙江省文化会堂（浙江展览馆）']]
    ];
    const sections=[['purpose','01','展览主旨','CURATORIAL STATEMENT'],['visit','02','时间地点','VISIT INFORMATION'],['chapters','03','展览内容','EXHIBITION CHAPTERS'],['credits','04','展览架构','ORGANISATION']];
    const chapterMarkup=Object.entries(chapterText).map(([key, c])=>{
      const h=hallMeta[key];
      return `<details class="guide-chapter" data-guide-hall="${key}">
        <summary><span class="guide-number">${h.num}</span><span class="guide-chapter-title"><b>${h.name}</b><small>${h.subtitle}</small></span><span class="guide-layer">${c.layer}<small>${h.sub} 展厅</small></span><span class="guide-plus" aria-hidden="true"></span></summary>
        <div class="guide-chapter-body"><div class="guide-chapter-quote"><span>${c.theme}</span><blockquote>${c.quote}</blockquote><cite>谢灵运 ${c.source}</cite><p>${c.site}</p></div>
        <div class="guide-chapter-copy"><h4>${h.theme}</h4>${h.body.map(p=>`<p>${p}</p>`).join('')}<button class="guide-gallery" type="button" data-guide-gallery="${key}">浏览本厅作品 <span aria-hidden="true">↗</span></button></div></div>
      </details>`;
    }).join('');
    guide.innerHTML=`
      <header class="guide-header">
        <div class="guide-brand"><b>唐诗之路艺术展</b><small>THE WAY TOWARD POETRY · VOL. 6</small></div>
        <span class="guide-head-title">展览导读 / EXHIBITION GUIDE</span>
        <button class="guide-close" type="button" aria-label="关闭展览介绍">返回首页 <span aria-hidden="true">×</span></button>
      </header>
      <div class="guide-scroll" tabindex="0" aria-label="展览介绍正文">
        <div class="guide-wrap">
          <div class="guide-masthead">
            <div><p class="guide-eyebrow">唐诗之路艺术展 · 第六回</p><h1 id="guide-title">青山行不尽</h1><h2>瓯江山水诗路艺术展</h2><p class="guide-en">The Poetic Ou River</p></div>
            <div class="guide-art" aria-hidden="true"><img src="./assets/ink/qing.webp" alt=""><img src="./assets/ink/shan.webp" alt=""></div>
            <div class="guide-volume" aria-hidden="true">06</div>
          </div>
          <div class="guide-content">
            <nav class="guide-index" aria-label="展览介绍目录"><p>目 录 <small>CONTENTS</small></p>${sections.map(([id,num,title])=>`<a href="#guide-${id}" data-guide-anchor="${id}"><span>${num}</span>${title}<i>↘</i></a>`).join('')}</nav>
            <article class="guide-article">
              <section id="guide-purpose" class="guide-section"><header><span>01 / CURATORIAL STATEMENT</span><h3>展览主旨</h3></header>
                <p class="guide-lead">瓯江，蜿蜒三百八十余公里奔流入海，是浙江第二大河流。</p>
                <p>瓯江流域是中国山水诗的发源地，千百年来以其灵秀山水孕育了谢灵运开创的山水诗传统，孕育了以叶适为代表的永嘉事功之学。瓯江山水诗路串联着千年诗韵、耕读传统与瓯越风物，更是“经世致用”思想得以孕育、实践并赓续的精神场域。它不仅是一条地理路径，更是一条流动着的文明载体，是浙江精神重要的文化表达、浙江文脉的重要传承，为浙江文化强省建设提供着丰厚的历史文脉资源。</p>
                <p>为进一步贯彻落实省委省政府关于加快高水平文化强省建设重大部署，持续助力“诗画浙江”省域品牌建设，擦亮瓯江山水诗路省域特色文化标识，省文史馆与中国美术学院将联合推出青山行不尽——唐诗之路艺术展第六回：瓯江山水诗路艺术展。展览充分依托瓯江流域深厚的历史文化积淀，以文史与艺术编织的方式，展现当代浙江文旅融合创新、文化遗产活化、生态永续发展的瓯越大地实践，彰显瓯江流域山水日新的生动图景。</p>
                <p>展览循迹瓯江山水诗脉，突破传统文史陈列的局限，依托视觉策展的当代语境与数据库美学的建构方法，通过多维媒介诠释“润泽、衍化、共兴”的瓯江，讲好浙江“文化+”的故事，讲好创新共富的瓯江故事。</p>
              </section>
              <section id="guide-visit" class="guide-section"><header><span>02 / VISIT INFORMATION</span><h3>展览时间地点</h3></header>
                <dl class="guide-visit"><div><dt>展览时间</dt><dd><strong>2027.01.18 — 02.20</strong></dd></div><div><dt>展览地点</dt><dd>浙江展览馆 4、5、6 馆<small>杭州市拱墅区环城北路197号</small></dd></div><div><dt>巡展地点</dt><dd>温州、丽水 <small class="guide-status">待定</small></dd></div></dl>
              </section>
              <section id="guide-chapters" class="guide-section"><header><span>03 / EXHIBITION CHAPTERS</span><h3>展览内容</h3></header>
                <p>展览以谢灵运的山水诗作为贯穿全展的叙事主线与结构脉络，以“诗意”为脉，设置灵表、妙物、洄沿、新阳四篇章，叙事瓯江千年。展陈省文史馆馆员研究员、中国美术学院师生老中青三代艺术佳作，运用“文史+艺术+剧场性场景”的模式，将传统的线性历史转化为可游、可观、可感的立体生态网络，擦亮瓯江山水诗路文化标识。</p>
                <div class="guide-chapters">${chapterMarkup}</div>
              </section>
              <section id="guide-credits" class="guide-section"><header><span>04 / ORGANISATION</span><h3>展览架构 <small>初拟</small></h3></header>
                <dl class="guide-credits">${groups.map(([name,orgs])=>`<div><dt>${name}</dt><dd>${orgs.map(o=>`<span>${o}</span>`).join('')}</dd></div>`).join('')}</dl>
              </section>
              <footer class="guide-footer"><span>唐诗之路艺术展 · 第六回</span><button type="button" data-guide-top>返回顶部 ↑</button></footer>
            </article>
          </div>
        </div>
      </div>`;
    document.body.append(guide);
    const scroll=guide.querySelector('.guide-scroll');
    const links=[...guide.querySelectorAll('[data-guide-anchor]')];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    function go(id){
      const target=guide.querySelector('#guide-'+id);
      if(!target)return;
      scroll.scrollTo({top:scroll.scrollTop+target.getBoundingClientRect().top-scroll.getBoundingClientRect().top-24,behavior:reduced.matches?'instant':'smooth'});
    }
    function active(){
      const top=scroll.getBoundingClientRect().top+90;
      let current=links[0];
      for(const link of links){if(guide.querySelector('#guide-'+link.dataset.guideAnchor).getBoundingClientRect().top<=top)current=link}
      if(scroll.scrollTop>10 && scroll.scrollTop+scroll.clientHeight>=scroll.scrollHeight-4)current=links.at(-1);
      links.forEach(link=>{if(link===current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
    }
    links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();go(a.dataset.guideAnchor)}));
    scroll.addEventListener('scroll',active,{passive:true});
    guide.querySelector('[data-guide-top]').onclick=()=>scroll.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
    guide.querySelector('.guide-close').onclick=()=>guide.close();
    guide.querySelectorAll('[data-guide-gallery]').forEach(b=>b.onclick=()=>onGallery(b.dataset.guideGallery,b));
    return {element:guide,open(){if(guide.open)return;guide.showModal();scroll.scrollTop=0;active();guide.querySelector('.guide-close').focus({preventScroll:true})}};
  }
};
