import * as T from 'three'
import {Batch,oak,bark,timber,stone,cream} from './palette'
import type {Building} from './plan'
import type {Box} from '../core/motion'
import {flowers} from './props'

const gold='#ecad3d',plank='#ac5e37',coal='#302532'
export const threshold={x:0,z:3.15}
export const landing={x:0,z:1.45}
function hearth(b:Batch,x:number){
 b.box('#985242',x,1.84,-3.58,2.02,3.7,.66)
 for(let i=0;i<9;i++)for(let k=0;k<3;k++)
   b.box(i%2?'#af6143':'#bd7650',x+(k-1)*.6,.19+i*.39,-3.212,.574,.358,.129)
 b.box(bark,x,1.68,-3.035,2.4,.2,.791)
 b.box(coal,x,.78,-3.09,1.321,1.43,.213)
 b.box(stone,x,.128,-2.936,2.16,.25,.994)
 for(const i of [-1,0,1]){
   b.tube('#ff6b1e',x+.26*i,.672,-2.817,0,.243,.966-.24*Math.abs(i),7,-i*.32)
   b.tube('#ffdc4e',x+.23*i,.521,-2.655,0,.162,.53,6)
 }
 for(const i of [-1,1])b.box('#733e36',x+i*.106,.31,-2.593,.89,.16,.211,0,i*.55)
}
function bed(b:Batch,x:number,z:number,color:string){
 b.box(timber,x,.332,z,1.831,.441,2.747)
 b.box(cream,x,.662,z,1.712,.272,2.567)
 b.box(color,x,.757,z+.407,1.79,.267,1.863)
 b.box(cream,x,.91,z+.981,1.797,.045,.13)
 b.box(cream,x,.91,z+.735,1.797,.045,.064)
 b.rock('#fff3da',x,.885,z-.905,.813,.16,.351)
 for(const a of [-1,1]){
   b.box(oak,x,.739,z+1.349*a,1.881,a===1?.563:1.092,.136)
   for(const s of [-1,1]){
     b.box(bark,x+s*.837,.654,z+a*1.336,.144,1.336,.144)
     b.rock(gold,x+s*.837,1.365,z+a*1.336,.106)
   }
 }
}
function table(b:Batch,x:number,z:number,w:number,d:number,h:number){
 for(const a of [-1,1])for(const s of [-1,1])b.box(bark,x+a*(w/2-.135),h/2,z+s*(d/2-.135),.148,h,.148)
 b.box(oak,x,h-.067,z,w,.134,d)
}
function shelf(b:Batch,x:number,id:Building['id']){
 b.box(bark,x,1.434,-3.514,2.304,2.811,.52)
 for(let i=0;i<4;i++){
   const y=.31+i*.602
   b.box(oak,x,y,-3.342,2.297,.123,.673)
   for(let k=0;k<6;k++){
     const u=x-.878+k*.352
     const color=['#397368','#dc7d3d','#84324b','#d4b573','#6075a4'][(i+k)%5]
     if(id==='clinic'||id==='inn'||id==='store'){
       b.tube(color,u,y+.211,-3.251,.127,.146,.307)
       b.tube(gold,u,y+.418,-3.251,.081,.081,.14)
       b.tube(cream,u,y+.201,-3.251,.15,.15,.098)
     }else{
       b.box(color,u,y+.278,-3.272,.321,.438+.024*(k%3),.406)
       b.box(gold,u,y+.173,-3.06,.283,.044,.017)
     }
   }
 }
}
export function interior(site:Building){
 const root=new T.Group(),solids:Box[]=[]
 const block=(x:number,z:number,w:number,d:number)=>solids.push({x,z,w,d})
 const {id,color}=site,b=new Batch()
 b.box('#683933',0,-.289,0,10.31,.471,8.277)
 for(let i=0;i<19;i++)b.box([oak,'#c98451','#c67a46'][i%3],0,-.041,-3.872+i*.43,10.014,.081,.422)
 for(const s of [-1,1]){
   b.box(bark,4.967*s,.189,0,.21,.574,8.124)
   b.box(timber,3.023*s,.163,3.989,3.99,.329,.223)
   b.box(oak,s*1.042,.524,3.981,.287,1.072,.291)
   b.rock(gold,s*1.042,1.13,3.981,.177)
   b.box(cream,s*1.042,1.452,3.981,.125,.173,.124)
 }
 b.box(color,0,.008,0,4.033,.012,5.32)
 for(const s of [-1,1]){
   b.box(gold,s*1.869,.017,0,.084,.006,5.1)
   b.box(gold,0,.017,s*2.51,3.81,.006,.089)
   for(let j=-3;j<=3;j++)b.box(cream,s*1.59,.022,j*.621,.183,.004,.183,0,.785)
 }
 b.box('#204f51',0,.011,3.267,1.778,.018,1.034)
 for(const s of [-1,1])b.box(gold,s*.149,.024,3.25,.42,.008,.071,0,s*.661)
 const wall=new Batch()
 wall.box('#ffe1ab',0,1.892,-3.992,10.063,3.813,.21)
 for(const y of [.307,1.206,3.789])wall.box(timber,0,y,-3.82,10.24,.185,.21)
 for(const x of [-4.888,-1.45,1.45,4.888])wall.box(oak,x,1.894,-3.819,.209,3.805,.212)
 wall.box('#fff7c1',0,2.402,-3.816,2.365,2.104,.14)
 for(const u of [-1.184,0,1.184])wall.box(timber,u,2.372,-3.708,.103,2.231,.176)
 for(const h of [1.3,2.663,3.477])wall.box(timber,0,h,-3.698,2.534,.103,.189)
 for(const s of [-1,1])wall.box(color,s*1.053,2.331,-3.549,.389,2.177,.125,0,0,-s*.117)
 const backdrop=wall.mesh();root.add(backdrop)
 // Dedicated furnishings share only the room envelope and safe central aisle.
 const home=['home','cabin','lodge'].includes(id)
 const fire=home||id==='inn'||id==='forge'
 if(fire){hearth(b,3.14);block(3.14,-3,2.25,1.43)}
 else{shelf(b,3.11,id);block(3.11,-3.45,2.32,1)}
 if(home||id==='clinic'){
   bed(b,-3.269,-1.929,home?'#398b8d':cream)
   block(-3.269,-1.929,1.91,2.843)
   table(b,3.118,.28,2.19,1.459,.91);block(3.118,.28,2.19,1.459)
   b.tube('#268976',3.43,1.119,.071,.222,.163,.424)
   flowers(b,3.43,1.437,.071)
   b.box('#754139',2.67,.976,.42,.618,.119,.46,0,-.22)
   b.box(cream,2.67,1.045,.42,.575,.039,.426,0,-.22)
   if(home){
     b.box(timber,-3.534,.452,1.31,1.783,.844,1.162)
     b.box(oak,-3.534,.968,1.31,1.825,.253,1.194)
     for(const i of [-1,1])b.box(bark,-3.534+.508*i,.593,1.31,.114,1.153,1.231)
     b.box(gold,-3.534,.807,1.927,.228,.271,.054)
     block(-3.534,1.31,1.825,1.231)
   }else{
     bed(b,-3.269,1.894,'#7fb5a1');block(-3.269,1.894,1.91,2.842)
   }
 }else if(id==='barn'){
   for(const x of [-3.47,3.47]){
     for(let j=0;j<3;j++){
       b.box(timber,x,.533,-2+j*1.8,2.57,1.059,.15)
       b.box(oak,x,.575,-2+j*1.8,2.647,.124,.211)
     }
     for(const z of [-1.21,.694]){
       b.box('#db9c37',x,.283,z,2.298,.56,1.542)
       for(let k=0;k<7;k++)b.box('#f4c767',x-1+k*.316,.574,z,.101,.044,1.13,0,.13*k)
     }
     block(x,-.174,2.66,3.828)
   }
 }else{
   shelf(b,-3.1,id);block(-3.1,-3.45,2.32,1.08)
   table(b,0,-.81,4.942,1.042,1.057)
   b.box(plank,0,.51,-.81,4.559,.977,.875)
   b.box(color,0,.61,-.353,2.273,.67,.056)
   b.box(gold,0,.619,-.311,.387,.387,.051,0,0,.785)
   block(0,-.81,4.95,1.052)
   if(id==='inn'||id==='store'){
     for(const a of [-1,0,1]){
       b.tube(cream,1.594*a,1.1,-.824,.404,.343,.08)
       for(let k=-1;k<=1;k++)b.rock(a===1?'#ca362c':'#f3b04d',a*1.594+k*.204,1.261,-.824,.171,.14,.192)
     }
     for(const u of [-3.331,3.331]){
       table(b,u,1.924,1.512,1.305,.898);block(u,1.924,1.512,1.305)
       b.tube('#a85e35',u,1.038,1.924,.176,.164,.28)
     }
   }else if(id==='forge'||id==='guild'){
     for(const u of [-1.422,1.422]){
       b.box(coal,u,1.235,-.803,.777,.349,.521)
       b.box(stone,u,1.467,-.803,1.177,.157,.556)
       b.box(oak,u,1.878,-.803,.082,.88,.091,0,0,.28)
       b.box(coal,u-.121,2.238,-.803,.516,.255,.244,0,0,.28)
     }
   }else{
     for(let i=-2;i<=2;i++)b.box(cream,i*.684,1.089,-.771,.556,.044,.652,0,i*.086)
   }
 }
 const furniture=b.mesh();root.add(furniture)
 const flame=new T.PointLight(fire?'#ff992b':'#ffde9b',fire?12:7,6,2)
 flame.position.set(fire?3.1:0,1.71,-1.95);root.add(flame)
 return {root,solids,animate(t:number,yaw:number){
   flame.intensity=fire?12+Math.sin(t*7)+.6*Math.sin(t*13):7
   backdrop.visible=Math.cos(yaw)>-.1
 },dispose(){
   root.removeFromParent()
   root.traverse(obj=>{if(obj instanceof T.Mesh){obj.geometry.dispose();obj.material.dispose()}})
   root.clear()
 }}
}
