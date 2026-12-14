import * as THREE from 'three';

// Background cabins are deliberately non-interactive and use shared, inexpensive materials.
export function addNeighbours(root) {
 const materials={ wall:new THREE.MeshStandardMaterial({color:'#263940',roughness:.95}), wall2:new THREE.MeshStandardMaterial({color:'#273634',roughness:.95}), timber:new THREE.MeshStandardMaterial({color:'#624637',roughness:.86}), edge:new THREE.MeshStandardMaterial({color:'#29312f',roughness:.8}), upholstery:new THREE.MeshStandardMaterial({color:'#5b5b4c',roughness:.94}), plants:new THREE.MeshStandardMaterial({color:'#435c49',roughness:1}), light:new THREE.MeshBasicMaterial({color:'#ffe4b9'}), screen:new THREE.MeshBasicMaterial({color:'#52706c'}), glass:new THREE.MeshBasicMaterial({color:'#a9d4df'}), windowFrame:new THREE.MeshStandardMaterial({color:'#2b3330'})};
 const geometry=new THREE.BoxGeometry(1,1,1), bulbGeometry=new THREE.SphereGeometry(.065,10,8);
 function cube(group,w,h,d,x,y,z,material){const mesh=new THREE.Mesh(geometry,material);mesh.scale.set(w,h,d);mesh.position.set(x,y,z);mesh.receiveShadow=true;group.add(mesh);return mesh}
 function cabin(x,index){const group=new THREE.Group();group.position.set(x,0,0);root.add(group);let wall=index===0?materials.wall:materials.wall2;
  cube(group,4.05,.15,3.8,0,-.1,0,materials.edge);cube(group,3.96,.06,3.68,0,0,0,materials.timber);
  cube(group,4.05,4.6,.14,0,2.3,-1.94,wall);cube(group,4.05,.12,.14,0,.13,-1.82,materials.edge);cube(group,4.05,.12,.14,0,4.45,-1.82,materials.edge);
  // Aligned transparent partitions sit exactly on the shared cabin boundaries.
  const boundary=index===0?2.025:-2.025;const glassMaterial=new THREE.MeshPhysicalMaterial({color:'#c0e5e3',transparent:true,opacity:.14,roughness:.12,metalness:.05,side:THREE.DoubleSide,depthWrite:false});const partition=new THREE.Mesh(new THREE.PlaneGeometry(3.56,3.05),glassMaterial);partition.rotation.y=Math.PI/2;partition.position.set(boundary,1.60,-.01);partition.renderOrder=3;group.add(partition);for(const z of [-1.79,1.77])cube(group,.045,3.1,.045,boundary,1.6,z,materials.edge);cube(group,.045,.045,3.6,boundary,3.14,-.01,materials.edge);cube(group,.045,.045,3.6,boundary,.08,-.01,materials.edge);
  cube(group,1.18,1.65,.09,-.8,2.65,-1.8,materials.windowFrame);cube(group,1.03,1.5,.02,-.8,2.65,-1.74,materials.glass);cube(group,.04,1.5,.04,-.8,2.65,-1.70,materials.windowFrame);cube(group,1.03,.04,.04,-.8,2.65,-1.70,materials.windowFrame);
  cube(group,2.1,.10,1.05,0,1.43,-.03,materials.timber);for(const px of [-.92,.92])for(const pz of [-.42,.35])cube(group,.07,1.4,.07,px,.72,pz,materials.edge);
  cube(group,.9,.57,.06,.12,1.96,-.34,materials.edge);cube(group,.82,.49,.01,.12,1.96,-.30,materials.screen);cube(group,.06,.24,.06,.12,1.62,-.34,materials.edge);cube(group,.65,.035,.27,.1,1.50,.16,materials.edge);
  cube(group,.65,.1,.62,-.1,.82,1.04,materials.upholstery);cube(group,.65,.68,.1,-.1,1.19,1.35,materials.upholstery);cube(group,.08,.68,.08,-.1,.43,1.04,materials.edge);
  cube(group,.7,.06,.18,1.25,2.85,-1.7,materials.timber);for(let i=0;i<4;i++)cube(group,.12,.32+i*.035,.13,1.0+i*.13,3.04+i*.016,-1.68,[materials.edge,materials.timber,materials.upholstery][i%3]);
  cube(group,.2,.06,.14,.78,3.98,-1.68,materials.edge);cube(group,.15,.02,.08,.78,3.94,-1.62,materials.light);let wallLight=new THREE.PointLight('#ffc78b',4,3.5,2);wallLight.position.set(.78,3.72,-1.36);group.add(wallLight);
  cube(group,.3,.04,.25,-.73,1.50,.13,materials.edge);cube(group,.035,.49,.035,-.73,1.75,.13,materials.edge);const bulb=new THREE.Mesh(bulbGeometry,materials.light);bulb.position.set(-.73,2.02,.13);group.add(bulb);let deskLight=new THREE.PointLight('#ffd5a0',3,2.3,2);deskLight.position.copy(bulb.position);group.add(deskLight);
  cube(group,.32,.42,.32,1.48,.23,.2,materials.timber);for(let i=0;i<5;i++){let leaf=cube(group,.14,.65,.10,1.48+(i-2)*.09,.72,.2,materials.plants);leaf.rotation.z=(i-2)*.22}
 }
 cabin(-5.725,0);cabin(5.725,1);
}
