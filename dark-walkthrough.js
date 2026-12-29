import * as THREE from './assets/three.module.js';

// Trace where vertical surfaces meet the floor, then lift the lines slightly
// above it to avoid depth-buffer fighting with the ground plane.
export function addGroundContactContours(scene,meshes,groundY=.969) {
  const sliceY=groundY+.005,drawY=groundY+.012,vertices=[];
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),normal=new THREE.Vector3(),ab=new THREE.Vector3(),ac=new THREE.Vector3(),box=new THREE.Box3();
  for(const mesh of meshes){
    const geometry=mesh.geometry,position=geometry?.attributes?.position;if(!position)continue;
    mesh.updateWorldMatrix(true,false);if(!geometry.boundingBox)geometry.computeBoundingBox();box.copy(geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
    if(box.min.y>sliceY||box.max.y<sliceY)continue;
    const index=geometry.index,total=index?index.count:position.count;
    for(let i=0;i+2<total;i+=3){
      a.fromBufferAttribute(position,index?index.getX(i):i).applyMatrix4(mesh.matrixWorld);
      b.fromBufferAttribute(position,index?index.getX(i+1):i+1).applyMatrix4(mesh.matrixWorld);
      c.fromBufferAttribute(position,index?index.getX(i+2):i+2).applyMatrix4(mesh.matrixWorld);
      if(Math.min(a.y,b.y,c.y)>sliceY||Math.max(a.y,b.y,c.y)<sliceY)continue;
      ab.subVectors(b,a);ac.subVectors(c,a);normal.crossVectors(ab,ac);const length=normal.length();
      if(length<1e-9||Math.abs(normal.y)/length>.85)continue;
      const points=[];
      for(const [p,q] of [[a,b],[b,c],[c,a]]){
        if((p.y<=sliceY&&q.y>sliceY)||(q.y<=sliceY&&p.y>sliceY)){
          const t=(sliceY-p.y)/(q.y-p.y);points.push([p.x+(q.x-p.x)*t,p.z+(q.z-p.z)*t]);
        }
      }
      if(points.length===2&&Math.hypot(points[0][0]-points[1][0],points[0][1]-points[1][1])>.01)
        vertices.push(points[0][0],drawY,points[0][1],points[1][0],drawY,points[1][1]);
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  const lines=new THREE.LineSegments(geometry,new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.9,depthWrite:false}));
  lines.name='ground-contact-outlines';lines.raycast=()=>{};scene.add(lines);return lines;
}

// Keep labels interactive and recolour the spatial geometry only.
export function applyDarkWalkthrough(scene,markers) {
  scene.background=new THREE.Color(0x000000);
  const black=new THREE.MeshBasicMaterial({color:0x000000,side:THREE.DoubleSide});
  const white=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.88});
  const labelSet=new Set(markers);
  const meshes=[];
  scene.traverse(object=>{
    if(object.isLineSegments){object.material=white;return}
    if(object.isMesh&&!labelSet.has(object))meshes.push(object);
  });
  for(const mesh of meshes){
    mesh.material=black;
    if(mesh.children.some(child=>child.isLineSegments))continue;
    const count=(mesh.geometry.index?.count||mesh.geometry.attributes.position?.count||0)/3;
    if(count>=100000)continue;
    let geometry=new THREE.EdgesGeometry(mesh.geometry,28);
    if(count>=20000){
      const p=geometry.getAttribute('position'),kept=[],a=new THREE.Vector3(),b=new THREE.Vector3();
      for(let i=0;i<p.count;i+=2){a.fromBufferAttribute(p,i);b.fromBufferAttribute(p,i+1);if(a.distanceToSquared(b)>=.09)kept.push(a.x,a.y,a.z,b.x,b.y,b.z)}
      geometry.dispose();geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(kept,3));
    }
    const lines=new THREE.LineSegments(geometry,white);
    lines.raycast=()=>{};mesh.add(lines);
  }
  addGroundContactContours(scene,meshes);
}
