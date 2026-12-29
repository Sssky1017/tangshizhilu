import * as THREE from './assets/three.module.js';

// The five long curved tables are identified by geometry, not by whichever
// surface happens to be closest to an approximate plan coordinate.
const TABLES = [
  ['Geom3D051',[88,68,69,66,64,67,99]],
  ['Geom3D078',[72,63,73,74]],
  ['Geom3D055',[98,92,100,101,90,93,89]],
  ['Geom3D067',[95,102,97,94,62,154,153]],
  ['Geom3D065',[96,105,76,70,75,71,91,87]],
];
const TOP_IDS = new Set([2,9,10,11,19,24,65,80,81,83,84,134,140,159]);
const UP = new THREE.Vector3(0,1,0);
const DOWN = new THREE.Vector3(0,-1,0);

// Some exported SketchUp tables contain only the thin rim, with the upper
// face omitted. Reconstruct that face from the rim's actual top vertices.
function restoreTableTop(mesh,scene) {
  const box=new THREE.Box3().setFromObject(mesh), attr=mesh.geometry.attributes.position;
  const vertices=[], keys=new Set();
  for(let i=0;i<attr.count;i++){
    const p=new THREE.Vector3().fromBufferAttribute(attr,i).applyMatrix4(mesh.matrixWorld);
    if(p.y<box.max.y-.002)continue;
    const key=`${p.x.toFixed(4)},${p.z.toFixed(4)}`;
    if(!keys.has(key)){keys.add(key);vertices.push(new THREE.Vector2(p.x,p.z))}
  }
  if(vertices.length<3)return mesh;
  const c=vertices.reduce((s,p)=>s.add(p),new THREE.Vector2()).multiplyScalar(1/vertices.length);
  vertices.sort((a,b)=>Math.atan2(a.y-c.y,a.x-c.x)-Math.atan2(b.y-c.y,b.x-c.x));
  const triangles=THREE.ShapeUtils.triangulateShape(vertices,[]),positions=[];
  for(const face of triangles)for(const i of face)positions.push(vertices[i].x,box.max.y,vertices[i].y);
  if(!positions.length)return mesh;
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.computeVertexNormals();
  const top=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({color:0xb7caed,roughness:.9,side:THREE.DoubleSide}));
  top.name=`${mesh.name}-restored-top`;scene.add(top);top.updateMatrixWorld(true);return top;
}

function planPosition(p, upper) {
  return new THREE.Vector3((p.x*22.2434-289)*.0354+581.83-(upper?603.5:598.5),0,
    -(60.49-(p.y*19.1158-231)*.035)+(upper?53.5:34));
}

// Fit the tabletop's long direction and sample the centre of each cross-section.
// Then raycast only that named tabletop so legs and neighbouring tables cannot
// attract labels. Equal fractions of the sampled arc give equal spacing.
function tableCentres(mesh, count, first, last) {
  mesh.updateWorldMatrix(true,false);
  const position=mesh.geometry.attributes.position, points=[];
  const box=new THREE.Box3().setFromObject(mesh), top=box.max.y;
  for(let i=0;i<position.count;i++) {
    const p=new THREE.Vector3().fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);
    if(p.y>top-.002) points.push(p);
  }
  if(points.length<3) return [];
  const centre=points.reduce((s,p)=>s.add(p),new THREE.Vector3()).multiplyScalar(1/points.length);
  let xx=0,zz=0,xz=0;
  for(const p of points){const x=p.x-centre.x,z=p.z-centre.z;xx+=x*x;zz+=z*z;xz+=x*z}
  const angle=.5*Math.atan2(2*xz,xx-zz), axis=new THREE.Vector3(Math.cos(angle),0,Math.sin(angle));
  let min=Infinity,max=-Infinity;
  for(const p of points){const t=p.clone().sub(centre).dot(axis);min=Math.min(min,t);max=Math.max(max,t)}
  const bins=Array.from({length:64},()=>[]);
  for(const p of points){const t=p.clone().sub(centre).dot(axis);bins[Math.min(63,Math.floor((t-min)/(max-min)*64))].push(p)}
  const path=bins.filter(b=>b.length).map(b=>b.reduce((s,p)=>s.add(p),new THREE.Vector3()).multiplyScalar(1/b.length));
  if(path.length<2)return [];
  if(first.distanceToSquared(path[0])+last.distanceToSquared(path.at(-1))>
     first.distanceToSquared(path.at(-1))+last.distanceToSquared(path[0])) path.reverse();
  // Fit a circle to the sampled centreline, so equal steps follow arc length
  // instead of the uneven spacing of SketchUp's triangulation vertices.
  let sx=0,sz=0,sxx=0,szz=0,sxz=0,sq=0,sxq=0,szq=0;
  for(const p of path){const x=p.x-centre.x,z=p.z-centre.z,q=x*x+z*z;sx+=x;sz+=z;sxx+=x*x;szz+=z*z;sxz+=x*z;sq+=q;sxq+=x*q;szq+=z*q}
  const n=path.length, a=sxx-sx*sx/n,b=sxz-sx*sz/n,c=szz-sz*sz/n;
  const u=(sxq-sx*sq/n)/2,v=(szq-sz*sq/n)/2,det=a*c-b*b;
  let circular=null;
  if(Math.abs(det)>1e-8){
    const cx=centre.x+(u*c-v*b)/det,cz=centre.z+(v*a-u*b)/det;
    const radius=path.reduce((sum,p)=>sum+Math.hypot(p.x-cx,p.z-cz),0)/n;
    let start=Math.atan2(path[0].z-cz,path[0].x-cx),end=start;
    for(let i=1;i<path.length;i++){let q=Math.atan2(path[i].z-cz,path[i].x-cx);while(q-end>Math.PI)q-=2*Math.PI;while(q-end< -Math.PI)q+=2*Math.PI;end=q}
    if(radius<100&&Math.abs(end-start)<Math.PI)circular={cx,cz,radius,start,end};
  }
  const lengths=[0];for(let i=1;i<path.length;i++)lengths.push(lengths.at(-1)+path[i].distanceTo(path[i-1]));
  const probe=new THREE.Raycaster(), result=[];
  for(let i=0;i<count;i++){
    const d=lengths.at(-1)*(i+.5)/count;let j=1;while(j<lengths.length-1&&lengths[j]<d)j++;
    const t=(d-lengths[j-1])/(lengths[j]-lengths[j-1]||1);
    const target=path[j-1].clone().lerp(path[j],t);
    if(circular){const q=circular.start+(circular.end-circular.start)*(i+.5)/count;target.x=circular.cx+Math.cos(q)*circular.radius;target.z=circular.cz+Math.sin(q)*circular.radius}
    let hit=null,backup=null;
    for(let ring=0;ring<=9&&!hit;ring++)for(let k=0;k<(ring?16:1);k++){
      const a=k*Math.PI/8,r=ring*.04,x=target.x+Math.cos(a)*r,z=target.z+Math.sin(a)*r;
      probe.set(new THREE.Vector3(x,top+.2,z),DOWN);probe.far=.4;
      const candidate=probe.intersectObject(mesh,false)[0];if(!candidate)continue;
      backup??=candidate;let fits=true;
      // Check the whole circular label footprint rather than just its centre.
      for(let j=0;j<12;j++){
        const q=j*Math.PI/6;probe.set(new THREE.Vector3(x+Math.cos(q)*.125,top+.2,z+Math.sin(q)*.125),DOWN);
        if(!probe.intersectObject(mesh,false).length){fits=false;break}
      }
      if(fits){hit=candidate;break}
    }
    hit??=backup;
    if(hit)result.push(hit.point);else result.push(null);
  }
  return result;
}

export function createPlanMarkers({scene,objects,upper,texture,markers}) {
  const points=window.VISUAL_POINTS||[], records=window.MAP_POINTS||[];
  const all=points.concat(records.filter(p=>Number(p.workId)===94&&!points.some(v=>Number(v.workId)===94)));
  const seen=new Set(), grouped=new Set(TABLES.flatMap(([,ids])=>ids));
  const probe=new THREE.Raycaster(), normalMatrix=new THREE.Matrix3();
  const diagnostics={placed:[],missing:[]};
  function add(id, point, normal, size, allowDuplicate=false) {
    if(seen.has(id)&&!allowDuplicate)return;
    const material=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
    const marker=new THREE.Mesh(new THREE.PlaneGeometry(size,size),material);
    marker.position.copy(point).addScaledVector(normal,.025);
    marker.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    marker.userData={id,normal:material.map,highlight:texture(id,true)};
    scene.add(marker);markers.push(marker);seen.add(id);diagnostics.placed.push(id);
  }
  if(!upper){
    // SVG polygons 1084–1086: the three freestanding panels for work 20.
    // The plan supplies their footprints; height follows the existing
    // 2.8 m freestanding-display convention pending a specific dimension.
    const material=new THREE.MeshStandardMaterial({color:0xc5d3ed,roughness:.9,side:THREE.DoubleSide});
    const planXY=(x,y)=>planPosition({x:x/22.2434,y:y/19.1158},false);
    const panelRanges=[[1014.26,1070.95],[1077.49,1134.18],[1140.72,1197.41]];
    for(let i=0;i<panelRanges.length;i++){
      const [start,end]=panelRanges[i],at=planXY((485.83+491.52)/2,(start+end)/2);
      const panel=new THREE.Mesh(new THREE.BoxGeometry((491.52-485.83)*.0354,2.8,(end-start)*.035),material);
      panel.name=`plan-panel-20-${i+1}`;panel.position.set(at.x,.969+1.4,at.z);
      scene.add(panel);panel.updateMatrixWorld(true);objects.push(panel);
      if(i===1)add('20',new THREE.Vector3(at.x+(491.52-485.83)*.0354/2,2.669,at.z),new THREE.Vector3(1,0,0),.36);
    }
    // SVG rectangles at (1119.54, 1044.02) and (1119.54, 1075.39)
    // are two separate plinths with the same artwork number.
    for(const [i,y] of [1044.02,1075.39].entries()){
      const at=planXY(1119.54+9.6/2,y+9.6/2),width=9.6*.0354,depth=9.6*.035;
      const stand=new THREE.Mesh(new THREE.BoxGeometry(width,1,depth),material);
      stand.name=`plan-pedestal-8-${i+1}`;stand.position.set(at.x,.969+.5,at.z);
      scene.add(stand);stand.updateMatrixWorld(true);objects.push(stand);
      add('8',new THREE.Vector3(at.x,1.969,at.z),UP,Math.min(.22,width*.7),true);
    }
  }
  if(upper){
    // Calibrate this corner against the actual *inside* faces. The source
    // model's outer wall is deeper than the plan's interior boundary.
    const shell=objects.find(o=>o.name==='Geom3D009'),leftWall=objects.find(o=>o.name==='Geom3D008');
    let leftX=-15.736,backZ=-4.74;
    if(shell){probe.set(new THREE.Vector3(-12,2.669,-2),new THREE.Vector3(0,0,-1));probe.near=.01;probe.far=8;const hit=probe.intersectObject(shell,false)[0];if(hit)backZ=hit.point.z}
    if(leftWall){probe.set(new THREE.Vector3(-10,2.669,-3),new THREE.Vector3(-1,0,0));probe.near=.01;probe.far=12;const hit=probe.intersectObject(leftWall,false)[0];if(hit)leftX=hit.point.x}
    const cornerPosition=(x,y)=>new THREE.Vector3(leftX+(x-461.46)*.0354,0,backZ+(y-248.22)*.035);
    // Four plinths already exist in the model. Move each whole mesh to the
    // centre of its corresponding SVG rectangle instead of adding duplicates.
    const plinths=[
      ['140','Geom3D_1653',510.08,331.45],
      ['81','Geom3D_1652',526.51,286.44],
      ['80','Geom3D_1651',578.97,304.02],
      ['65','Geom3D_1650',627.75,284.10],
    ];
    for(const [id,name,x,y] of plinths){
      const stand=objects.find(o=>o.name===name);if(!stand){diagnostics.missing.push(id);continue}
      const target=cornerPosition(x,y);
      const box=new THREE.Box3().setFromObject(stand),center=box.getCenter(new THREE.Vector3());
      stand.position.x+=target.x-center.x;stand.position.z+=target.z-center.z;stand.updateMatrixWorld(true);
      const moved=new THREE.Box3().setFromObject(stand);
      add(id,new THREE.Vector3(target.x,moved.max.y,target.z),UP,.24);
    }
    for(const id of ['60','148','149','16']){
      const p=all.find(p=>String(Number(p.workId))===id);if(!p)continue;
      const position=cornerPosition(p.x*22.2434,248.22);position.y=2.669;
      add(id,position,new THREE.Vector3(0,0,1),.36);
    }
    const p79=all.find(p=>Number(p.workId)===79);
    if(p79){const position=cornerPosition(461.46,p79.y*19.1158);position.y=2.669;add('79',position,new THREE.Vector3(1,0,0),.36)}
    // 33 is on the outside face of the angled end panel, not the recessed
    // interior surface. The named mesh is the panel's exposed face.
    const endPanel=objects.find(o=>o.name==='Geom3D_942'),p33=all.find(p=>Number(p.workId)===33);
    if(endPanel&&p33){
      const base=planPosition(p33,true);base.y=2.669;
      probe.set(base.clone().add(new THREE.Vector3(-3,0,0)),new THREE.Vector3(1,0,0));probe.near=.01;probe.far=6;
      const hit=probe.intersectObject(endPanel,false)[0];
      if(hit?.face){normalMatrix.getNormalMatrix(endPanel.matrixWorld);const normal=hit.face.normal.clone().applyMatrix3(normalMatrix).normalize();if(normal.x>0)normal.negate();add('33',hit.point,normal,.36)}
    }
  }
  if(upper)for(const [name,ids] of TABLES){
    let mesh=objects.find(o=>o.name===name);
    const existing=ids.map(id=>all.find(p=>+p.workId===id));
    if(!mesh||!existing[0]||!existing.at(-1)){console.warn('Missing table or endpoint',name,!!mesh,!!existing[0],!!existing.at(-1));diagnostics.missing.push(...ids);continue}
    const locations=tableCentres(mesh,ids.length,planPosition(existing[0],true),planPosition(existing.at(-1),true));
    ids.forEach((id,i)=>{if(locations[i])add(String(id),locations[i],UP,.18);else diagnostics.missing.push(id)});
  }
  if(upper){
    const source=objects.find(o=>o.name==='Geom3D082'),p=all.find(p=>+p.workId===84);
    if(source&&p){
      const target=planPosition(p,true),at=tableCentres(source,1,target,target)[0];
      if(at)add('84',at,UP,.18);
    }
  }
  for(const p of all){
    const n=Number(p.workId),id=String(n),sx=p.x*22.2434,sy=p.y*19.1158;
    if(seen.has(id)||upper&&grouped.has(n))continue;
    if(upper?(sx<444||sx>1966||sy<231||sy>573):(sx<289||sx>1235||sy<704||sy>1272))continue;
    const base=planPosition(p,upper);let best=null;
    if(TOP_IDS.has(n)){
      const named=objects.find(o=>o.name===`plan-pedestal-${id}`);
      if(named){const box=new THREE.Box3().setFromObject(named);best={point:new THREE.Vector3((box.min.x+box.max.x)/2,box.max.y,(box.min.z+box.max.z)/2),normal:UP}}
      else for(let ring=0;ring<=6&&!best;ring++)for(let i=0;i<(ring?24:1);i++){
        const angle=i*Math.PI/12,r=ring*.12;probe.set(new THREE.Vector3(base.x+Math.cos(angle)*r,3.6,base.z+Math.sin(angle)*r),DOWN);probe.near=.01;probe.far=2.45;
        for(const hit of probe.intersectObjects(objects,false)){
          if(!hit.face||hit.point.y>2.8||hit.point.y<1.15)continue;
          normalMatrix.getNormalMatrix(hit.object.matrixWorld);const normal=hit.face.normal.clone().applyMatrix3(normalMatrix).normalize();
          if(Math.abs(normal.y)<.9)continue;best={point:hit.point,normal:UP};break;
        }if(best)break;
      }
    } else {
      // Cast inwards from outside the display instead of casting from inside it.
      // The visible face therefore faces the free approach rather than the cavity.
      base.y=upper?2.669:2.7;
      for(let i=0;i<48;i++){
        const a=i*Math.PI/24,out=new THREE.Vector3(Math.cos(a),0,Math.sin(a));
        probe.set(base.clone().addScaledVector(out,2),out.clone().negate());probe.near=.01;probe.far=4;
        for(const hit of probe.intersectObjects(objects,false)){
          if(!hit.face)continue;normalMatrix.getNormalMatrix(hit.object.matrixWorld);
          const normal=hit.face.normal.clone().applyMatrix3(normalMatrix).normalize();
          if(Math.abs(normal.y)>.3)continue;if(normal.dot(out)<0)normal.negate();
          if(markers.some(marker=>marker.position.distanceTo(hit.point)<.32))continue;
          const distance=hit.point.distanceTo(base);if(!best||distance<best.distance)best={point:hit.point,normal,distance};break;
        }
      }
    }
    if(!best&&TOP_IDS.has(n)){
      // The source model omits some ordinary plinths shown on the plan.
      // Use a simple stand at the plan coordinate until detailed dimensions
      // or a dedicated model are available.
      const stand=new THREE.Mesh(new THREE.BoxGeometry(.6,1,.6),new THREE.MeshStandardMaterial({color:0xd7e3f7,roughness:.9}));
      stand.name=`plan-fallback-pedestal-${id}`;stand.position.set(base.x,1.469,base.z);
      scene.add(stand);stand.updateMatrixWorld(true);objects.push(stand);
      best={point:new THREE.Vector3(base.x,1.969,base.z),normal:UP};
      diagnostics.approximate??=[];diagnostics.approximate.push(id);
    }
    if(best)add(id,best.point,best.normal,TOP_IDS.has(n)?.24:.36);else diagnostics.missing.push(n);
  }
  window.markerPlacementDiagnostics=diagnostics;
  console.info('Artwork marker placement',diagnostics);
}
