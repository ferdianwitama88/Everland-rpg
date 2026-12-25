import * as T from 'three'
import type {Game} from '../gameplay/state'
import {Batch,oak} from '../world/palette'
import {dispose} from '../world/expedition'
import {rainy} from '../gameplay/life'
import type {Encounter} from '../combat/encounter'
export function effects(scene:T.Scene,hero:T.Group,s:Game,sun:T.DirectionalLight,ambient:T.HemisphereLight){
const gear=new T.Group(),positions=new Float32Array(450)
for(let i=0;i<450;i++)positions[i]=Math.random()*19-9.5
const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(positions,3))
const flakes=new T.Points(g,new T.PointsMaterial({color:0xe8ffff,size:.067,transparent:true,opacity:.81}))
scene.add(flakes)
const shirt:number[]=[]
const mesh=hero.getObjectByName('Rowan') as T.Mesh|undefined
const c=mesh?.geometry?.getAttribute('color')
if(c)for(let i=0;i<c.count;i++)if(c.getX(i)<.016&&Math.abs(c.getY(i)-.255)<.025&&Math.abs(c.getZ(i)-.22)<.03)shirt.push(i)
let signature=''
function equip(){
const next=s.outfit+JSON.stringify(s.equip)
if(next===signature)return
signature=next
if(c){
const color=new T.Color(['#168980','#d37b2e','#934776','#4376bc'][s.outfit])
for(const i of shirt)c.setXYZ(i,color.r,color.g,color.b)
c.needsUpdate=true
}
dispose(gear);hero.add(gear)
const b=new Batch(),k=s.equip.Hand
if(k){
b.tube(oak,.465,.78,.31,.033,.046,.91,6)
if(k==='Sword'||k==='Blade'||k==='Sabre'){
b.tube(k==='Blade'?'#e8a9ff':'#d6edff',.465,1.1,.31,.02,.104,.82,4)
b.box('#edaf42',.465,.71,.31,.321,.067,.086)
}else if(k==='Staff'||k==='Rod')b.rock('#5cdeff',.465,1.29,.31,.11,.19,.113)
else b.box('#989aaa',.465,1.18,.31,.08,k==='Axe'?.22:.092,.39)
}
if(s.equip.Head)b.tube('#f8c139',0,2.044,0,.411,.38,.22,8)
if(s.equip.Shield)b.rock('#7091a2',-.45,.72,.25,.33,.42,.1)
if(k||s.equip.Head||s.equip.Shield)gear.add(b.mesh())
}
return (dt:number,e:Encounter)=>{
equip()
gear.rotation.x=e.cool>0?Math.sin(Math.min(1,e.cool/.35)*Math.PI)*.86:0
gear.rotation.z=e.guard?-.28:0
const light=.5+.5*Math.cos((s.minutes-760)*Math.PI/720)
const target=s.room?1.41:(.36+1.69*light)*(rainy(s)?.6:1)
sun.intensity=T.MathUtils.damp(sun.intensity,target,3,dt)
sun.color.set(s.minutes>1040||s.minutes<360?'#a7bfff':s.minutes>925?'#ffb886':'#fff0ce')
ambient.intensity=s.room?1.56:1.01+light*.82
if(scene.fog instanceof T.Fog)scene.fog.far=T.MathUtils.damp(scene.fog.far,s.weather===4?48:67,2,dt)
flakes.visible=!s.room&&(rainy(s)||s.weather===5)
if(flakes.visible){
flakes.position.copy(hero.position);flakes.material.size=s.weather===5?.115:.054
for(let i=1;i<450;i+=3){positions[i]-=dt*(s.weather===5?1.6:8);if(positions[i]<0)positions[i]+=10}
g.attributes.position.needsUpdate=true
}
}
}
