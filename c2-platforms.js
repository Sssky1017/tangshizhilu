import * as THREE from './assets/three.module.js';

// Footprints are taken directly from the three rectangles in the supplied SVG.
// The caller supplies its calibrated SVG-to-world transform and label factory.
export function addC2Platforms({scene,objects,planToWorld,addLabel,groundY}) {
  const definitions=[
    {id:'19',x:1323,y:801.95,width:113.13,depth:342.97},
    {id:'136',x:1470.47,y:803.29,width:226.79,depth:127.56},
    {id:'18',x:1470.47,y:1016.72,width:226.79,depth:127.56},
  ];
  const material=new THREE.MeshStandardMaterial({color:0xd7e3f7,roughness:.9});
  return definitions.map(item=>{
    const a=planToWorld(item.x,item.y),b=planToWorld(item.x+item.width,item.y+item.depth);
    const width=Math.abs(b.x-a.x),depth=Math.abs(b.z-a.z);
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(width,.5,depth),material);
    mesh.name=`c2-platform-${item.id}`;mesh.position.set((a.x+b.x)/2,groundY+.25,(a.z+b.z)/2);
    scene.add(mesh);mesh.updateMatrixWorld(true);objects.push(mesh);
    addLabel(item.id,new THREE.Vector3(mesh.position.x,groundY+.5,mesh.position.z));
    return mesh;
  });
}
