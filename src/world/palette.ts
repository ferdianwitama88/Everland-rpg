import * as T from 'three'

// Bake solid facets to a single draw per independently fading prop.
export class Batch {
 private cells = new Map<string,Batch>()
 constructor(private cellSize=0){}
 *tiles(){for(const cell of this.cells.values())yield cell.mesh()}
 private positions:number[]=[]
 private colors:number[]=[]
 private normals:number[]=[]
 private add(g:T.BufferGeometry,c:string,x:number,y:number,z:number,w:number,h:number,d:number,rx=0,ry=0,rz=0){
   if(this.cellSize){
     const id=Math.floor(x/this.cellSize)+','+Math.floor(z/this.cellSize)
     if(!this.cells.has(id))this.cells.set(id,new Batch())
     this.cells.get(id)!.add(g,c,x,y,z,w,h,d,rx,ry,rz)
     return
   }
   const geometry=g.index?g.toNonIndexed():g
   geometry.scale(w,h,d).rotateX(rx).rotateZ(rz).rotateY(ry).translate(x,y,z)
   geometry.computeVertexNormals()
   this.positions.push(...geometry.attributes.position.array)
   this.normals.push(...geometry.attributes.normal.array)
   const {r,g:green,b}=new T.Color(c)
   for(let i=0;i<geometry.attributes.position.count;i++)this.colors.push(r,green,b)
   geometry.dispose()
   if(g!==geometry)g.dispose()
 }
 box(c:string,x:number,y:number,z:number,w:number,h:number,d:number,rx=0,ry=0,rz=0){
   this.add(new T.BoxGeometry(),c,x,y,z,w,h,d,rx,ry,rz)
 }
 rock(c:string,x:number,y:number,z:number,w:number,h=w,d=w,tilt=0){
   this.add(w<.22?new T.IcosahedronGeometry(1):new T.DodecahedronGeometry(1),c,x,y,z,w,h,d,0,x+z,tilt)
 }
 tube(c:string,x:number,y:number,z:number,top:number,r:number,h:number,n=8,rz=0){
   if(h<.017){
     const disk=new T.CircleGeometry(top,n).rotateX(-Math.PI/2)
     this.add(disk,c,x,y+h/2,z,1,1,1)
     return
   }
   this.add(new T.CylinderGeometry(top,r,h,n,1,false),c,x,y,z,1,1,1,0,0,rz)
 }
 mesh(){
   const g=new T.BufferGeometry()
   for(const [k,arr] of Object.entries({position:this.positions,normal:this.normals,color:this.colors}))
     g.setAttribute(k,new T.Float32BufferAttribute(arr,3))
   const mesh=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true}))
   mesh.castShadow=mesh.receiveShadow=true
   return mesh
 }
}
export const timber='#804630', bark='#563335', oak='#be7542', stone='#afa794', cream='#ffedbe', leaf='#598932'
export function random(seed:number){
 return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
}
