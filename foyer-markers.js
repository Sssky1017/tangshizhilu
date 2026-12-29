import * as THREE from './assets/three.module.js';

export function addFoyerMarkers({scene,objects,markers,texture}) {
  const missing=[];
  function add(id,point,normal,size){
    const material=new THREE.MeshBasicMaterial({map:texture(id,false),transparent:true,side:THREE.DoubleSide,depthWrite:false});
    const marker=new THREE.Mesh(new THREE.PlaneGeometry(size,size),material);
    marker.position.copy(point).addScaledVector(normal,.025);
    marker.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    marker.userData={id,normal:material.map,highlight:texture(id,true)};
    scene.add(marker);markers.push(marker);
  }
  for(const [id,name,size] of [['7','Geom3D124',.3],['61','Geom3D_1648',.2],['61','Geom3D_1649',.2]]){
    const object=objects.find(o=>o.name===name);if(!object){missing.push(`${id}:${name}`);continue}
    const box=new THREE.Box3().setFromObject(object),center=box.getCenter(new THREE.Vector3());
    add(id,new THREE.Vector3(center.x,box.max.y,center.z),new THREE.Vector3(0,1,0),size);
  }
  const walls=[
    ['25','Geom3D093',new THREE.Vector3(2.8668,2.669,-.325),new THREE.Vector3(0,0,-1)],
    ['27','Geom3D077',new THREE.Vector3(6.0,2.669,.235),new THREE.Vector3(1,0,0)],
  ];
  const ray=new THREE.Raycaster(),matrix=new THREE.Matrix3();
  for(const [id,name,origin,direction] of walls){
    const object=objects.find(o=>o.name===name);if(!object){missing.push(`${id}:${name}`);continue}
    ray.set(origin,direction);ray.near=.01;ray.far=5;const hit=ray.intersectObject(object,false)[0];
    if(!hit?.face){missing.push(`${id}:surface`);continue}
    matrix.getNormalMatrix(object.matrixWorld);const normal=hit.face.normal.clone().applyMatrix3(matrix).normalize();
    if(normal.dot(direction)>0)normal.negate();add(id,hit.point,normal,.36);
  }
  console.info('Foyer marker audit', {missing});return {missing};
}
