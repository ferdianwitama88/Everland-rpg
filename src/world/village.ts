import * as T from 'three'
import type {Box} from '../core/motion'
import {Batch,timber,oak,bark,stone,leaf,random,cream} from './palette'
import {flowers,cottage,tree,lantern} from './props'
import {districts} from './districts'
import {buildings,bridges,roadDistance,roads} from './plan'
import {tune} from '../config/tuning'

export function village(scene:T.Scene){
 const r=random(784)
 const solids:Box[]=[], tall:{mesh:T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>,bounds:T.Box3}[]=[]
 const block=(x:number,z:number,w:number,d:number)=>solids.push({x,z,w,d})
 const ground=new Batch(9),props=new Batch(9), water=new Batch(),foam=new Batch()
 const {riverX:x,riverWidth:w,bridgeWidth:d}=tune
 for(const i of [-1,1]){
   ground.box('#96c94b',x+i*(w/2+26),-.54,0,52,1.08,85)
   ground.box('#b98a54',x+i*(w/2+.06),-.432,0,.21,.75,85)
   for(let j=-35;j<35;j++){
     const size=.16+r()*.49
     const offset=.25*r()
     if(bridges.every(z=>Math.abs(j-z)>d/2+.45))props.rock(j%3?stone:'#867d68',x+i*(w/2-.05),-.214,j+offset,size,size*.71,size)
     ground.box('#64cbb1',x+i*1.644,-.327,j,.6+r()*.6,.045,1.03)
     if(r()<.6&&bridges.every(z=>Math.abs(j-z)>d/2+.4))flowers(props,x+i*2.18,.071,j)
   }
 }
 water.box('#27adbf',x,-.403,0,w,.119,85)
 for(let j=0;j<240;j++){
   const u=x+(r()-.5)*3.62,v=(r()-.5)*62
   foam.box(j%3?'#8ce3d6':'#e5fff6',u,-.279,v,.022+r()*.054,.01,.12+r()*.652)
 }
 const ripples=foam.mesh();ripples.castShadow=false
 scene.add(water.mesh(),ripples)
 for(const z of bridges){
 for(let j=-8;j<=8;j++){
   const u=x+j*.309
   props.box([oak,'#ce9456','#c9894b'][Math.abs(j%3)],u,-.072,z,.294,.196,d)
   for(const a of [-1,1]){
     props.tube(bark,u,.035,z+a*1.436,.03,.03,.023)
     if(j%4===0){
       props.box(timber,u,.375,z+a*1.62,.188,1.198,.209)
       props.box('#edb75c',u,1.001,z+a*1.62,.22,.114,.236)
     }
   }
 }
 for(const a of [-1,1]){
   for(const y of [.355,.773]) props.box(timber,x,y,z+a*1.62,5.189,.124,.128)
   block(x,z+a*1.62,5.15,.193)
 }
 }
 districts(ground,props,solids)
 const sand='#edc17b'
 for(const lane of roads)ground.box(sand,lane.x,-.013,lane.z,lane.w,.058,lane.d)
 const scenery=(u:number,v:number)=>Math.hypot(u+15,v-12)<5.5||u>12&&u<23&&v>9||u< -8&&v<0&&v> -9
 for(let i=0;i<7100;i++){
  const u=(r()-.5)*44,v=(r()-.5)*44
  if(scenery(u,v)||Math.abs(u-x)<w/2+.12) continue
  const h=roadDistance(u,v)
  if(h<.19){
    if(h>-.14||r()<.22)ground.tube(h>-.14?sand:r()<.5?'#daa865':'#ffda98',u,.021+.003*(i%17)/17,v,.077+r()*.165,.2,.015,6)
  }else if(i<3200){
    const c=r()<.6?'#83b53e':'#acda57'
    ground.tube(c,u,.002,v,.116+r()*.457,.12,.011,7)
    if(i%2)for(const a of [-1,1])props.tube(i%5?'#689f32':'#f3db64',u+.069*a,.092,v,.002,.058,.113+r()*.219,3,-a*.45)
    if(i%11===0)props.rock(['#fff8cd','#ffa631','#ffa1ac'][i%3],u,.155,v,.082)
  }
 }
 function place(mesh:ReturnType<Batch['mesh']>,u:number,v:number,scale:number,width:number,depth:number,angle=0){
   mesh.position.set(u,0,v);mesh.scale.setScalar(scale);mesh.rotation.y=angle
   scene.add(mesh)
   block(u,v,width*scale,depth*scale)
   tall.push({mesh,bounds:new T.Box3().setFromObject(mesh)})
 }
 for(const b of buildings)place(cottage(b),b.x,b.z,1,5.36,4.959)
 for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++){
   const u=i*4.667+r()*1.56,v=j*4.785+r()*1.935
   if(scenery(u,v)||Math.abs(u-x)<2.58||roadDistance(u,v)<2.2||Math.hypot(u,v)<8||
     (u>7&&v>3)||(u< -15&&v< -8&&v> -21)||
     solids.some(b=>Math.abs(u-b.x)<b.w/2+2&&Math.abs(v-b.z)<b.d/2+2))continue
   place(tree(r()<.49,Math.floor(r()*3)),u,v,.724+r()*.613,.59,.592)
 }
 for(const [u,v] of [[-7.91,-3.45],[-7.45,5.94],[2.39,-7.482],[8.69,6.66],[-2.21,8.13],[9.42,17.84],[1.81,12],[-19,6.4]]){
   place(tree(false,u>0?1:0),u,v,.978,.631,.632)
 }
 for(const side of [-1,1])for(let i=-22;i<=22;i+=2){
   for(const [u,v] of [[i,23.83*side],[23.83*side,i]]){
    if(Math.abs(u-x)<2)continue
    props.rock(i%3?'#507939':'#7d9f45',u,.332,v,1.353,.74+r()*.69,1.25)
   }
 }
 function fence(start:number,v:number,count:number){
   for(let j=0;j<=count;j++){
     const u=start+j*1.263
     props.box(oak,u,.469,v,.161,.945,.179)
     props.tube('#f4be73',u,.99,v,.026,.147,.139,4)
     if(j<count){
       for(const y of [.319,.697])props.box('#ae6431',u+.631,y,v,1.261,.139,.125)
       flowers(props,u+.566,.102,v+.18)
     }
   }
   block(start+count*.6315,v,count*1.263+.166,.184)
 }
 fence(-8.32,-.381,2);fence(-7.142,4.725,4);fence(8.051,-1.16,1);fence(11.984,-1.16,3)
 for(const [u,v] of [[2.03,.572],[7.989,4.438],[-5.807,-1.593],[-2.142,4.767],[-1.995,-8.691],[1.99,-12.22],[8.26,-8.16],[13,-12.42],[-13.26,-12.66],[-8.61,14],[12.39,14.11],[1.47,14.05],[-16.95,4.54],[12.5,-1.962]]){
   lantern(props,u,v);block(u,v,.386,.386)
 }
 for(const [u,v] of [[-2.5,-2.12],[1.893,-3.292],[-6.9,.408],[2.152,5.787],[9.41,4.778]]){
   for(let j=0;j<6;j++)props.rock(j%3?leaf:'#88b427',u+r()-.5,.174,v+r()-.5,.399,.33+r()*.351,.413)
   flowers(props,u,.236,v+.5)
   block(u,v,.949,.925)
 }
 // Painted crossroads marker
 props.box(timber,-2.2,.85,.537,.173,1.7,.16)
 for(const a of [-1,1]){
   props.box(a===1?'#298784':oak,-2.2+.082*a,1.268+.202*a,.68,1.176,.327,.134,0,0,a*.059)
   for(const s of [-1,1])props.box(cream,-2.2+.468*a,1.268+.202*a+.044*s,.756,.183,.054,.02,0,0,-a*s*.61)
 }
 block(-2.2,.537,1.14,.26)
 // Paths disappear into wooded foothills beyond the traversal boundary.
 for(let i=0;i<40;i++){
   const a=i*2.4
   ground.rock(i%2?'#80b59a':'#6e9d8b',38*Math.sin(a),0,38*Math.cos(a),6,3+r()*7,6)
 }
 for(const land of ground.tiles()){land.castShadow=false;scene.add(land)}
 for(const tile of props.tiles())scene.add(tile)
 const ray=new T.Ray()
 return {solids,animate(time:number,dt:number,player:T.Vector3,camera:T.Camera){
   ripples.position.z=Math.sin(time*.24)*2.5
   ripples.position.x=Math.sin(time*1.4)*.085
   ray.origin.copy(player);ray.origin.y+=.9
   camera.getWorldDirection(ray.direction).negate()
   for(const {mesh,bounds} of tall){
     const fade=ray.intersectsBox(bounds)
     const mat=mesh.material
     mat.opacity=T.MathUtils.damp(mat.opacity,fade?.155:1,18,dt)
     const transparent=mat.opacity<.99
     if(mat.transparent!==transparent){
       mat.transparent=transparent;mat.depthWrite=!transparent;mat.needsUpdate=true
     }
   }
 }}
}
