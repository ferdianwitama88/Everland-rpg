import * as T from 'three'
import {Batch,bark,oak,cream,random} from './palette'
import {flowers,lantern} from './props'
import {regions} from '../config/content'
import type {Game} from '../gameplay/state'
import type {Encounter} from '../combat/encounter'

export function dispose(root:T.Group){
 root.traverse(m=>{if(m instanceof T.Mesh){m.geometry.dispose();m.material.dispose()}})
 root.clear();root.removeFromParent()
}
function landscape(s:Game){
const b=new Batch(),i=s.region,[,color,ground]=regions[i],rng=random(50+i+13*s.checkpoint+s.depth)
const lake=i===4,city=i===3,ice=i===5,rock=i===1||i===7
b.box(lake?'#319ea9':color,0,-1,0,70,1.3,70)
b.box(ground,0,-.36,0,19,.72,19)
// A different trail and landmark silhouette for each district.
const hue=ice?'#b1ccdc':city?'#f7d79e':rock?'#4d4059':i===2?'#775742':i===6?'#d9aa77':'#d3b172'
for(let j=-17;j<=18;j++){
const z=j*.5,x=Math.sin(z*.65+s.checkpoint)*.64
b.box(hue,x,.009,z,city?4:2.35,.018,.63)
for(const sign of [-1,1]){
b.rock(j%2?hue:ground,x+sign*(1.12+rng()*.28),.011,z,.31,.036,.41)
if(j%3===0)b.rock(cream,x+rng()-.5,.028,z,.131,.025,.073)
}
}
for(const sign of [-1,1]){
for(let n=0;n<6;n++){
const x=(4.85+rng()*2.3)*sign,z=-7+n*2.8
if(rock||i===6){
b.rock(color,x,.1,z,.83,.58,.86)
for(let j=-1;j<=1;j++)b.tube(i===7?'#d588dd':'#6bc9c6',x+.24*j,.55,z,.032,.223,.82+rng(),5,-j*.29)
}else if(city){
b.box(oak,x,.51,z,2,.96,1.04)
for(let j=-2;j<=2;j++){
b.box(j%2?cream:sign>0?'#ae4143':'#318577',x+j*.43,1.58,z,.434,.08,1.36,.16)
b.rock(j%2?'#db5639':'#84ad43',x+j*.35,1.09,z+.42,.145)
}
}else{
b.rock(ice?cream:color,x,.1,z,.88,.549,.76)
for(let j=0;j<4;j++)flowers(b,x+rng()-.4,.32,z+.42)
}
}
}
if(lake){
for(let j=-8;j<=8;j++)for(const side of [-1,1])b.box('#52b6b9',side*8.33,.011,j,2.1,.023,1.02)
}
for(let n=0;n<120;n++){
const x=rng()*18-9,z=rng()*18-9
if(Math.abs(x)<1.55)continue
if(city||i===6)b.box(n%2?'#dcba91':'#ae876f',x,.01,z,.85,.03,.86)
else if(n%4===0&&!rock)flowers(b,x,.04,z)
else b.rock(n%3?color:cream,x,0,z,.05+rng()*.23,.07,.16)
}
for(let n=0;n<60;n++){
const a=n/60*Math.PI*2,r=11.1+rng()*3,x=Math.sin(a)*r,z=Math.cos(a)*r,h=(2+rng()*4)*(z>6?.28:1)
if(lake&&n%3)continue
if(city||i===6){
b.tube(i===6?'#bb9c82':cream,x,h/2,z,1,1.25,h,city?8:5)
b.tube(rock?cream:'#8e5746',x,h,z,1.23,1.26,.32)
if(city)b.tube(n%2?'#44738f':'#b54239',x,h+1,z,0,1.43,2)
}else if(rock){
b.rock(n%2?'#52445d':color,x,0,z,1.8,h,1.85)
if(n%3===0)b.tube(i===7?'#e687fc':'#80d5dc',x*.86,h*.38,z*.86,.02,.48,h*.8,5,.3)
}else{
b.tube(bark,x,h*.31,z,.21,.36,h*.62)
for(let l=0;l<3;l++)b.tube(ice&&l>0?'#e8fbff':l===0?'#235c52':l===1?color:'#9bbb47',x,h*(.56+l*.19),z,.07,1.93-l*.39,h*.58,8)
}
}
for(const sign of [-1,1]){
lantern(b,sign*2,7.7)
b.tube(bark,sign*2.1,1.9,-8,.32,.44,3.8)
b.tube('#e69d41',sign*2.1,3.81,-8,.48,.48,.24)
b.box(color,sign*1.62,2.52,-8,.76,1.88,.09)
}
b.box(oak,0,4.03,-8,5.8,.4,.65)
b.box(cream,0,4.28,-8,6,.12,.85)
for(let j=0;j<5;j++)b.tube('#f8c369',0,3.59,-7.6,.4,.4,.15,4,j*.4)
return b.mesh()
}
function monster(s:Game,boss:boolean){
const b=new Batch(),fur=['#469c6c','#b65a3c','#753856','#dfa348','#378cc1','#7896c3','#b16e38','#642997'][s.region]
b.rock(fur,0,.76,0,.86,.84,.74)
for(const sign of [-1,1]){
b.rock('#312539',sign*.42,.22,.34,.31,.23,.4)
b.rock(fur,sign*.77,.66,.18,.25,.31,.29)
b.tube('#382739',sign*.48,1.45,0,.02,.27,.83,5,-sign*.38)
b.rock(cream,sign*.25,.94,.649,.148,.183,.05)
b.rock('#2c2230',sign*.25,.94,.704,.073,.116,.032)
if(boss)for(let j=0;j<3;j++)b.rock('#352044',sign*(.9+.24*j),1+.18*j,-.31,.22,.65,.18,-sign*.49)
}
b.rock('#55233c',0,.62,.692,.19,.054,.042)
if(boss){b.tube('#f9ad34',0,1.62,0,.4,.32,.34,6);b.rock('#f44f45',0,1.62,.345,.1)}
return b.mesh()
}
export function expedition(s:Game,e:Encounter,scene:T.Scene){
const root=new T.Group()
const foe=monster(s,e.boss)
const ring=new T.Mesh(new T.RingGeometry(.88,1,44),new T.MeshBasicMaterial({color:'#ff4027',side:T.DoubleSide,transparent:true,opacity:.88}))
ring.rotation.x=-Math.PI/2
root.add(landscape(s),foe,ring);scene.add(root)
return {dispose:()=>dispose(root),animate(t:number){
foe.visible=e.hp>0;foe.position.set(e.x,.07+.085*Math.sin(t*5),e.z)
foe.rotation.y=Math.atan2(s.x-e.x,s.z-e.z)
foe.scale.setScalar(e.boss?1.43:1)
foe.material.color.set(e.flash?'#ff6a43':e.freeze?'#63e9ff':'#fff')
ring.visible=e.mode==='Windup';ring.position.set(e.target.x,.12,e.target.z);ring.scale.setScalar(e.radius)
}}
}
