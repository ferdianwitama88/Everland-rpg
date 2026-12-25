import {Batch,oak,bark,stone,cream,timber,random} from './palette'
import {flowers} from './props'
import {tune} from '../config/tuning'
import type {Box} from '../core/motion'

export function districts(land:Batch,b:Batch,solids:Box[]){
 const rng=random(319)
 const block=(x:number,z:number,w:number,d:number)=>solids.push({x,z,w,d})
 function rail(x:number,z:number,n:number,vertical=false){
   for(let j=0;j<=n;j++){
     const u=x+(vertical?0:j),v=z+(vertical?j:0)
     b.box(oak,u,.52,v,.16,1.04,.16)
     b.tube('#efb766',u,1.093,v,.047,.138,.114,4)
     if(j<n)for(const h of [.36,.793])b.box(timber,u+(vertical?0:.5),h,v+(vertical?.5:0),vertical?.092:1,.129,vertical?1:.092)
   }
   block(x+(vertical?0:n/2),z+(vertical?n/2:0),vertical?.16:n+.16,vertical?n+.16:.16)
 }
 // Field and open-gate pasture
 rail(-14.3,-8.3,6);rail(-14.3,-8.3,7,true);rail(-8.3,-8.3,7,true)
 rail(-14.3,-1.3,2);rail(-10.3,-1.3,2)
 rail(-22,-17.5,5);rail(-22,-17.5,9,true);rail(-17,-17.5,6,true)
 rail(-22,-8.5,5)
 for(let i=0;i<4;i++)for(let j=0;j<5;j++){
   const u=-13.55+1.126*i+(i>1?1.12:0),v=-7.46+1.184*j
   land.box('#894028',u,.007,v,1.097,.042,1.142)
   for(const s of [-1,0,1])land.box('#b06238',u+.338*s,.037,v,.279,.06,1.046)
   if(i===2||i===3&&j>2)continue
   for(const s of [-1,1]){
     const q=u+.244*s
     if(i===1)b.rock('#ff9d27',q,.157,v,.18,.168,.18)
     for(let k=-1;k<2;k++)b.rock(k?'#458338':'#a3c73c',q+k*.086,.194+.05*i,v,.093,.189+.05*i,.104,-k*.619)
   }
 }
 // Straw guardian, hay bales and trough
 block(-10.19,-6.28,.51,.41)
 b.box(timber,-10.19,.882,-6.28,.131,1.793,.136)
 b.box('#27747a',-10.19,1.232,-6.28,1.37,.146,.208)
 b.tube('#3a8a89',-10.19,1.073,-6.28,.206,.341,.682)
 b.rock('#ffa659',-10.19,1.63,-6.28,.332)
 b.tube('#deb351',-10.19,1.909,-6.28,.361,.543,.089)
 b.tube('#edbe61',-10.19,2.041,-6.28,.173,.309,.269)
 for(const u of [-.124,.124])b.rock(bark,-10.19+u,1.667,-5.997,.045)
 for(const [u,v] of [[-20.9,-1.73],[-21,-16.6],[-20,-16.6],[-20.8,-15.59]]){
   b.box('#e7ae49',u,.418,v,.968,.825,.978)
   for(const a of [-1,1])b.box('#936035',u+.26*a,.422,v,.069,.843,.989)
   block(u,v,.96,.96)
 }
 b.box(timber,-21.23,.286,-12.21,.883,.571,2.29)
 b.box('#65c3c7',-21.23,.58,-12.21,.737,.06,2.101)
 block(-21.23,-12.21,.86,2.27)
 // Reflective shallows, water lilies and rushes
 const p=tune.pond
 for(let i=0;i<3;i++)land.tube(['#dac08a','#79ceb2','#3baeb1'][i],p.x,.019+i*.009,p.z,p.r+.24-i*.48,p.r,.008,40)
 for(let j=0;j<52;j++){
   const a=2*Math.PI*j/52,u=p.x+Math.sin(a)*p.r,v=p.z+Math.cos(a)*p.r
   if(j%3===0)b.rock(stone,u,.051,v,.26+rng()*.21,.23,.373)
   if(j%7===1){
     for(let k=0;k<4;k++){
       const h=.45+rng()*.6
       b.tube('#72802c',u+.087*k,h*.5,v,.024,.041,h,5)
       b.tube('#ac5f27',u+.087*k,h,v,.057,.063,.242,6)
     }
   }
   if(j%4===1){
     const x=p.x+Math.sin(a)*(3.7-rng()),z=p.z+Math.cos(a)*3.28
     b.tube('#518943',x,.056,z,.391,.391,.01)
     for(const i of [-1,0,1])b.rock(i?'#f4a0ad':'#fff4ce',x+.082*i,.152,z,.089,.126,.077,-i*.6)
   }
 }
 // Produce stalls
 for(const [x,z,c] of [[11.3,5.5,'#d34837'],[18.91,5.5,'#188780'],[21,9.71,'#ad5383']] as const){
   block(x,z,3.09,1.683)
   b.box(oak,x,.491,z,3.06,.972,1.55)
   for(const s of [-1,1]){
     b.box(timber,x+1.441*s,1.259,z,.106,2.531,.121)
     b.box(bark,x,s*.356+.481,z+.785,3.077,.104,.074)
   }
   for(let j=-4;j<=4;j++){
     const u=x+j*.382,f=j%2?cream:c
     b.box(f,u,2.396,z,.382,.126,2.138,.184)
     b.box(f,u,2.065,z+1.021,.381,.289,.114)
     b.rock(f,u,1.942,z+1.026,.199,.129,.059)
     for(let k=-1;k<=1;k++)b.rock(j<-1?'#ca302b':j>1?'#89b840':'#ffa92d',u,1.076,z+k*.358,.176)
   }
   for(let j=0;j<4;j++)b.box(timber,x-1.519+j*1.016,1.069,z,.061,.208,1.626)
 }
 // Festival plaza with a stepped fountain, garlands and benches
 const x=17.76,z=14.58
 land.tube('#c99567',x,.031,z,4.76,4.76,.011,24)
 land.tube('#f3d294',x,.04,z,4.45,4.45,.011,24)
 for(let i=0;i<24;i++){
   const a=i*Math.PI/12
   land.box(i%2?'#ce9256':'#fff0b3',x+Math.sin(a)*4,.051,z+Math.cos(a)*4,.42,.01,.42,0,a+.785)
 }
 for(const [h,r,c] of [[.141,1.84,stone],[.32,1.64,'#c49268'],[.557,1.748,cream],[.58,1.544,'#2fb5c1'],[1.079,.319,stone],[1.6,.824,cream],[1.657,.721,'#65dada'],[2,.166,stone]] as const)
   b.tube(c,x,h/2+.054,z,r,r,h,12)
 b.rock('#ffb332',x,2.164,z,.304,.491,.304)
 for(let j=0;j<8;j++){
   const a=j*Math.PI/4
   const u=x+Math.sin(a)*1.323,v=z+Math.cos(a)*1.323
   block(u,v,.772,.772)
   for(let k=0;k<7;k++){
     const d=.694+k*.064
     b.rock('#98e9ea',x+Math.sin(a)*d,1.761-k*k*.027,z+Math.cos(a)*d,.071,.077+k*.021,.071)
   }
 }
 block(x,z,1.87,1.87)
 for(const s of [-1,1]){
   const v=z+s*4.33
   for(const t of [-1,1]){
     const u=x+t*3.96
     b.box(timber,u,1.996,v,.161,4,.161)
     b.rock('#ffbe46',u,4.068,v,.194)
     block(u,v,.176,.176)
     flowers(b,u,.122,v+.21)
   }
   for(let j=-8;j<=8;j++){
     const u=x+j*.462,h=3.52+j*j*.006
     b.box(bark,u,h,v,.475,.031,.034,0,0,j*.026)
     b.tube(['#e05941','#ffbe43','#22877d',cream][(j+8)%4],u,h-.231,v,.22,0,.462,4)
   }
   const u=x+s*3.33
   b.box(oak,u,.511,z,.621,.134,2.21)
   b.box(timber,u+s*.312,.91,z,.11,.59,2.21)
   for(const t of [-1,1])b.box(bark,u,.264,z+.845*t,.46,.49,.166)
   block(u,z,.744,2.206)
 }
}
