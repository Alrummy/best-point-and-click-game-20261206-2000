export const W=1280,H=720;
export const SCENES={
 dome:{bounds:{minX:90,maxX:1190,minY:395,maxY:565},start:{x:430,y:520},ada:{x:965,y:438},hotspots:[
 {id:'ada',label:'Talk to Ada',rect:[855,345,1085,535],walk:{x:850,y:500},verb:'talk'},
 {id:'telescope',label:'Look at telescope',rect:[420,210,810,515],walk:{x:630,y:495},verb:'look'},
 {id:'vent',label:'Use floor vent',rect:[175,498,330,583],walk:{x:280,y:545},verb:'look'},
 {id:'charts',label:'Look at star charts',rect:[1020,175,1198,330],walk:{x:1022,y:500},verb:'look'},
 {id:'lamp',label:'Look at desk lamp',rect:[895,365,985,430],walk:{x:858,y:505},verb:'look'},
 {id:'lever',label:'Pull dome lever',rect:[1120,350,1198,505],walk:{x:1090,y:500},verb:'use'},
 {id:'workshopDoor',label:'Go to workshop',rect:[40,210,145,520],walk:{x:155,y:510},verb:'use'}]},
 workshop:{bounds:{minX:80,maxX:1195,minY:405,maxY:567},start:{x:430,y:520},hotspots:[
 {id:'toolbox',label:'Look in toolbox',rect:[170,355,390,510],walk:{x:360,y:505},verb:'use'},
 {id:'cabinet',label:'Use instrument cabinet',rect:[770,170,1010,525],walk:{x:730,y:510},verb:'use'},
 {id:'window',label:'Look through window',rect:[260,115,565,320],walk:{x:530,y:495},verb:'look'},
 {id:'workbench',label:'Look at workbench',rect:[465,350,765,510],walk:{x:650,y:505},verb:'look'},
 {id:'door',label:'Return to dome',rect:[1085,230,1235,555],walk:{x:1080,y:510},verb:'use'},
 {id:'domeDoor',label:'Return to dome',rect:[35,210,145,535],walk:{x:160,y:510},verb:'use'}]}}
export const ITEMS={magnet:{name:'Magnet on string',short:'Magnet',color:'#86b7c6'},key:{name:'Iron key',short:'Key',color:'#bfc3b2'},crank:{name:'Brass crank',short:'Crank',color:'#d7a950'},oil:{name:'Oil flask',short:'Oil',color:'#b8a74b'}};
export const COLORS={night:'#111a2d',deep:'#18243a',brass:'#c99a4d',wood:'#634536',lamp:'#ffc979',paper:'#d6c397',cream:'#f2e4c6'};
export const FONT='Georgia, serif';
