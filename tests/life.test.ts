import {expect,it} from 'vitest'
import {fresh,add,commit,use,stats,take} from '../src/gameplay/state'
import {validate} from '../src/save/store'
it('prevents removal of equipped gear and partial swaps',()=>{
const s=fresh();expect(stats(s).attack).toBe(15)
expect(()=>take(s,'Sword')).toThrow();use(s,'Sword');expect(stats(s).attack).toBe(5)
expect(()=>commit(s,d=>{take(d,'Sword');add(d,'Herb',100)})).toThrow()
expect(s.bag.Sword).toBe(1)
})
it('migrates prior settings and rejects corrupted inventory',()=>{
const s=fresh();const {ambience,...prior}=s
expect(validate({...prior,version:1}).ambience).toBe(ambience)
s.bag.Sword=0;expect(()=>validate(s)).toThrow()
s.bag.Sword=1;s.bag.Apple=-1;expect(()=>validate(s)).toThrow()
})
