export const trades=['Warrior','Farmer','Miner','Blacksmith','Mage','Fisherman','Merchant','Explorer','Chef','Lumberjack'] as const
export type Trade=typeof trades[number]
export const species=['Chicken','Cow','Sheep','Goat','Horse']
export const products=['Egg','Milk','Wool','Milk','Manure'] as const
export const seasons=['Spring','Summer','Autumn','Winter']
export const skies=['Sunny','Cloudy','Rain','Thunderstorm','Fog','Snow']
export const crops=['Turnip','Tomato','Pumpkin','Leek'] as const
export const neighbours=['Mira','Toma','Nell','Kit','Sol','Wren','Finn','Basil','Rune','Cora','Sage','Alba','Pip','Iris']
export const prices={
 Herb:5,Wood:6,Stone:4,Copper:9,Iron:17,Crystal:33,Silver:28,Goldstone:48,Sapphire:70,Starsteel:96,
 Mushroom:10,Apple:6,Seed:3,Manure:4,Feed:2,Turnip:17,Tomato:21,Pumpkin:26,Leek:22,
 Prime:39,Sunfruit:92,Egg:11,Milk:16,Wool:22,Carp:11,Trout:21,Moonfin:80,
 Jelly:12,Fang:23,Rune:53,Ember:68,Relic:120,Lotus:34,Frostbloom:43,
 Soup:32,Pie:48,Tonic:25,Ingot:46,Lamp:39,Chair:28,Hoe:12,Axe:15,Pick:15,Rod:11,
 Sword:20,Sabre:88,Staff:80,Aegis:126,Mail:154,Charm:98,Crown:420,Boots:36,Gloves:32,Pack:44,Trousers:22,Blade:360
}
export type Item=keyof typeof prices
export const items=Object.keys(prices) as Item[]
export const slots=['Hand','Shield','Head','Body','Feet','Legs','Hands','Back','Ring'] as const
export type Slot=typeof slots[number]
export const fit:Partial<Record<Item,Slot>>={Axe:'Hand',Hoe:'Hand',Pick:'Hand',Sword:'Hand',Rod:'Hand',Sabre:'Hand',Staff:'Hand',Blade:'Hand',Aegis:'Shield',Crown:'Head',Boots:'Feet',Trousers:'Legs',Gloves:'Hands',Mail:'Body',Pack:'Back',Charm:'Ring'}
export const food:Partial<Record<Item,number>>={Apple:16,Soup:48,Pie:70,Tonic:60,Milk:21}
export const regions=[
// name, colour, ground, node, guardian, prerequisite (-1 open)
['Whispering Forest','#479362','#7fa94c','Wood','Mossling',-1],
['Ironstone Mine','#827586','#766466','Copper','Oreling',-1],
['Briar Hollow','#657949','#546648','Mushroom','Briar King',0],
['Royal Capital','#c19052','#e6c388','Apple','Royal fair',2],
['Mystic Lake','#3e989b','#a7bf72','Lotus','Tide wisp',2],
['Frostpeak Mountain','#759abb','#dbecf4','Frostbloom','Ice wolf',4],
['Ancient Ruins','#aa6740','#bb935f','Rune','Stone Oracle',5],
['Forgotten Realm','#824dac','#563564','Starsteel','Night Sovereign',6]
] as const
export const rules={dayMinutes:1440,secondsPerDay:1440,seasonDays:30,cap:100,stack:99,plots:8,animalSlots:10,
 farmCost:110,barnCost:160,homeCost:200,shopCost:125,animalCosts:[25,68,60,48,95],xpCap:9900}
export const list=<T>(count:number,f:(i:number)=>T)=>Array.from({length:count},(_,i)=>f(i))
export const dict=<K extends string,V>(keys:readonly K[],f:(k:K)=>V)=>Object.fromEntries(keys.map(k=>[k,f(k)])) as Record<K,V>
