const descriptions = [
 ['Sobre mí','Conoce el perfil profesional y los objetivos del desarrollador.'],
 ['Proyectos','Explora proyectos, decisiones técnicas y soluciones desarrolladas.'],
 ['Tecnologías','Descubre las habilidades de frontend, backend y bases de datos.'],
 ['GitHub','Consulta repositorios y evidencias de desarrollo.'],
 ['Trayectoria','Conoce la formación y evolución profesional.'],
 ['Contacto','Encuentra los canales de contacto profesional.']
];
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
 const visited=new Set(); let near=null, lastFocus=null;
 function renderProgress(){progress.textContent=`${visited.size} / ${zones.length} estaciones descubiertas`;list.replaceChildren();zones.forEach(([name],i)=>{const li=document.createElement('li');li.textContent=`${visited.has(i)?'✓':'○'} ${name}`;list.append(li);});}
 function update(){near=nearestStation(zones,player.position);button.hidden=!near;hint.textContent=near?`${near.name} · Pulsa E para explorar`:'Acércate a la entrada luminosa de una estación';}
 function open(){if(dialog.open||!near)return;clearKeys();lastFocus=document.activeElement;visited.add(near.index);renderProgress();const [title,description]=descriptions[near.index];dialog.style.setProperty('--accent','#'+near.color.toString(16).padStart(6,'0'));document.querySelector('#station-title').textContent=near.name;document.querySelector('#station-subtitle').textContent=title;document.querySelector('#station-description').textContent=description;dialog.showModal();}
 button.addEventListener('click',open);document.querySelector('#close-station').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{clearKeys();if(lastFocus?.isConnected)lastFocus.focus();});
 addEventListener('keydown',e=>{if(e.key.toLowerCase()==='e'&&!e.repeat&&!dialog.open&&near){e.preventDefault();open();}});
 renderProgress();update();return {update,isOpen:()=>dialog.open};
}
