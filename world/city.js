import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
export function createCity(scene){
 const zones=[['PROFILE HQ',-12,-12,0x19d3bc,7],['PROJECT LAB',0,-12,0x55aaff,5],['TECH LAB',12,-12,0xb99aff,8],['GITHUB HUB',-12,12,0x19d3bc,11],['CAREER CENTER',0,12,0xf5a524,6],['CONNECT',12,12,0x55aaff,7]];
 const obstacles=[], animated=[]; const materials=new Map();
 function mat(color,glow=false){const k=`${color}/${glow}`;if(!materials.has(k))materials.set(k,new THREE.MeshStandardMaterial({color,roughness:.65,metalness:.25,emissive:glow?color:0,emissiveIntensity:glow?1.2:0}));return materials.get(k);}
 function mesh(geo,color,x,y,z,glow=false,parent=scene){const m=new THREE.Mesh(geo,mat(color,glow));m.position.set(x,y,z);parent.add(m);return m;}
 function box(w,h,d,c,x,y,z,g=false,p=scene){return mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,g,p);}
 function ring(r,t,c,x,y,z){const m=mesh(new THREE.TorusGeometry(r,t,8,64),c,x,y,z,true);m.rotation.x=-Math.PI/2;return m;}
 function sign(title,sub,c,x,y,z){const canvas=document.createElement('canvas');canvas.width=768;canvas.height=192;const ctx=canvas.getContext('2d');ctx.fillStyle='#081522';ctx.fillRect(0,0,768,192);ctx.strokeStyle='#'+c.toString(16).padStart(6,'0');ctx.lineWidth=8;ctx.strokeRect(4,4,760,184);ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='bold 60px system-ui';ctx.fillText(title,384,82,720);ctx.fillStyle=ctx.strokeStyle;ctx.font='30px system-ui';ctx.fillText(sub,384,140,720);const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:tex}));s.position.set(x,y,z);s.scale.set(6.8,1.7,1);scene.add(s);}
 box(64,.3,64,0x102331,0,-.16,0);const grid=new THREE.GridHelper(64,64,0x244c60,0x1b3545);grid.position.y=.005;scene.add(grid);
 box(60,.04,8,0x192d40,0,.025,0);for(const x of [-12,0,12])box(5,.04,40,0x192d40,x,.025,0);
 for(const z of [-4.2,4.2]){box(59,.04,.07,0x19d3bc,0,.06,z,true);for(let x=-28;x<29;x+=3)box(1.3,.035,.09,0x7195ad,x,.06,z*.45);}
 const subtitles=['01 / SOBRE MÍ','02 / PROYECTOS','03 / TECNOLOGÍAS','04 / REPOSITORIOS','05 / TRAYECTORIA','06 / CONTACTO'];
 zones.forEach(([name,x,z,c,h],i)=>{const front=z<0?1:-1;
 box(8,.16,8,0x253b4b,x,.08,z);box(6,h,6,0x20394d,x,h/2,z);box(6.5,.18,6.5,c,x,h+.09,z,true);
 for(const a of [-2.85,2.85])for(const b of [-2.85,2.85])box(.18,h,.18,c,x+a,h/2,z+b,true);
 for(let y=1.8;y<h-.4;y+=1.45){for(let a=-2;a<=2;a+=2){box(1.35,.75,.07,c,x+a,y,z+front*3.04,true);box(.07,.75,1.35,0x41677c,x+3.04,y,z+a);}}
 box(2.1,2.6,.12,0x081522,x,1.3,z+front*3.12);box(2.5,.12,.18,c,x,2.65,z+front*3.2,true);box(2.6,.06,1.4,c,x,.15,z+front*3.3,true);
 if(i===0){box(3,1.1,3,0x304e62,x,h+.55,z);box(.15,1.5,.15,c,x,h+1.3,z,true);}
 if(i===1){for(const a of [-2,2])box(1.4,1.1,4,0x34566a,x+a,h+.55,z);}
 if(i===2){const m=mesh(new THREE.OctahedronGeometry(.85),c,x,h+1.2,z,true);animated.push(m);}
 if(i===3){for(let y=h-3;y<h;y+=.7)box(6.35,.12,6.35,c,x,y,z,true);box(2,1.4,2,0x314b5e,x,h+.7,z);}
 if(i===4){for(let j=0;j<3;j++)box(5-j*1.2,.45,5-j*1.2,0x385063,x,h+.25+j*.45,z);}
 if(i===5){const m=mesh(new THREE.TorusGeometry(1.1,.12,8,40),c,x,h+1.35,z,true);animated.push(m);}
 sign(name,subtitles[i],c,x,h+2.8,z);obstacles.push(new THREE.Box3(new THREE.Vector3(x-3.3,0,z-3.3),new THREE.Vector3(x+3.3,h+2.5,z+3.3)));
 });
 // Plaza transitable: decoración a ras de suelo, sin obstáculos ocultos.
 mesh(new THREE.CylinderGeometry(3.5,3.5,.08,64),0x294355,0,.05,0);ring(3.35,.045,0x19d3bc,0,.12,0);ring(2.65,.035,0x55aaff,0,.12,0);sign('LUIS.DEV','CYBER DEVELOPER CITY',0x19d3bc,0,4.8,0);
 for(const x of [-24,24])for(const z of [-18,-8,8,18]){box(.16,3.6,.16,0x34556a,x,1.8,z);box(.7,.16,.7,0x19d3bc,x,3.65,z,true);obstacles.push(new THREE.Box3(new THREE.Vector3(x-.35,0,z-.35),new THREE.Vector3(x+.35,3.8,z+.35)));}
 const points=new Float32Array(180*3);for(let i=0;i<180;i++){points[i*3]=Math.sin(i*127.1)*29;points[i*3+1]=2+(i%23)*.65;points[i*3+2]=Math.cos(i*311.7)*29;}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(points,3));const particles=new THREE.Points(geo,new THREE.PointsMaterial({color:0x79dce9,size:.055,transparent:true,opacity:.65,depthWrite:false}));scene.add(particles);
 function update(dt){for(const m of animated){m.rotation.y+=dt*.7;m.rotation.z+=dt*.2;}particles.rotation.y+=dt*.012;}
 function allowed(x,z){return Math.abs(x)<30&&Math.abs(z)<30&&!obstacles.some(b=>x>b.min.x-.25&&x<b.max.x+.25&&z>b.min.z-.25&&z<b.max.z+.25);}
 return {zones,obstacles,update,allowed};
}
