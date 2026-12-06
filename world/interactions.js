import {renderGitHub} from './github-api.js';
import { portfolioData } from "./portfolio-data.js";
export function renderContent(data, root=document.querySelector('#station-content')){
 root.replaceChildren();
 const add=(parent,tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;parent.append(el);return el;};
 const link=(parent,item)=>{const a=add(parent,'a',item.title);a.href=item.url;a.target='_blank';a.rel='noopener noreferrer';a.className='portfolio-link';};
 if(data.photo){const img=add(root,'img');img.src=data.photo;img.alt='Retrato de Luis Alejandro Abreo';img.className='profile-photo';img.onerror=()=>img.remove();}
 for(const text of data.intro||[])add(root,'p',text);
 for(const item of data.cards||[]){const card=add(root,'article');card.className='portfolio-card';add(card,'h4',item.title);if(item.description)add(card,'p',item.description);for(const fact of item.facts||[])add(card,'p',fact);if(item.tags?.length){const tags=add(card,'div');tags.className='portfolio-tags';for(const tag of item.tags)add(tags,'span',tag);}if(item.url)link(card,{title:'Ver código en GitHub',url:item.url});}
 for(const item of data.links||[])link(root,item);
}
export function nearestStation(zones, position, radius=2.8){
 let best=null, distance=radius;
 zones.forEach(([name,x,z,color],index)=>{
  const entranceZ=z+(z<0?4.3:-4.3);
  const d=Math.hypot(position.x-x,position.z-entranceZ);
  if(d<distance){distance=d;best={name,index,color,x,z:entranceZ};}
 });return best;
}
export function createInteractions(zones, player, clearKeys){
 const dialog=document.querySelector('#station-dialog'), button=document.querySelector('#interact'), hint=document.querySelector('#hint'), progress=document.querySelector('#discovered'), list=document.querySelector('#station-list');
 const visited=new Set();try{for(const i of JSON.parse(localStorage.getItem("luis-world-visited-v1")||"[]"))if(Number.isInteger(i)&&i>=0&&i<zones.length)visited.add(i)}catch{}
 function save(){try{localStorage.setItem("luis-world-visited-v1",JSON.stringify([...visited]))}catch{}}
 let toastTimer;function toast(text){const el=document.querySelector("#achievement");el.textContent=text;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,4000)}
 document.querySelector("#reset-progress").onclick=()=>{visited.clear();save();renderProgress();toast("Progreso reiniciado")}; let near=null, lastFocus=null;
 function renderProgress(){progress.textContent=`${visited.size} / ${zones.length} estaciones descubiertas`;list.replaceChildren();zones.forEach(([name],i)=>{const li=document.createElement('li');li.textContent=`${visited.has(i)?'✓':'○'} ${name}`;list.append(li);});}
 function update(){near=nearestStation(zones,player.position);button.hidden=!near;hint.textContent=near?`${near.name} · Pulsa E para explorar`:'Acércate a la entrada luminosa de una estación';}
 function open(station=near){if(dialog.open||!station)return;clearKeys();lastFocus=document.activeElement;const fresh=!visited.has(station.index);visited.add(station.index);save();renderProgress();if(fresh)toast(visited.size===zones.length?"¡Exploración completa!":"Estación descubierta: "+station.name);const data=portfolioData[station.index];const {title,description}=data;renderContent(data);if(station.index===3)renderGitHub(document.querySelector("#station-content"));dialog.style.setProperty('--accent','#'+station.color.toString(16).padStart(6,'0'));document.querySelector('#station-title').textContent=station.name;document.querySelector('#station-subtitle').textContent=title;document.querySelector('#station-description').textContent=description;dialog.showModal();}
 button.addEventListener('click',()=>open());document.querySelector('#close-station').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{clearKeys();if(lastFocus?.isConnected)lastFocus.focus();});
 addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!e.repeat&&!dialog.open&&near){e.preventDefault();open();}});
 renderProgress();update();return {update,isOpen:()=>dialog.open,openIndex:i=>{const z=zones[i];if(z)open({index:i,name:z[0],color:z[3]});}};
}
