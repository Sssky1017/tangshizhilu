(() => {
  const home = document.createElement('section');
  home.className = 'home-experience';
  home.setAttribute('aria-label', '展览首页');
  const line = '瓯江山水诗路\\\\青山行不尽——唐诗之路艺术展第六回';
  const ticker = `<span>${line}<i aria-hidden="true"></i></span><span>${line}<i aria-hidden="true"></i></span>`;
  home.innerHTML = `<div class="home-ticker" aria-label="${line}"><div class="home-ticker-track"><div class="home-ticker-group">${ticker}</div><div class="home-ticker-group" aria-hidden="true">${ticker}</div></div></div>
    <div class="home-title"><h1>瓯江山水<br>诗路艺术展</h1><p lang="en">Endless<br>Mountains:<br>The Way<br>Toward<br>Poetry Vol. 6<br>The Poetic<br>Ou River</p></div>
    <nav class="home-actions" aria-label="首页导航"><button type="button" class="home-map">导览地图</button><button type="button" class="home-info">展览信息</button><button type="button" class="home-mobile">手机版</button></nav>
    <div class="home-gallery" aria-label="展览作品照片"><div class="home-gallery-track"></div></div>`;
  document.body.append(home);
  const back = document.createElement('button');
  back.className = 'home-return'; back.type = 'button'; back.textContent = '← 返回首页'; back.hidden = true;
  document.body.append(back);
  const showMap = () => { home.classList.add('is-hidden'); back.hidden = false; };
  home.querySelector('.home-map').addEventListener('click', showMap);
  home.querySelector('.home-mobile').addEventListener('click', showMap);
  const tickerGroups = home.querySelectorAll('.home-ticker-group');
  const fillTicker = () => { for (const group of tickerGroups) { while (group.scrollWidth < innerWidth + 100) group.insertAdjacentHTML('beforeend', ticker); } };
  fillTicker(); window.addEventListener('resize', fillTicker);
  home.querySelector('.home-info').addEventListener('click', event => {
    const button = event.currentTarget;
    button.classList.remove('is-clicked'); void button.offsetWidth; button.classList.add('is-clicked');
  });
  back.addEventListener('click', () => {home.classList.remove('is-hidden'); back.hidden = true; home.querySelector('.home-map').focus();});
  const images = [...new Set((window.MAP_POINTS || []).map(point => point.image).filter(Boolean))];
  for (let i = images.length - 1; i > 0; i--) {const j = Math.floor(Math.random() * (i + 1)); [images[i], images[j]] = [images[j], images[i]];}
  const selection = images.slice(0, 8);
  const track = home.querySelector('.home-gallery-track');
  for (let copy = 0; copy < 2; copy++) {
    const group = document.createElement('div'); group.className = 'home-gallery-group';
    if (copy) group.setAttribute('aria-hidden', 'true');
    for (const file of selection) {const frame = document.createElement('div'); frame.className = 'home-gallery-frame'; const img = document.createElement('img'); img.src = './assets/works-hq/' + file; img.alt = ''; img.decoding = 'async'; frame.append(img); group.append(frame);}
    track.append(group);
  }
})();
