import * as THREE from './assets/three.module.js';
const next=new THREE.Vector3(),axis=new THREE.Vector3();

// Try the intended direction first, then slide along an obstruction.
export function moveWithSliding(position,direction,distance,blocked,bounds) {
  const inside=p=>!bounds||(p.x>=bounds[0]&&p.x<=bounds[1]&&p.z>=bounds[2]&&p.z<=bounds[3]);
  next.copy(position).addScaledVector(direction,distance);
  if(inside(next)&&!blocked(position,direction,.35)){position.copy(next);return true}
  let moved=false;
  for(const component of ['x','z']){
    const delta=direction[component]*distance;if(Math.abs(delta)<1e-7)continue;
    axis.set(component==='x'?Math.sign(delta):0,0,component==='z'?Math.sign(delta):0);
    next.copy(position);next[component]+=delta;
    if(inside(next)&&!blocked(position,axis,.35)){position.copy(next);moved=true}
  }
  return moved;
}
