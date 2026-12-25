import * as T from 'three'
import './ui/style.css'
import {text} from './ui/strings'
import {CameraRig} from './engine/camera'
import {controls} from './engine/input'
import {Clock,Traveller} from './core/motion'
import {loadHero} from './entities/hero'
import {village} from './world/village'

const loading=document.querySelector<HTMLElement>('#loading')!
async function start(){
 const canvas=document.querySelector('canvas')!
 const renderer=new T.WebGLRenderer({canvas,antialias:true})
 const scene=new T.Scene(),rig=new CameraRig()
 scene.background=new T.Color('#bfe8db')
 scene.fog=new T.Fog('#cfe6d1',42,67)
 const mobile=matchMedia('(pointer:coarse)').matches
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 renderer.shadowMap.needsUpdate=true
 const sun=new T.DirectionalLight('#fff0ce',2.05)
 sun.position.set(-11,19,8)
 sun.castShadow=true
 sun.shadow.mapSize.setScalar(2048)
 Object.assign(sun.shadow.camera,{left:-24,right:24,bottom:-24,top:24,near:.1,far:65})
 sun.shadow.normalBias=.032;sun.shadow.bias=-.00024
 scene.add(sun,new T.HemisphereLight('#fff8f2','#c4accb',1.83))
 function resize(){
   const {clientWidth:w,clientHeight:h}=canvas
   renderer.setPixelRatio(Math.min(devicePixelRatio,mobile?1.45:1.8))
   renderer.setSize(w,h,false);rig.resize(w,h)
 }
 resize();window.addEventListener('resize',resize)
 const hero=await loadHero()
 const world=village(scene)
 scene.add(hero.scene)
 const clock=new Clock(),player=new Traveller(world.solids),input=controls(canvas,rig)
 const needle=document.getElementById('needle')!
 let last=performance.now(),time=0
 document.addEventListener('visibilitychange',()=>last=performance.now())
 renderer.setAnimationLoop(now=>{
   const dt=Math.min(.1,Math.max(0,(now-last)*.001));last=now
   if(input.paused)return
   time+=dt
   const cmd=input.sample()
   clock.advance(dt,()=>player.step(cmd,rig.yaw))
   hero.update(player,dt)
   rig.update(hero.scene.position,dt)
   needle.style.transform='rotate('+rig.yaw+'rad)'
   world.animate(time,dt,hero.scene.position,rig.camera)
   renderer.render(scene,rig.camera)
   if(loading.isConnected)loading.remove()
   if(import.meta.env.DEV||location.search==='?audit'){
     canvas.dataset.frame=JSON.stringify({x:player.x,z:player.z,gait:player.gait,yaw:rig.yaw,zoom:rig.camera.zoom,time,...renderer.info.render})
   }
 })
}
start().catch(e=>{loading.textContent=text.error;console.error(e)})
