import * as THREE from './assets/three.module.js';
import {D_ANCHORS} from './assets/d-anchors.js';

export function addDMarkers({scene,objects,markers,texture}) {
  const missing=[],placed=[],probe=new THREE.Raycaster();
  function add(id,point,normal,size=.32){
    const material=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
    const marker=new THREE.Mesh(new THREE.PlaneGeometry(size,size),material);
    marker.position.copy(point).addScaledVector(normal,.025);
    marker.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    marker.userData={id,normal:material.map,highlight:texture(id,true)};
    scene.add(marker);markers.push(marker);placed.push(id);
  }
  for(const anchor of D_ANCHORS){
    const mesh=objects.find(o=>o.name===anchor.mesh);
    if(!mesh){missing.push(`${anchor.id}: ${anchor.mesh}`);continue}
    const point=new THREE.Vector3(...anchor.point),normal=new THREE.Vector3(...anchor.normal).normalize();
    probe.set(point.clone().addScaledVector(normal,.5),normal.clone().negate());probe.near=.01;probe.far=1;
    const hit=probe.intersectObject(mesh,false)[0];
    if(!hit||hit.point.distanceTo(point)>.15){missing.push(`${anchor.id}: 展面`);continue}
    add(anchor.id,hit.point,normal);
  }
  // The opposite-facing panels are distinct meshes in the model.
  for(const [id,name,x,z] of [['120','Geom3D_036',13.19,9.10],['119','Geom3D_096',14.49,11.90]]){
    const mesh=objects.find(o=>o.name===name),direction=new THREE.Vector3(.89,.17,-.42).normalize();
    if(!mesh){missing.push(`${id}: 展板`);continue}
    const target=new THREE.Vector3(x,2.669,z);probe.set(target.clone().addScaledVector(direction,-3),direction);probe.near=.01;probe.far=6;
    const hit=probe.intersectObject(mesh,false)[0];if(!hit?.face){missing.push(`${id}: 展面`);continue}
    const normal=hit.face.normal.clone().applyMatrix3(new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld)).normalize();
    if(normal.dot(direction)>0)normal.negate();add(id,hit.point,normal);
  }
  const material=new THREE.MeshStandardMaterial({color:0xd7e3f7,roughness:.9});
  const map=(x,y)=>new THREE.Vector3((x-289)*.0354+581.83-620,0,-(60.49-(y-231)*.035)+28);
  // User confirmed these are ordinary plinths; footprint comes from SVG.
  for(const [id,x,y,w,d] of [['85',1861.86,1567.33,32.99,34.76],['86',1368.965,1406.715,30.41,32.99]]){
    const pos=map(x,y),mesh=new THREE.Mesh(new THREE.BoxGeometry(w*.0354,1,d*.035),material);
    mesh.name=`d-plinth-${id}`;mesh.position.set(pos.x,1.469,pos.z);scene.add(mesh);mesh.updateMatrixWorld(true);objects.push(mesh);
    add(id,new THREE.Vector3(pos.x,1.969,pos.z),new THREE.Vector3(0,1,0),.24);
  }
  // The five equal cubes and their spacing follow the five SVG squares.
  const widths=[1651.85,1662.32,1672.79,1683.26,1693.74],side=6.98*.0354;
  widths.forEach((x,i)=>{const p=map(x+6.98/2,1592.84+6.98/2),cube=new THREE.Mesh(new THREE.BoxGeometry(side,side,side),material);cube.name=`d-work-5-${i+1}`;cube.position.set(p.x,.969+side/2,p.z);scene.add(cube);cube.updateMatrixWorld(true);objects.push(cube);if(i===2)add('5',new THREE.Vector3(p.x,.969+side,p.z),new THREE.Vector3(0,1,0),.15)});
  const audit={placed,missing};window.dMarkerDiagnostics=audit;console.info('D exhibition labels',audit);return audit;
}
