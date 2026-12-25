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
