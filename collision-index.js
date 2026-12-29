import * as THREE from './assets/three.module.js';

// Index vertical model triangles once; movement only checks nearby cells.
export async function buildCollisionIndex(objects, onProgress=()=>{}) {
  const cells=new Map(),cellSize=2,seen=new Set();let count=0;
  const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),ab=new THREE.Vector3(),ac=new THREE.Vector3(),normal=new THREE.Vector3();
  let lastYield=performance.now();
  for(let oi=0;oi<objects.length;oi++){
    const object=objects[oi],geometry=object.geometry,position=geometry?.attributes?.position;
    if(!object.isMesh||!position)continue;
    object.updateWorldMatrix(true,false);const index=geometry.index,total=index?index.count:position.count;
    for(let i=0;i+2<total;i+=3){
      const ia=index?index.getX(i):i,ib=index?index.getX(i+1):i+1,ic=index?index.getX(i+2):i+2;
      a.fromBufferAttribute(position,ia).applyMatrix4(object.matrixWorld);
      b.fromBufferAttribute(position,ib).applyMatrix4(object.matrixWorld);
      c.fromBufferAttribute(position,ic).applyMatrix4(object.matrixWorld);
      const minY=Math.min(a.y,b.y,c.y),maxY=Math.max(a.y,b.y,c.y);
      if(maxY<1||minY>6)continue;
      ab.subVectors(b,a);ac.subVectors(c,a);normal.crossVectors(ab,ac);
      const length=normal.length();if(length<1e-10||Math.abs(normal.y)/length>.9)continue;
      const minX=Math.floor(Math.min(a.x,b.x,c.x)/cellSize),maxX=Math.floor(Math.max(a.x,b.x,c.x)/cellSize);
      const minZ=Math.floor(Math.min(a.z,b.z,c.z)/cellSize),maxZ=Math.floor(Math.max(a.z,b.z,c.z)/cellSize);
      const triangle=[a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z,minY,maxY];
      for(let x=minX;x<=maxX;x++)for(let z=minZ;z<=maxZ;z++){const key=`${x},${z}`;if(!cells.has(key))cells.set(key,[]);cells.get(key).push(triangle)}count++;
      if((i%6144===0)&&performance.now()-lastYield>12){onProgress(oi+1,objects.length);await new Promise(r=>setTimeout(r,0));lastYield=performance.now()}
    }
  }
  const ray=new THREE.Ray(),hit=new THREE.Vector3(),v1=new THREE.Vector3(),v2=new THREE.Vector3(),v3=new THREE.Vector3();
  return {
    triangleCount:count,cellCount:cells.size,
    blocked(origin,direction,distance){
      ray.set(origin,direction);seen.clear();const end=origin.clone().addScaledVector(direction,distance);
      const minX=Math.floor(Math.min(origin.x,end.x)/cellSize),maxX=Math.floor(Math.max(origin.x,end.x)/cellSize),minZ=Math.floor(Math.min(origin.z,end.z)/cellSize),maxZ=Math.floor(Math.max(origin.z,end.z)/cellSize);
      for(let x=minX;x<=maxX;x++)for(let z=minZ;z<=maxZ;z++)for(const t of cells.get(`${x},${z}`)||[]){
        if(seen.has(t)||origin.y<t[9]-.001||origin.y>t[10]+.001)continue;seen.add(t);
        v1.set(t[0],t[1],t[2]);v2.set(t[3],t[4],t[5]);v3.set(t[6],t[7],t[8]);
        if(ray.intersectTriangle(v1,v2,v3,false,hit)){const d2=hit.distanceToSquared(origin);if(d2>=.03*.03&&d2<=distance*distance)return true;}
      }return false;
    }
  };
}
