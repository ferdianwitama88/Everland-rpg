import {it,expect} from 'vitest'
import {Clock,Traveller,blocks} from '../src/core/motion'
import {tune as t} from '../src/config/tuning'
const right={x:1,z:0,fast:false}
it('preserves travel distance at 30, 60, 120 Hz and diagonally',()=>{
  for(const rate of [30,60,120]) for(const z of [0,1]){
    const clock=new Clock(),p=new Traveller([])
    for(let i=0;i<rate;i++)clock.advance(1/rate,()=>p.step({...right,x:-1,z},0))
    expect(Math.hypot(p.x,p.z)).toBeCloseTo(t.walk)
  }
})
it('caps suspended frames',()=>{
 let n=0;new Clock().advance(30,()=>n++)
 expect(n).toBe(6)
})
it('turns controls with the view and sprints',()=>{
 const p=new Traveller([])
 p.step({...right,fast:true},Math.PI/2)
 expect(p.z).toBeCloseTo(-t.sprint/60)
 expect(p.gait).toBe('Sprint')
})
it('slides alongside a wall and stops against it',()=>{
 const p=new Traveller([{x:1,z:0,w:.5,d:10}])
 for(let i=0;i<40;i++)p.step({...right,z:1},0)
 expect(p.x).toBeLessThan(.45);expect(p.z).toBeGreaterThan(1)
 for(let i=0;i<4;i++)p.step(right,0)
 expect(p.gait).toBe('Idle')
})
it('allows crossing only at the bridge, confines player to the map',()=>{
 expect(blocks({x:t.riverX,z:0},[])).toBe(true)
 const p=new Traveller([]);p.z=t.bridgeZ
 for(let i=0;i<300;i++)p.step({...right,fast:true},0)
 expect(p.x).toBeGreaterThan(14);expect(p.x).toBeLessThanOrEqual(t.bounds)
})

import {readFileSync} from 'node:fs'
import {Scene} from 'three'
import {village} from '../src/world/village'
it('ships a skinned GLB with all movement clips',()=>{
 const glb=readFileSync('public/assets/rowan.glb')
 expect(glb.toString('ascii',0,4)).toBe('glTF')
 expect(glb.readUInt32LE(8)).toBe(glb.length)
 const json=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)))
 expect(json.skins[0].joints.length).toBeGreaterThanOrEqual(6)
 expect(json.animations.map((a:{name:string})=>a.name).sort()).toEqual(['Idle','Sprint','Walk'])
})
it('matches the authored village to the route from spawn across the bridge',()=>{
 const {solids}=village(new Scene())
 const p=new Traveller(solids)
 expect(blocks(p,solids)).toBe(false)
 for(let i=0;i<45;i++)p.step({x:0,z:1,fast:false},0)
 for(let i=0;i<185;i++)p.step(right,0)
 expect(p.x).toBeGreaterThan(10)
 expect(blocks({x:-4.55,z:-5.16},solids)).toBe(true)
 expect(blocks({x:2.03,z:.57},solids)).toBe(true)
},20000)
