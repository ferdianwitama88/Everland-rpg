import {locationOf} from './decor'
import * as T from 'three'
import {Batch,bark,oak,cream} from './palette'
import {dispose} from './expedition'
import type {Game} from '../gameplay/state'
import {sources,nodeIndex,now} from '../gameplay/guild'
import {distance} from './plan'
import {season} from '../gameplay/life'
export const spots=[{x:-1.43,z:1.25},{x:-6,z:2.6},{x:.8,z:5.8},{x:-5.74,z:8}]
export const wild=[{x:-2,z:4},{x:3,z:3},{x:4,z:-4}]
export const nearby=(s:Game)=>(s.region<0?spots:wild).findIndex(p=>distance(p,s)<2.4)
function animal(k:number,rare:boolean){
const b=new Batch(),skin=rare?'#edb13b':[cream,'#ede1cb','#fff8e2','#ce9666','#955039'][k],leg=k===0?'#d68728':bark
b.rock(skin,0,.63,0,.454,.416,.615)
b.rock(k===2?bark:skin,0,1,.442,.346,.342,.342)
for(const f of [-1,1]){
b.rock(bark,f*.159,1.061,.733,.044)
if(k>0)b.tube(k===3?cream:leg,f*.21,1.332,.381,.012,.099,k===3?.511:.222,5,-.35*f)
for(const j of [-1,1])b.tube(leg,f*.216,.24,j*.323,.078,.071,.476)
if(k===1)b.rock(bark,f*.36,.743,.072,.132,.222,.21)
}
if(k===0)b.rock('#d93730',0,1.33,.46,.12,.16,.19)
b.rock(k===0?'#ffb031':'#db9983',0,.946,.768,.175,.109,.102)
return b.mesh()
}
export function homestead(scene:T.Scene,s:Game){
const root=new T.Group(),critters:T.Mesh[]=[]
let token=''
function rebuild(){
dispose(root);scene.add(root);critters.length=0
const b=new Batch()
if(!s.room){
const nodes=sources(s)
for(const [i,p] of (s.region<0?spots:wild).entries()){
if(s.nodes[nodeIndex(s,i)].ready>now(s))continue
const {x,z}=p,k=nodes[i]
b.tube('#fdd45c',x,.035,z,.48,.48,.013,12)
for(let j=-1;j<2;j++){
if(k==='Wood')b.box(oak,x+j*.21,.177,z,.199,.241,.712,0,.24)
else if(['Herb','Apple','Mushroom','Lotus'].includes(k))b.rock(j?'#45914a':'#ce4542',x+j*.18,.294,z,.15,.315,.173,-j*.52)
else b.tube(k==='Stone'?'#817780':'#7bd3e6',x+.16*j,.357,z,.02,.223,.67,5,-j*.35)
}
b.rock('#ffe88a',x,1.01,z,.105,.178,.105)
}
if(s.region===-1){
s.plots.forEach((p,i)=>{
const x=-13.46+(i%2)*1.06,z=-7.25+Math.floor(i/2)*1.29
b.box(!p.tilled?'#997247':p.wet?'#663932':'#b86336',x,.09,z,.987,.06,1.17)
if(p.crop<0)return
const r=.069+p.stage*.081
b.rock([cream,'#cb3928','#eb9234','#a2cb48'][p.crop],x,.15+r*.7,z,r,r,r)
for(const j of [-1,1])b.rock('#7cbc38',x+j*r*.7,.18+r*1.5,z,r*.51,r,.082,-j*.55)
})
s.herd.forEach((a,i)=>{
if(a.species<0)return
const m=animal(a.species,a.rare)
m.position.set(-21+i%3*1.48,0,-16+Math.floor(i/3)*2)
m.scale.setScalar(a.species===0?.59:a.species===4?1.11:.91)
critters.push(m);root.add(m)
})
if(season(s)>1)for(let j=0;j<150;j++)b.rock(season(s)===3?cream:'#d87733',Math.sin(j*5)*20,.032,Math.cos(j*12)*19,.18,.022,.1)
}
}else if(s.room==='home'){
s.decor.forEach(({item,rotation},i)=>{
if(!item)return
const {x,z}=locationOf(i),a=rotation*Math.PI/2
if(item==='Lamp'){b.tube(bark,x,.6,z,.074,.138,1.2);b.tube('#ffc340',x,1.22,z,.19,.416,.43);b.rock(cream,x,1.38,z,.17)}
else{b.box(oak,x,.58,z,.71,.14,.71);b.box(bark,x-.31*Math.sin(a),.97,z-.31*Math.cos(a),.647,.74,.107,0,a);b.tube(bark,x,.27,z,.129,.222,.54)}
})
}
root.add(b.mesh())
}
return (t:number,dirty=false)=>{
const next=[s.room,s.region,s.depth,season(s),...sources(s).map((_,i)=>Number(s.nodes[nodeIndex(s,i)].ready>now(s)))].join('/')
if(dirty||token!==next){rebuild();token=next}
critters.forEach((m,i)=>{m.rotation.y=Math.sin(t*.82+i);m.rotation.x=.12*Math.sin(t*3+i);m.position.y=.039*Math.abs(Math.sin(t*2+i))})
}
}
