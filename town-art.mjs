// Original schematic illustrations for the interactive, fictional town UI.
const box=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+c+'" stroke="#34495a" stroke-width="1.4"/>';
const windows=(x,y,n)=>Array.from({length:n},(_,i)=>box(x+i*17,y,10,12,"#dce8ed")).join("");
const roof=(x,y,w)=>'<path d="M'+(x-5)+' '+y+' L'+(x+w/2)+' '+(y-24)+' L'+(x+w+5)+' '+y+' Z" fill="#b96c50" stroke="#34495a" stroke-width="1.6"/>';
const tree=(x,y)=>'<path d="M'+x+' '+y+' v18" stroke="#795c45" stroke-width="4" stroke-linecap="round"/><circle cx="'+x+'" cy="'+(y-5)+'" r="13" fill="#7ca38d" stroke="#405e54" stroke-width="1.3"/>';
const base='<rect x="4" y="6" width="152" height="100" rx="14" fill="#e7eee9"/><path d="M4 92 H156" stroke="#c1ccc4" stroke-width="12"/><path d="M4 92 H156" stroke="#fff" stroke-width="1.2" stroke-dasharray="7 7"/>';
const building=(x,y,w,h,c)=>box(x,y,w,h,c)+windows(x+8,y+9,Math.max(1,Math.floor((w-10)/17)))+box(x+w/2-6,y+h-18,12,18,"#687d84");
const scenes={
 school:building(25,30,110,55,"#e7d2a6")+roof(25,30,110)+'<circle cx="80" cy="23" r="8" fill="#fff" stroke="#34495a"/><path d="M80 18v5l4 2" fill="none" stroke="#34495a"/>',
 hospital:building(31,30,98,55,"#f1e7dd")+box(64,17,32,27,"#fff")+'<path d="M80 23v15m-7-7h14" stroke="#aa5049" stroke-width="5"/>',
 library:building(26,41,108,44,"#e3cbad")+roof(26,41,108)+'<path d="M68 30q12-6 24 0v12q-12-6-24 0z" fill="#fff" stroke="#34495a"/><path d="M80 29v12" stroke="#34495a"/>',
 market:building(20,39,58,46,"#f3dfc0")+building(83,39,57,46,"#e0c3a8")+'<path d="M17 47h64l-7 15H23zM80 47h63l-7 15H86z" fill="#ca795f" stroke="#34495a"/><path d="M34 48l-3 13m20-13v13m17-13l3 13m26-13l-3 13m20-13v13m17-13l3 13" stroke="#fff" stroke-width="4"/>',
 farm:'<path d="M9 79l49-40 45 40-49 8z" fill="#a8bc83" stroke="#597956"/><path d="M21 75l37-30m-18 34l30-25m-12 29l23-20" stroke="#6b8f67" stroke-width="3"/>'+building(95,34,48,48,"#dcb79c")+roof(95,34,48),
 park:tree(34,39)+tree(70,32)+tree(126,40)+'<ellipse cx="80" cy="77" rx="32" ry="10" fill="#9fc7d2" stroke="#456976"/><path d="M18 87q42-19 124 0" stroke="#d8c29a" stroke-width="8" fill="none"/>',
 zoo:'<ellipse cx="54" cy="67" rx="37" ry="20" fill="#b6cda3" stroke="#55735b"/><path d="M25 75v-30m15 36V39m16 43V39m16 39V43m14 30V49M23 49q33-17 66 0" stroke="#657b72" fill="none" stroke-width="2"/>'+building(101,38,41,44,"#c1d7db")+'<path d="M108 55q10-8 22 0q-12 9-22 0z" fill="#6e9eae"/>',
 station:building(20,25,120,38,"#c7d4d6")+'<rect x="19" y="67" width="122" height="22" rx="8" fill="#8eaebd" stroke="#34495a" stroke-width="1.8"/>'+windows(30,70,6)+'<path d="M8 90h144m-144 7h144" stroke="#52646d" stroke-width="2"/>',
 factory:box(20,41,120,43,"#bacbd0")+'<path d="M20 41V22l27 19V22l27 19V22l27 19H140" fill="#93aab0" stroke="#34495a" stroke-width="1.6"/>'+box(115,12,14,33,"#c5b7a1")+windows(29,53,6)+box(65,65,31,19,"#617c89"),
 cityhall:building(21,35,78,50,"#d7ceb9")+roof(21,35,78)+box(104,44,38,41,"#dca38a")+'<path d="M108 68h30v14h-30z" fill="#ae5c49" stroke="#34495a"/><circle cx="115" cy="83" r="4" fill="#34495a"/><circle cx="132" cy="83" r="4" fill="#34495a"/>',
 studio:building(25,30,110,55,"#d4c3df")+'<rect x="46" y="43" width="64" height="32" rx="4" fill="#405466"/><path d="M70 49l18 10-18 10z" fill="#f3cf89"/>',
 sports:'<rect x="12" y="23" width="136" height="63" rx="29" fill="#c7816b" stroke="#34495a" stroke-width="1.5"/><rect x="23" y="31" width="114" height="47" rx="22" fill="#83a78b" stroke="#fff" stroke-width="2"/><rect x="40" y="38" width="80" height="33" fill="none" stroke="#fff"/><path d="M80 38v33" stroke="#fff"/><circle cx="80" cy="54" r="8" fill="none" stroke="#fff"/>',
 town:building(12,35,48,43,"#e7d2a6")+roof(12,35,48)+building(64,20,42,58,"#c3d2da")+building(111,45,37,33,"#dfb99c")+tree(18,70)+tree(145,72)
};
export function landmark(id){return '<svg viewBox="0 0 160 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" class="landmark">'+base+(scenes[id]||scenes.town)+'</svg>';}
