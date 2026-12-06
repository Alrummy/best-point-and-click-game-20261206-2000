import {makeWorld,step,objectiveUpdate} from './world.js';
import {render} from './render.js';
import {bindInput} from './input.js';
import {stageShot} from './shots.js';
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');
const params=new URLSearchParams(location.search),seed=Number(params.get('seed')||1),shot=params.get('shot');
let world=shot?stageShot(shot,seed):makeWorld(seed);world.state=shot&&shot==='end'?'ended':'title';let pointer=bindInput(canvas,world,paint);let last=performance.now(),acc=0;const dt=1000/60;
function paint(){world.pointerX=pointer?pointer().x:world.pointerX;world.pointerY=pointer?pointer().y:world.pointerY;render(ctx,world)}
if(shot){paint();requestAnimationFrame(()=>{paint();requestAnimationFrame(()=>{paint();window.__shotReady=true})})}else{paint();function loop(now){let frame=now-last;last=now;if(!world.paused&&!world.title&&!world.ended){acc+=Math.min(frame,120);while(acc>=dt){step(world);acc-=dt;objectiveUpdate(world)}}paint();requestAnimationFrame(loop)}requestAnimationFrame(loop)}
