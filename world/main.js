import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import {createPlayer} from './player.js';
import {createCameraRig} from './camera.js';
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b1623);scene.fog=new THREE.Fog(0x0b1623,35,90);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,150);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));document.querySelector('#stage').append(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xbdeaff,0x142033,2));const sun=new THREE.DirectionalLight(0xc6eaff,2);sun.position.set(8,18,10);scene.add(sun);
function box(w,h,d,color,x,y,z,parent=scene,glow=false){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color,emissive:glow?color:0,emissiveIntensity:glow?.65:0}));m.position.set(x,y,z);parent.add(m);return m;}
box(64,.3,64,0x132839,0,-.16,0);const grid=new THREE.GridHelper(64,64,0x19d3bc,0x244354);grid.position.y=.01;scene.add(grid);
const zones=[['PROFILE HQ',-12,-12,0x19d3bc],['PROJECT LAB',0,-12,0x55aaff],['TECH LAB',12,-12,0xb99aff],['GITHUB HUB',-12,12,0x19d3bc],['CAREER CENTER',0,12,0xf5a524],['CONNECT',12,12,0x55aaff]];
function label(text,color,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#0b1623';ctx.fillRect(0,0,512,128);ctx.strokeStyle='#'+color.toString(16).padStart(6,'0');ctx.lineWidth=6;ctx.strokeRect(3,3,506,122);ctx.fillStyle='#ffffff';ctx.font='bold 42px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64,480);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.position.set(x,y,z);s.scale.set(7,1.75,1);scene.add(s);}
for(const [name,x,z,color] of zones){box(7,.25,7,color,x,.12,z);box(6,5,6,0x20394d,x,2.7,z);box(6.3,.18,6.3,color,x,5.3,z,scene,true);for(let i=-2;i<=2;i+=2){for(const side of [-1,1])box(1.1,2,.08,color,x+i,3,z+side*3.04,scene,true);}label(name,color,x,6.6,z);}
const avatar=createPlayer(scene);const player=avatar.root;
const obstacles=zones.map(([,x,z])=>new THREE.Box3(new THREE.Vector3(x-3.3,0,z-3.3),new THREE.Vector3(x+3.3,5.5,z+3.3)));
const rig=createCameraRig(camera,renderer.domElement,player,obstacles);
document.querySelector('#reset-camera').onclick=rig.reset;
document.querySelector('#zoom-in').onclick=()=>rig.zoom(-2);
document.querySelector('#zoom-out').onclick=()=>rig.zoom(2);
addEventListener('keydown',e=>{if(e.key.toLowerCase()==='r')rig.reset()});
const keys=new Set();const map={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'};function key(e){return map[e.key]||e.key.toLowerCase()}addEventListener('keydown',e=>{if(['w','a','s','d','shift'].includes(key(e))){e.preventDefault();keys.add(key(e))}});addEventListener('keyup',e=>keys.delete(key(e)));addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>keys.clear());for(const b of document.querySelectorAll('[data-key]')){b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.key)}
const clock=new THREE.Clock();const hint=document.querySelector('#hint');function allowed(x,z){return Math.abs(x)<30&&Math.abs(z)<30&&!zones.some(([,a,b])=>Math.abs(x-a)<3.55&&Math.abs(z-b)<3.55)}
function animate(){const dt=Math.min(clock.getDelta(),.05);const dx=Number(keys.has('d'))-Number(keys.has('a')),dz=Number(keys.has('s'))-Number(keys.has('w'));const move=rig.movement(dx,dz);const running=keys.has('shift');const before=player.position.clone();if(move.lengthSq()){move.normalize();const speed=running?10:6;const x=player.position.x+move.x*speed*dt,z=player.position.z+move.z*speed*dt;if(allowed(x,player.position.z))player.position.x=x;if(allowed(player.position.x,z))player.position.z=z;}const moving=player.position.distanceToSquared(before)>1e-8;avatar.update(dt,moving,running,move);document.querySelector('#motion').textContent=moving?(running?'RUN · Corriendo':'WALK · Caminando'):'IDLE · En reposo';rig.update(dt);const near=zones.find(([,x,z])=>Math.hypot(x-player.position.x,z-player.position.z)<6);hint.textContent=near?near[0]+' · Estación en construcción':'Explora la ciudad · WASD o flechas';renderer.render(scene,camera);}
renderer.setAnimationLoop(animate);addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
