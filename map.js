const stage=document.querySelector('#stage'),map=document.querySelector('#map'),notice=document.querySelector('#notice');
const zones={A1:[.44,.60,1.45],A2:[.33,.29,1.5],B:[.74,.24,1.55],C1:[.77,.48,1.6],C2:[.64,.53,1.7],D:[.60,.81,1.55]};
const initialScale=()=>innerWidth<=700?Math.min((innerWidth-24)/2317,(innerHeight-170)/1992):1.28;
let state={x:innerWidth/2,y:innerHeight/2,scale:initialScale(),rotation:0},pointer=null,suppressPinClickUntil=0;
function render(smooth=false){map.style.transition=smooth?'transform .55s cubic-bezier(.18,.83,.27,1)':'none';map.style.transform=`translate(-50%,-50%) translate(${state.x-innerWidth/2}px,${state.y-innerHeight/2}px) rotate(${state.rotation}deg) scale(${state.scale})`}
function clamp(){state.scale=Math.max(Math.min(.38,initialScale()),Math.min(3.8,state.scale))}
function zoom(x,y,factor){const old=state.scale;state.scale*=factor;clamp();const ratio=state.scale/old;state.x=x-(x-state.x)*ratio;state.y=y-(y-state.y)*ratio;render()}
function reset(){state={x:innerWidth/2,y:innerHeight/2,scale:initialScale(),rotation:0};render(true);document.querySelectorAll('[data-zone]').forEach(x=>x.classList.remove('active'))}
function showNotice(text){notice.innerHTML=`<b></b><span>${text}</span>`;clearTimeout(showNotice.timer);showNotice.timer=setTimeout(()=>notice.innerHTML='<b></b><span>拖动浏览地图 · 右键拖动旋转方向</span>',1500)}
stage.addEventListener('contextmenu',event=>event.preventDefault());
stage.addEventListener('pointerdown',event=>{pointer={x:event.clientX,y:event.clientY,sx:state.x,sy:state.y,sr:state.rotation,rotate:event.button===2,moved:false};stage.classList.add('drag');event.target.setPointerCapture(event.pointerId)});
stage.addEventListener('pointermove',event=>{if(!pointer)return;const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;if(Math.abs(dx)+Math.abs(dy)>4)pointer.moved=true;if(pointer.rotate){state.rotation=pointer.sr+dx*.22}else{state.x=pointer.sx+dx;state.y=pointer.sy+dy}render()});
stage.addEventListener('pointerup',()=>{if(!pointer)return;if(pointer.moved)suppressPinClickUntil=Date.now()+180;pointer=null;stage.classList.remove('drag')});
stage.addEventListener('wheel',event=>{event.preventDefault();zoom(event.clientX,event.clientY,event.deltaY<0?1.12:.89)},{passive:false});stage.addEventListener('dblclick',reset);
document.querySelector('#reset').onclick=reset;document.querySelector('#zoomIn').onclick=()=>zoom(innerWidth/2,innerHeight/2,1.22);document.querySelector('#zoomOut').onclick=()=>zoom(innerWidth/2,innerHeight/2,.82);
document.querySelectorAll('[data-zone]').forEach(button=>button.onclick=()=>{const [rx,ry,scale]=zones[button.dataset.zone],width=2317,height=1992;state.scale=scale;state.rotation=0;state.x=innerWidth/2-(rx-.5)*width*scale;state.y=innerHeight/2-(ry-.5)*height*scale;render(true);document.querySelectorAll('[data-zone]').forEach(x=>x.classList.toggle('active',x===button));showNotice(`已定位至 ${button.dataset.zone} 展区`)});
addEventListener('resize',()=>{state.x=innerWidth/2;state.y=innerHeight/2;render()});
// Both 2D and 3D pins use this single artwork detail dialog.
const artworkDialog=document.createElement('dialog');
artworkDialog.className='photo-dialog artwork-dialog';
artworkDialog.setAttribute('aria-label','作品详情');
artworkDialog.innerHTML='<div class="photo-toolbar"><button class="photo-close" aria-label="关闭">×</button></div><div class="photo-frame"></div><div class="photo-nav"><button class="photo-prev">上一张</button><span></span><button class="photo-next">下一张</button></div><div class="photo-zoom"><button type="button" aria-label="放大照片">＋</button><button type="button" aria-label="缩小照片">−</button><button type="button" aria-label="复位照片">⌾</button></div>';
document.body.append(artworkDialog);
const artworkCard=ArtworkCard.mount(artworkDialog.querySelector('.photo-frame')),artworkCounter=artworkDialog.querySelector('.photo-nav span');
let currentArtwork=null,artworkIndex=0;
function displayArtwork(){
  const r=currentArtwork;if(!r)return;
  const image=r.images[artworkIndex],hasImage=Boolean(image);
  artworkDialog.querySelector('.photo-zoom').hidden=!hasImage;
  artworkDialog.querySelector('.photo-nav').hidden=r.images.length<2;
  artworkCounter.textContent=r.images.length>1?String(artworkIndex+1)+' / '+r.images.length:'';
  artworkCard.show({id:r.id,src:hasImage?'./assets/works-hq/'+image:'',alt:r.title+' · '+r.artist});
}
function openArtwork(id){
  currentArtwork=ArtworkInfo.get(id);artworkIndex=0;
  if(!artworkDialog.open)artworkDialog.showModal();displayArtwork();
}
artworkDialog.querySelector('.photo-close').onclick=()=>artworkDialog.close();
artworkDialog.querySelector('.photo-prev').onclick=()=>{if(currentArtwork?.images.length){artworkIndex=(artworkIndex+currentArtwork.images.length-1)%currentArtwork.images.length;displayArtwork()}};
artworkDialog.querySelector('.photo-next').onclick=()=>{if(currentArtwork?.images.length){artworkIndex=(artworkIndex+1)%currentArtwork.images.length;displayArtwork()}};
const zoomButtons=artworkDialog.querySelectorAll('.photo-zoom button');
zoomButtons[0].onclick=()=>artworkCard.zoom(1.2);zoomButtons[1].onclick=()=>artworkCard.zoom(.83);zoomButtons[2].onclick=()=>artworkCard.reset();
artworkDialog.addEventListener('wheel',event=>{if(artworkCard.flipped)return;event.preventDefault();artworkCard.zoom(event.deltaY<0?1.1:1/1.1)},{passive:false});
artworkDialog.addEventListener('click',event=>{if(event.target===artworkDialog)artworkDialog.close()});
artworkDialog.addEventListener('close',()=>{artworkCard.clear();const viewer=document.querySelector('#a1-viewer');if(viewer){viewer.focus();viewer.contentWindow?.focus();requestAnimationFrame(()=>{viewer.focus();viewer.contentWindow?.focus();viewer.contentWindow?.resumeWalkthrough?.()})}});
function addArtworkPin(point){
  const id=String(Number(point.workId)),pin=document.createElement('button');
  pin.className='art-pin';pin.type='button';pin.dataset.id=id;pin.textContent=id;
  pin.title='O '+ArtworkInfo.key(id)+' · '+ArtworkInfo.brief(id);pin.setAttribute('aria-label',pin.title);
  pin.style.left=point.x+'%';pin.style.top=point.y+'%';
  pin.addEventListener('click',event=>{if(Date.now()<suppressPinClickUntil){event.preventDefault();return}event.stopPropagation();const ripple=document.createElement('i');ripple.className='pulse';pin.append(ripple);ripple.addEventListener('animationend',()=>ripple.remove());setTimeout(()=>openArtwork(id),180)});
  document.querySelector('#artLayer').append(pin);
}
for(const point of window.VISUAL_POINTS||[])addArtworkPin(point);
for(const point of window.ADDITIONAL_POINTS||[])addArtworkPin(point);
// A few previously non-interactive printed numbers already had verified source coordinates.
const knownPins=new Set([...document.querySelectorAll('.art-pin[data-id]')].map(pin=>pin.dataset.id));
for(const point of window.MAP_POINTS||[]){const id=String(Number(point.workId));if(!knownPins.has(id)&&Number.isFinite(point.x)&&Number.isFinite(point.y)){addArtworkPin(point);knownPins.add(id)}}
if(!(window.VISUAL_POINTS||[]).length)showNotice('作品点位数据加载失败');
render();
for(const [name,x,y] of [['FOYER',45,74],['A1',40.5,61.8],['A2',34.3,27.5],['B',86.1,24.7],['C1',85.9,44.3],['C2',70.2,52.6],['D',74.0,85.0]]){const button=document.createElement('button');button.className='entry-3d';button.type='button';button.style.left=`${x}%`;button.style.top=`${y}%`;button.innerHTML=`<span class="cube">◇</span><span>${name==='FOYER'?'序厅 3D':'3D'}</span>`;button.setAttribute('aria-label',`进入 ${name==='FOYER'?'序厅':name+' 展厅'}三维场景`);button.addEventListener('click',event=>{if(Date.now()<suppressPinClickUntil)return;event.stopPropagation();if(!['FOYER','A1','A2','B','C1','C2','D'].includes(name)){showNotice(`${name} 展厅 · 3D 场景准备中`);return}if(location.protocol==='file:'){alert('请关闭此页面，双击项目文件夹中的 start-guide.bat，再在自动打开的 http://127.0.0.1:4173 页面进入 3D。');return}const frame=document.createElement('iframe');frame.id='a1-viewer';frame.title=`${name==='FOYER'?'序厅':name} 三维漫游`;frame.allow='fullscreen';frame.src=`./a1.html?hall=${name}`;Object.assign(frame.style,{position:'fixed',inset:'0',width:'100%',height:'100%',border:'0',zIndex:'20'});document.body.append(frame)});document.querySelector('#artLayer').append(button)}
addEventListener('message',event=>{
  if(event.source!==document.querySelector('#a1-viewer')?.contentWindow||event.origin!==location.origin)return;
  if(event.data?.type==='close-a1')document.querySelector('#a1-viewer')?.remove();
  if(event.data?.type==='open-artwork'&&/^\d{1,3}$/.test(String(event.data.id)))openArtwork(event.data.id);
});
