import {AnimationMixer, Mesh, MathUtils} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import type {Traveller} from '../core/motion'
export async function loadHero(){
 const {scene,animations}=await new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'assets/rowan.glb')
 const mixer=new AnimationMixer(scene)
 const clips=new Map(animations.map(c=>[c.name,mixer.clipAction(c)]))
 for(const id of ['Idle','Walk','Sprint']) if(!clips.has(id))throw Error('Missing clip '+id)
 scene.traverse(o=>{if(o instanceof Mesh)o.castShadow=true})
 let current=clips.get('Idle')!.play()
 scene.rotation.y=.47
 return {scene,update(p:Traveller,dt:number){
   const next=clips.get(p.gait)!
   if(current!==next){
     current.fadeOut(.15)
     current=next.reset().fadeIn(.15).play()
   }
   scene.position.set(p.x,.028,p.z)
   const turn=p.heading-scene.rotation.y
   scene.rotation.y+=Math.atan2(Math.sin(turn),Math.cos(turn))*MathUtils.damp(0,1,18,dt)
   mixer.update(dt)
 }}
}
