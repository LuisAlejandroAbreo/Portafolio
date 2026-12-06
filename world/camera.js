import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

export function createCameraRig(camera, canvas, player, obstacles) {
  let yaw=0, pitch=.48, distance=12, actualDistance=12;
  const focus=player.position.clone().add(new THREE.Vector3(0,1.35,0));
  const offset=new THREE.Vector3(), direction=new THREE.Vector3();
  const ray=new THREE.Ray();
  const hit=new THREE.Vector3();
  let drag=null;
  function reset(){yaw=0;pitch=.48;distance=12;}
  canvas.addEventListener('pointerdown',e=>{
    if(drag || e.button!==0)return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);canvas.classList.add('dragging');
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    yaw-=(e.clientX-drag.x)*.006;
    pitch=THREE.MathUtils.clamp(pitch+(e.clientY-drag.y)*.005,.12,1.25);
    drag.x=e.clientX;drag.y=e.clientY;
  });
  function end(e){if(drag?.id===e.pointerId){drag=null;canvas.classList.remove('dragging');}}
  for(const event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,end);
  function zoom(delta){distance=THREE.MathUtils.clamp(distance+delta,4,22);}
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)*.012);},{passive:false});
  function movement(dx,dz){return new THREE.Vector3(dx*Math.cos(yaw)+dz*Math.sin(yaw),0,-dx*Math.sin(yaw)+dz*Math.cos(yaw));}
  function update(dt){
    focus.lerp(player.position.clone().add(new THREE.Vector3(0,1.35,0)),1-Math.exp(-12*dt));
    direction.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch));
    ray.set(focus,direction);
    let limit=distance;
    for(const bounds of obstacles){if(ray.intersectBox(bounds,hit)){limit=Math.min(limit,Math.max(.3,hit.distanceTo(focus)-.25));}}
    actualDistance=limit<actualDistance?limit:THREE.MathUtils.lerp(actualDistance,limit,1-Math.exp(-8*dt));
    offset.copy(direction).multiplyScalar(actualDistance);
    camera.position.copy(focus).add(offset);camera.lookAt(focus);
  }
  update(1);
  return {update,movement,reset,zoom};
}
