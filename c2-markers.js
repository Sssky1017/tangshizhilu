import * as THREE from './assets/three.module.js';

// Work 108 is on the south wall of C2. Cast from within the hall toward
// the wall so the marker is placed on the visible interior face.
export function addC2WallMarkers({scene,objects,markers,texture}) {
  const wall=objects.find(o=>o.name==='Geom3D009');
  if(!wall)return {missing:['108：南侧墙面']};
  const ray=new THREE.Raycaster(new THREE.Vector3(11.1,2.669,0),new THREE.Vector3(0,0,1),.01,4);
  const hit=ray.intersectObject(wall,false)[0];
  if(!hit)return {missing:['108：南侧墙面']};
  const id='108',normal=new THREE.Vector3(0,0,-1);
  const material=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
  const marker=new THREE.Mesh(new THREE.PlaneGeometry(.32,.32),material);
  marker.position.copy(hit.point).addScaledVector(normal,.025);
  marker.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
  marker.userData={id,normal:material.map,highlight:texture(id,true)};
  scene.add(marker);markers.push(marker);
  const missing=[];
  function wallLabel(id,origin,direction,allowed){
    const probe=new THREE.Raycaster(origin,direction,.01,5);
    const target=probe.intersectObjects(objects,false).find(h=>allowed.includes(h.object.name));
    if(!target){missing.push(`${id}：墙面`);return null}
    const outward=direction.clone().negate(),mat=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
    const label=new THREE.Mesh(new THREE.PlaneGeometry(.32,.32),mat);
    label.position.copy(target.point).addScaledVector(outward,.025);label.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),outward);
    label.userData={id,normal:mat.map,highlight:texture(id,true)};scene.add(label);markers.push(label);return target;
  }
  const z138=-(60.49-(902.1-231)*.035)+28;
  wallLabel('138',new THREE.Vector3(11,2.669,z138),new THREE.Vector3(1,0,0),['Geom3D008']);
  const z3=-(60.49-(1015.52-231)*.035)+28;
  const standWall=wallLabel('3',new THREE.Vector3(11,2.669,z3),new THREE.Vector3(1,0,0),['Geom3D008']);
  if(standWall){
    // The user confirmed this is a wall work with a plinth; footprint from SVG.
    const width=8.73*.0354,depth=15.71*.035;
    const stand=new THREE.Mesh(new THREE.BoxGeometry(width,1,depth),new THREE.MeshStandardMaterial({color:0xd7e3f7,roughness:.9}));
    stand.name='c2-wall-plinth-3';stand.position.set(standWall.point.x-width/2,1.469,z3);
    scene.add(stand);stand.updateMatrixWorld(true);objects.push(stand);
  }
  // The two works share the southern interior wall and sit side by side.
  for(const [id,x] of [['109',12.35],['144',12.82]])
    wallLabel(id,new THREE.Vector3(x,2.669,0),new THREE.Vector3(0,0,1),['Geom3D009']);
  // Work 1 occupies four SVG-marked display areas on each of three walls.
  const groupX=[1295.575,1377.775,1459.985,1542.185];
  const groupY=[861.0,943.2,1025.4,1107.6];
  for(const svgX of groupX){
    const x=(svgX-289)*.0354+581.83-620;
    wallLabel('1',new THREE.Vector3(x,2.669,-12),new THREE.Vector3(0,0,-1),['Geom3D009']);
    wallLabel('1',new THREE.Vector3(x,2.669,0),new THREE.Vector3(0,0,1),['Geom3D009']);
  }
  for(const svgY of groupY){
    const z=-(60.49-(svgY-231)*.035)+28;
    wallLabel('1',new THREE.Vector3(-2,2.669,z),new THREE.Vector3(-1,0,0),['Geom3D061','Geom3D009','Geom3D059']);
  }
  return {missing};
}
