import {createHUD} from './hud.js';
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import {createPlayer} from './player.js';
import {createCameraRig} from './camera.js';
import {createInteractions} from './interactions.js';
import {createCity} from './city.js';
const blocked=()=>!!document.querySelector('dialog[open]');
const scene=new THREE.Scene();scene.background=new THREE.Color(0x0b1623);scene.fog=new THREE.Fog(0x0b1623,35,90);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,150);
const renderer=new THREE.WebGLRenderer({antialias:true});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,2));document.querySelector('#stage').append(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xbdeaff,0x142033,2));const sun=new THREE.DirectionalLight(0xc6eaff,2);sun.position.set(8,18,10);scene.add(sun);
const city=createCity(scene);const {zones,obstacles}=city;
const avatar=createPlayer(scene);const player=avatar.root;
const rig=createCameraRig(camera,renderer.domElement,player,obstacles);
document.querySelector('#reset-camera').onclick=rig.reset;
document.querySelector('#zoom-in').onclick=()=>rig.zoom(-2);
document.querySelector('#zoom-out').onclick=()=>rig.zoom(2);
addEventListener('keydown',e=>{if(!blocked()&&e.key.toLowerCase()==='r')rig.reset()});
const keys=new Set();const map={ArrowUp:'w',ArrowDown:'s',ArrowLeft:'a',ArrowRight:'d'};function key(e){return map[e.key]||e.key.toLowerCase()}addEventListener('keydown',e=>{if(!blocked()&&['w','a','s','d','shift'].includes(key(e))){e.preventDefault();keys.add(key(e))}});addEventListener('keyup',e=>keys.delete(key(e)));addEventListener('blur',()=>keys.clear());document.addEventListener('visibilitychange',()=>keys.clear());for(const b of document.querySelectorAll('[data-key]')){b.onpointerdown=e=>{if(blocked())return;b.setPointerCapture(e.pointerId);keys.add(b.dataset.key)};b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>keys.delete(b.dataset.key)}
const interactions=createInteractions(zones,player,()=>keys.clear());
const hud=createHUD(zones,player);
let composer=null;let quality="medium";let paused=false;
const presets={low:[.8,false],medium:[1.25,false],high:[2,true]};
export function setQuality(value){quality=presets[value]?value:"medium";const [cap]=presets[quality];renderer.setPixelRatio(Math.min(devicePixelRatio,cap));renderer.setSize(innerWidth,innerHeight);composer?.setPixelRatio(renderer.getPixelRatio());composer?.setSize(innerWidth,innerHeight);}
export function clearMovement(){keys.clear();}
export function openStation(i){interactions.openIndex(i);}
export function setPaused(value){paused=value;keys.clear();}

Promise.all([import("three/addons/postprocessing/EffectComposer.js"),import("three/addons/postprocessing/RenderPass.js"),import("three/addons/postprocessing/UnrealBloomPass.js"),import("three/addons/postprocessing/OutputPass.js")]).then(([a,b,c,d])=>{const next=new a.EffectComposer(renderer);next.addPass(new b.RenderPass(scene,camera));next.addPass(new c.UnrealBloomPass(new THREE.Vector2(innerWidth,innerHeight),.28,.35,1.1));next.addPass(new d.OutputPass());composer=next;setQuality(quality);}).catch(()=>{});
const clock=new THREE.Clock();const hint=document.querySelector('#hint');const allowed=city.allowed;
let hudTime=0;function animate(){const dt=Math.min(clock.getDelta(),.05);if(document.hidden||paused||blocked()){keys.clear();return;}const dx=Number(keys.has('d'))-Number(keys.has('a')),dz=Number(keys.has('s'))-Number(keys.has('w'));const move=rig.movement(dx,dz);const running=keys.has('shift');const before=player.position.clone();if(move.lengthSq()){move.normalize();const speed=running?10:6;const x=player.position.x+move.x*speed*dt,z=player.position.z+move.z*speed*dt;if(allowed(x,player.position.z))player.position.x=x;if(allowed(player.position.x,z))player.position.z=z;}const moving=player.position.distanceToSquared(before)>1e-8;avatar.update(dt,moving,running,move);document.querySelector('#motion').textContent=moving?(running?'RUN · Corriendo':'WALK · Caminando'):'IDLE · En reposo';city.update(dt);rig.update(dt);interactions.update();hudTime+=dt;if(hudTime>=.1){hud.update();hudTime=0;}if(composer&&presets[quality][1])composer.render();else renderer.render(scene,camera);}
setQuality(quality);renderer.render(scene,camera);hud.update();renderer.setAnimationLoop(animate);addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);composer?.setSize(innerWidth,innerHeight)});
