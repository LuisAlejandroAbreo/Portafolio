import {portfolioData} from './portfolio-data.js';
import {renderContent} from './interactions.js';
import {renderGitHub} from './github-api.js';
export async function boot(){
 const $=id=>document.getElementById(id), welcome=$('welcome'), quick=$('quick-dialog'), quality=$('quality');
 let engine=null, previous=null;
 // Upgrade the initial visible fallback to a modal.
 welcome.removeAttribute('open');welcome.showModal();
 const read=()=>{try{return localStorage.getItem('luis-world-quality')}catch{return null}};
 quality.value=['low','medium','high'].includes(read())?read():(matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(pointer: coarse)').matches?'low':'medium');
 quality.onchange=()=>{try{localStorage.setItem('luis-world-quality',quality.value)}catch{}engine?.setQuality(quality.value)};
 const openQuick=()=>{previous=welcome.open?'welcome':null;engine?.clearMovement();if(welcome.open)welcome.close();quick.showModal();};
 $('welcome-quick').onclick=$('quick-open').onclick=openQuick;
 $('quick-close').onclick=()=>quick.close();
 quick.addEventListener('close',()=>{if(previous==='welcome'||!engine){if(!welcome.open)welcome.showModal();}else $('quick-open').focus();previous=null;});
 portfolioData.forEach((data,i)=>{const b=document.createElement('button');b.textContent=data.title;b.onclick=()=>{const root=$('quick-content');renderContent(data,root);const h=document.createElement('h3');h.textContent=data.title;root.prepend(h);if(i===3)renderGitHub(root);};$('quick-list').append(b)});
 $('menu-open').onclick=()=>{engine?.clearMovement();welcome.showModal()};
 $('start-world').onclick=()=>{if(engine)welcome.close()};
 welcome.addEventListener('cancel',e=>{if(!engine)e.preventDefault()});
 if(new URLSearchParams(location.search).get('mode')==='quick')openQuick();
 try{engine=await import('./main.js');engine.setQuality(quality.value);$('load-status').textContent='Ciudad preparada';$('start-world').disabled=false;}
 catch(e){$('load-status').textContent='El mundo 3D no está disponible. Puedes consultar toda la información en Acceso rápido.';console.error(e)}
}
