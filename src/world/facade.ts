import type {Building} from './plan'
import {Batch,bark,cream,timber,oak,stone} from './palette'

const gold='#ffc651',slate='#334457'
export function facade(b:Batch,{id,color}:Building){
 const shop=id==='store'||id==='inn'
 if(shop){
   for(let j=-6;j<=6;j++){
     const fabric=j%2?cream:color
     b.box(fabric,j*.443,2.73,2.58,.447,.106,1.36,.26)
     b.box(fabric,j*.443,2.45,3.21,.447,.233,.084)
     b.rock(fabric,j*.443,2.35,3.21,.226,.141,.052)
   }
 }
 if(id==='hall'||id==='guild'||id==='barn'){
   b.box(cream,0,5.44,-.61,1.55,2.32,1.56)
   for(const s of [-1,1]){
     b.box(timber,.758*s,5.6,.17,.12,2,.106)
     b.box(color,s*2.34,2.09,2.276,.467,2.15,.071)
     b.box(gold,s*2.34,1.58,2.332,.24,.24,.038,0,0,.785)
   }
   b.box(bark,0,6.61,-.61,2.01,.17,2.01)
   b.tube(color,0,7.54,-.61,.034,1.56,1.81,4)
   b.rock(gold,0,8.42,-.61,.183)
   b.box(timber,0,8.9,-.61,.06,1,.06)
   b.box(id==='barn'?'#cc4335':color,.507,9.09,-.61,1,.61,.076)
   b.box(gold,.3,9.09,-.553,.26,.26,.06,0,0,.78)
   b.rock(bark,0,5.97,.182,.549,.549,.12)
   b.rock(cream,0,5.97,.252,.459,.459,.117)
   b.box(slate,0,6.102,.378,.055,.323,.052)
   b.box(slate,.101,5.902,.378,.263,.048,.052,0,0,-.62)
 }
 if(id==='forge'){
   for(const x of [-1.5,1.45]){
     b.box('#795048',x,4.21,-.5,.91,4.818,.94)
     for(const y of [4.82,5.32,5.82,6.51])b.box(slate,x,y,-.5,1.006,.13,1.01)
     b.box('#e77133',x,6.623,-.5,.695,.038,.652)
   }
 }
 if(id==='barn'){
   for(const s of [-1,1]){
     b.box('#a93726',s*.642,1.421,2.41,1.265,2.542,.128)
     b.box(cream,s*.642,1.421,2.495,.107,2.766,.066,0,0,s*.44)
     b.box(cream,s*1.31,1.45,2.504,.151,2.858,.155)
   }
 }
 // Hand-painted gable medallions
 if(id==='home'||id==='cabin'||id==='lodge')return
 b.rock(bark,0,3.9,2.362,.812,.793,.142)
 b.rock(color,0,3.9,2.461,.69,.689,.123)
 const stamp=(x:number,y:number,w:number,h:number,tilt=0,c=cream)=>b.box(c,x,3.9+y,2.61,w,h,.049,0,0,tilt)
 if(id==='clinic'){stamp(0,0,.24,.89);stamp(0,0,.89,.24)}
 if(id==='forge'){stamp(-.08,-.09,.139,.611,-.53,oak);stamp(.1,.195,.694,.301,-.53,stone)}
 if(id==='guild')for(const i of [-1,1]){stamp(0,0,.097,1,i*.74);stamp(.19*i,-.21,.356,.098,i*.74,gold)}
 if(id==='store'){stamp(0,-.132,.68,.413);stamp(0,.14,.394,.354,0,gold);stamp(0,.14,.236,.204,0,color)}
 if(id==='inn'){stamp(0,-.07,.77,.243);for(const i of [-1,0,1])stamp(.19*i,.225,.066,.188,.23)}
 if(id==='hall'||id==='barn')for(const i of [-1,0,1])stamp(i*.186,0,.11,.68-Math.abs(i)*.14,-i*.45,gold)
}
