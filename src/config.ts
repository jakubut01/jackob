export type Piece = {
 name:string; description:string; image:string; background:string;
 model?:string; video?:string; frames?:string[];
 animation:'rise'|'turn'|'focus'; intensity:number; scale:number; x:number; y:number
}
export const contact={handle:'@obscurum.jwrl',instagram:'https://www.instagram.com/obscurum.jwrl/'}
export const hero={image:'piece-16.webp',mobile:'piece-16.webp',video:'film.mp4',loopEnd:3.04,tagline:'Art for the unseen.'}
export const rings='piece-15.webp'
export const gallery:[string,string,string,number,number][]=[
 ["piece-10.webp","Collare Divinum","A miniature image framed in tin.",1.11,0.76],
 ["piece-19.webp","Stella","Tin claws hold a pale, five-pointed star.",1.03,0.53],
 ["piece-22.webp","Signum","A hand-shaped tin band resting on moss.",0.96,0.4],
 ["piece-18.webp","Stella","Two pendants, shown side by side for scale.",0.8,0.33],
 ["piece-4.webp","Favilla","A miniature portrait beneath a tin loop.",1.15,0.49],
 ["piece-16.webp","Stella","A blush of pink at the end of the chain.",1.03,0.58],
 ["piece-20.webp","Signum","A sliver of light along the inner edge.",1.18,0.54],
 ["piece-9.webp","Collare Divinum","The pendant resting in the palm.",0.87,0.34],
 ["piece-13.webp","Cor","A small portrait held by four folded points.",1,0.42],
 ["piece-8.webp","Collare Divinum","The tin back catches the light.",1.15,0.55],
 ["piece-21.webp","Signum","An uneven outline seen from above.",0.91,0.54],
 ["piece-17.webp","Umbra","A dark centre set in an uneven rim of tin.",1.19,0.47],
 ["piece-0.webp","Umbra","A small silhouette against brushed metal.",0.91,0.42],
 ["piece-14.webp","Cor","Light picks out the ridges on the reverse.",1,0.39],
 ["piece-3.webp","Favilla","A warm reflection on a cool surface.",1.08,0.44],
 ["piece-11.webp","Umbra","A close view of the raised surface.",0.99,0.4],
 ["piece-7.webp","Umbra","The chain casts a line across the metal.",0.96,0.4],
 ["piece-5.webp","Umbra","Fine links follow the texture of the lichen.",0.98,0.38],
 ["piece-6.webp","Cor","The portrait against brushed metal.",1.06,0.43],
 ["piece-2.webp","Umbra","The reverse, seen at an angle.",0.96,0.37],
 ["piece-12.webp","Umbra","A narrow opening in a sculpted rim.",1,0.45],
 ["piece-1.webp","Favilla","A final view of the textured back.",1.07,0.38],
 ["piece-23.webp","Nox","A black Baltic stone with a pale vein and a crescent of pointed tin.",1.16,.36],
 ["piece-24.webp","Nox","Light grazing the reverse of the black stone.",1.18,.36],
 ["piece-25.webp","Nox","The dark pendant against a brushed metal disc.",1.15,.36],
 ["piece-26.webp","Cinis","A small pendant with a warm centre crossed by a slender ridge of tin.",.89,.41],
 ["piece-27.webp","Cinis","Fine marks on the tin back of the pendant.",.87,.31],
 ["piece-28.webp","Votum","An irregular hand-shaped tin ring seen from above.",1.03,.22],
 ["piece-29.webp","Votum","The low, uneven profile of the band among dark lichen.",.98,.17],
 ["piece-30.webp","Vigilia","A chain and a small devotional figure framed by pointed folds of tin.",.99,.53],
 ["piece-31.webp","Vigilia","A close view of the figure against a deep green background.",1.07,.57],
 ["piece-32.webp","Vigilia","The hand-shaped tin back of the pendant and its hanging loop.",.82,.28]
]
// Exposure and saturation are tuned for each photograph.
export function grade(path:string){
 const entry=gallery.find(([src])=>src===path)
 const exposure=entry?.[3]??1.04, saturation=entry?.[4]??.36
 const focus:Record<string,string>={
  'piece-23.webp':'49% 57%', 'piece-24.webp':'50% 70%', 'piece-25.webp':'50% 56%',
  'piece-26.webp':'48% 47%', 'piece-27.webp':'50% 43%', 'piece-28.webp':'49% 57%', 'piece-29.webp':'48% 58%',
  'piece-30.webp':'50% 56%', 'piece-31.webp':'54% 65%', 'piece-32.webp':'50% 61%'
 }
 return {objectPosition:focus[path],filter:'saturate('+saturation+') brightness('+exposure+') contrast(1.05) sepia(.06)'}
}
export const works:Piece[]=[
 {name:'Collare Divinum',description:'A tiny devotional image in a rippled tin frame.',image:'piece-10.webp',background:'',model:'',video:'',frames:[],animation:'turn',intensity:.55,scale:1,x:0,y:0},
 {name:'Stella',description:'Five tin tips trace the edges of a pale pink star.',image:'piece-19.webp',background:'',animation:'rise',intensity:.65,scale:.9,x:0,y:0},
 {name:'Vigilia',description:'The sickness had already begun to take its toll.',image:'piece-30.webp',background:'',animation:'turn',intensity:.55,scale:1,x:0,y:0},
 {name:'Signum',description:'The contour of this tin band changes with every turn.',image:'piece-22.webp',background:'',animation:'focus',intensity:.65,scale:.88,x:0,y:0}
,
 {name:'Cor',description:'A warm portrait held by four folds of tin.',image:'piece-13.webp',background:'',animation:'turn',intensity:.65,scale:.98,x:0,y:0},
 {name:'Umbra',description:'A miniature scene framed by a jagged edge of tin.',image:'piece-17.webp',background:'',animation:'focus',intensity:.65,scale:1,x:0,y:0},
 {name:'Favilla',description:'A tiny portrait glows like an ember beneath a loop of tin.',image:'piece-4.webp',background:'',animation:'turn',intensity:.55,scale:1,x:0,y:0},
 {name:'Nox',description:'A black Baltic stone necklace edged with hand-shaped tin.',image:'piece-25.webp',background:'',animation:'focus',intensity:.55,scale:.95,x:0,y:0}
]
// Each group lists positions in gallery (counting from zero).
export const groups=[
 {name:'Vigilia',views:[29,30,31],story:'The sickness had already begun to take its toll. Each night she lit a candle for every soul the village had lost. By Sunday, the chapel was too bright to sleep beside.'},
 {name:'Nox',views:[24,22,23],story:'The night the lighthouse went dark, she found a black stone on the shore. Three times it flashed in her palm. Far out at sea, three lights answered.'},
 {name:'Cinis',views:[25,26],story:'At dawn he sifted the ashes of the house. A single ember caught on his sleeve. All winter, it kept a room warm that was no longer there.'},
 {name:'Votum',views:[27,28],story:'They spoke their vows through the wall between two flats. When the building came down, a ring lay in the plaster at the height of her lips.'},
 {name:'Collare Divinum',views:[0,7,9],story:'The chapel sank before the first frost. Each winter, someone still lights a candle beneath the ice.'},
 {name:'Stella',views:[1,5,3],story:'The sailors followed a single star home. By dawn it was shining from the seabed.'},
 {name:'Signum',views:[2,10,6],story:'She buried the ring at low tide. That night she woke to the sound of it tapping against her window.'},
 {name:'Cor',views:[8,18,13],story:'For seven years the house stood empty. Then a child pressed her ear to the door and heard a heart beating.'},
 {name:'Umbra',views:[11,20,12,17,16,19,15],story:'He came back from the Baltic without his shadow. At dusk it still walks the shore, wearing his old coat.'},
 {name:'Favilla',views:[4,14,21],story:'After the fire, she carried one ember out of the ruins. It still glows when someone speaks his name.'}
]
// Gallery index, magnification and focal point in the square detail frame.
export const details:Record<number,[number,number,number,string]>={
 20:[3.35,52,61,'The miniature and its toothed rim'],
 16:[4.1,52,30,'The chain passing through the tin loop'],
 15:[3.65,51,63,'Raised marks on the back of the pendant']
}
