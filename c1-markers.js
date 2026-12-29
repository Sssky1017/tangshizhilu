import * as THREE from './assets/three.module.js';

export function addC1Markers({scene,objects,markers,texture}) {
  const wall=objects.find(object=>object.name==='Geom3D008');
  if(!wall)return {missing:['143：东侧墙面']};
  const ray=new THREE.Raycaster(new THREE.Vector3(16,2.669,-1.22),new THREE.Vector3(1,0,0),.01,4);
  const hit=ray.intersectObject(wall,false)[0];
  if(!hit)return {missing:['143：东侧墙面']};
  const id='143',normal=new THREE.Vector3(-1,0,0);
  const material=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
  const marker=new THREE.Mesh(new THREE.PlaneGeometry(.32,.32),material);
  marker.position.copy(hit.point).addScaledVector(normal,.025);
  marker.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
  marker.userData={id,normal:material.map,highlight:texture(id,true)};
  scene.add(marker);markers.push(marker);
  // The user confirmed these five SVG footprints are ordinary plinths.
  // Align the right-hand SVG interior boundary with the model's inner wall.
  const stands=[['135','Geom3D129',1871.80,885.40],['104','Geom3D128',1833.44,947.99],['77','Geom3D127',1871.54,948.15],['103','Geom3D126',1909.79,947.99],['78','Geom3D125',1871.53,1014.25]];
  const innerWallX=hit.point.x;
  for(const [id,name,x,y] of stands){
    const px=innerWallX+(x-1948.92)*.0354,pz=-(60.49-(y-231)*.035)+28;
    const stand=objects.find(o=>o.name===name);if(!stand){console.warn(`C1 ${id}: 原模型缺少展台`);continue}
    const before=new THREE.Box3().setFromObject(stand),center=before.getCenter(new THREE.Vector3());
    stand.position.x+=px-center.x;stand.position.z+=pz-center.z;stand.updateMatrixWorld(true);
    const top=new THREE.Box3().setFromObject(stand).max.y;
    const labelMaterial=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
    const label=new THREE.Mesh(new THREE.PlaneGeometry(.24,.24),labelMaterial);label.rotation.x=-Math.PI/2;label.position.set(px,top+.025,pz);
    label.userData={id,normal:labelMaterial.map,highlight:texture(id,true)};scene.add(label);markers.push(label);
  }
  // The user confirmed these are plinths against the western wall. Their
  // SVG rectangles are 11.34 × 28.35 units; align with the model's inner
  // face instead of relying on the outer shell position.
  for(const [id,name,y] of [['150','Geom3D132',626.625],['151','Geom3D131',677.815],['156','Geom3D130',728.995]]){
    const z=-(60.49-(y-231)*.035)+28;
    const wallProbe=new THREE.Raycaster(new THREE.Vector3(16,2.669,z),new THREE.Vector3(-1,0,0),.01,4);
    const wallHit=wallProbe.intersectObjects(objects,false).find(h=>h.object.name==='Geom3D009');
    if(!wallHit){console.warn(`C1 ${id}: 没有找到内墙`);continue}
    const stand=objects.find(o=>o.name===name);if(!stand){console.warn(`C1 ${id}: 原模型缺少展台`);continue}
    const box=new THREE.Box3().setFromObject(stand),center=box.getCenter(new THREE.Vector3()),width=box.max.x-box.min.x,px=wallHit.point.x+width/2;
    stand.position.x+=px-center.x;stand.position.z+=z-center.z;stand.updateMatrixWorld(true);
    const top=new THREE.Box3().setFromObject(stand).max.y;
    const labelMaterial=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
    const label=new THREE.Mesh(new THREE.PlaneGeometry(.24,.24),labelMaterial);label.rotation.x=-Math.PI/2;label.position.set(px,top+.025,z);
    label.userData={id,normal:labelMaterial.map,highlight:texture(id,true)};scene.add(label);markers.push(label);
  }
  return {missing:[]};
}
