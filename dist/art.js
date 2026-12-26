const paths={
 question:'<circle cx="12" cy="12" r="9.2"/><path d="M9.3 9.4a2.8 2.8 0 1 1 4.2 2.5c-1 .6-1.5 1.1-1.5 2.1M12 17.2v.1"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3zm13-1q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6"/>',
 mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-3 0h6"/>',
 stop:'<rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor"/>',
 sim:'<path d="M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
 explore:'<rect x="9" y="2" width="6" height="6" rx="1.6"/><rect x="2" y="16" width="6" height="6" rx="1.6"/><rect x="16" y="16" width="6" height="6" rx="1.6"/><path d="M12 8v4M5 16v-4h14v4"/>',
 game:'<path d="M8 5h8c4 0 5 6 6 12 .5 4-3.2 4-5.8.3l-1-1.3H9l-1.2 1.4C5 21 1 21 2 16 3 10 4 5 8 5Z"/><path d="M6 10.5h4M8 8.5v4m7-1.2h.25M18 9h.25"/>',
 save:'<path d="M6 4.5C6 3.6 6.7 3 7.5 3h9c.9 0 1.5.7 1.5 1.5V21l-6-4-6 4Z"/>',
 book:'<path d="M12 6q-4-3-10-1v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14"/>',
 shuffle:'<path d="M3 6h2c6 0 8 12 14 12h2m-4-4 4 4-4 4M3 18h2c2 0 3.6-1.4 5-3.1M14 9c1.4-1.7 3-3 5-3h2m-4-4 4 4-4 4"/>',
 play:'<path fill="currentColor" stroke-width="2.8" d="M6 4.5 19 12 6 19.5Z"/>',
 receipt:'<path d="M5 3v18l3.5-2 3.5 2 3.5-2 3.5 2V3l-3.5 2-3.5-2-3.5 2ZM9 9h6m-6 4h4"/>',
 code:'<path d="M10 4 6 20m12-16-4 16M4 9h17M3 15h17"/>',
 sync:'<path d="M20 10a8 8 0 0 0-14-4L3.5 9m0-5v5h5M4 14a8 8 0 0 0 14 4l2.5-3m0 5v-5h-5"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M7 3v4m10-4v4M3 10h18m-14 5h3m4 0h2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 shield:'<path d="M12 2 4 5v6q0 6 8 11 8-5 8-11V5Zm-4 9 3 3 5-5"/>',
 card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h3"/>',
 wallet:'<path d="M19 8H5a2 2 0 0 1-.5-4l12-2v6M3 6v12q0 3 3 3h13q2 0 2-2V10q0-2-2-2m2 4h-5q-3 2.5 0 5h5"/>',
 cart:'<path d="M2 3h3l3 12h11l2-9H6"/><circle cx="9" cy="20" r="1.1"/><circle cx="18" cy="20" r="1.1"/>',
 invoice:'<path d="M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8Zm0 0v6h6M8 12h8m-8 4h5"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5M7.5 4.5l9 5"/>',
 contract:'<path d="M13 3H5q-2 0-2 2v14q0 2 2 2h13M7 8h6M7 12h3m9-7 3 3-9 9-4 1 1-4Z"/>',
 plane:'<path d="M9 11 2 7l2-2 9 2 5-5q5-2 4 3l-6 6 2 9-2 2-4-8-5 4v3l-2 1-1-4-3-1 1-2h3Z"/>',
 chart:'<path d="M3 3v18h18M8 16v-6m5 6V5m5 11v-4"/>',
 inbox:'<path d="M4 5h16l2 9v5H2v-5Zm-2 9h6l1 2h6l1-2h6"/>',
 bank:'<path d="m12 2 10 5v2H2V7ZM5 12v5m5-5v5m4-5v5m5-5v5M2 21h20"/>',
 edit:'<path d="m16 4 2-2 4 4-2 2M4 16 16 4l4 4L8 20l-5 1Z"/>',
 wrench:'<path d="M20 10a6 6 0 0 1-7 2L5 21l-3-3 9-9a6 6 0 0 1 8-7l-4 4 3 3 4-4q0 3-2 5"/>',
 plus:'<path d="M5 12h14M12 5v14"/>', close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',chev:'<path d="m6 9 6 6 6-6"/>',
 people:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 6 0 0 1 14 0v1M16 5q6 3 0 6m2 3q4 1 4 6"/>',
 person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-1a8 6 0 0 1 16 0v1"/>',tools:'<path d="m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5"/>',
 chat:'<path d="M21 11a9 8 0 0 1-9 8H9l-6 3 1.5-7A9 8 0 1 1 21 11Z"/><path d="M8 11h.1m3.9 0h.1m3.9 0h.1"/>',
 spark:'<path d="M10 4q0 8 8 8-8 0-8 9 0-9-8-9 8 0 8-8ZM19 2v6m-3-3h6"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 light:'<path d="M9 17c0-4-4-4-4-9A7 7 0 0 1 19 8c0 5-4 5-4 9ZM10 21h4"/>',
 panel:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 4v16"/>', open:'<path d="M10 5H4v15h15v-6M14 3h7v7m0-7L10 14"/>',
 replay:'<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',
 filter:'<path d="M3 6h18M6 12h12M9 18h6"/>'
};
function icon(k,size=20,cls=''){return `<svg aria-hidden="true" class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[k]||''}</svg>`}
function avatar(r,s=44){
 const n=roles[r][4],i=n%5;
 const [bg,skin,hair,shirt]=[
 ['#e1dcff','#f6bd92','#30242d','#8877e8'],['#c6e8ff','#b47851','#23232c','#416a98'],['#ffe2b8','#f0b283','#81482a','#f99550'],['#b6ead8','#88543f','#282730','#146b63'],['#ffd8d6','#ffc899','#3c2b27','#c76665'],['#a6d9ef','#c6815b','#4e2c1e','#416477'],['#ffdeaf','#a36443','#38232d','#d78930'],['#e5ddff','#d28c5b','#4a281c','#8266bd'],['#bfe6d1','#e0a981','#1e1e25','#239879'],['#ffddb8','#f3b188','#4a3127','#37608b'],['#bee1ff','#9f6042','#2a2220','#32709b'],['#ebd6f7','#fab792','#552726','#a45e9b'],['#ffd7bc','#f6bd8d','#62646c','#606074'],['#ffe8aa','#be7955','#472a25','#e18e4a'],['#bbebd8','#ebb08a','#231b22','#488679']][n];
 const glasses=[1,4,7,8,12,14].includes(n), long=[0,4,5,6,10,11,14].includes(n);
 return `<svg aria-hidden="true" width="${s}" height="${s}" class="avatar" viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}"/><g stroke="#242424" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">
 ${long?`<path d="M12 50C18 33 6 14 25 10 40 4 51 14 50 32L54 51Z" fill="${hair}"/>`:""}
 ${(i===0&&long)?`<circle cx="21" cy="12" r="9" fill="${hair}"/>`:''}
 <path fill="${shirt}" d="M6 69Q8 47 30 46T58 69Z"/>
 <path fill="${skin}" d="M25 38v10q8 10 14 0V37Z"/><path d="M25 40q4 8 14 7v-7Z" fill="#362426" stroke="none"/>
 <path fill="${skin}" d="M18 28Q16 11 32 12T46 29c6-4 6 7-1 7Q41 46 33 46q-9 0-14-11c-6 0-7-10-1-7Z"/>
 <path fill="${hair}" d="${[
 'M18 30Q11 12 29 9q18-4 19 13l-1 9q-5-7-6-15-7 9-20 9Z',
 'M18 31Q9 26 14 20q-3-6 4-7 2-8 9-5 5-6 11-1 9-2 10 6 6 4 0 12l-2 6-3-12q-9 5-21 2Z',
 'M18 30q-9-14 3-17 2-6 12-5 8 0 13-3l-1 6q8 3 1 19l-3-12q-7 6-22 4Z',
 'M18 30Q7 11 26 10q9-6 17 0 8 4 3 19l-4-10q-11 3-21 0Z',
 'M18 30Q10 10 29 9q19-3 18 20l-3-5q-11 0-15-8-2 6-9 8Z'][i]}"/>
 <path d="M24 27q2-2 5-1m7 0q3-1 5 1m-9 4-1 4h2m-3 4q3 2 6-1" fill="none"/>
 <path d="M27 30v1m11-1v1" stroke-width="2.5"/>
 ${glasses?'<g fill="none"><rect x="21" y="28" width="10" height="7" rx="3"/><rect x="34" y="28" width="10" height="7" rx="3"/><path d="M31 30h3"/></g>':''}
 ${n%3===1?'<path d="m24 47 8 6-6 5-5-10Zm16 0-8 6 6 5 5-10Z" fill="#fff"/>':'<path d="M22 49q10 14 20 0" fill="none"/>'}</g></svg>`
}
function art(k){
 const receipt=k==='receipt';
 return `<svg class="art" aria-hidden="true" viewBox="0 0 188 126" width="174" height="118" fill="none">
 <ellipse cx="95" cy="112" rx="61" ry="6" fill="#122612" opacity=".085"/>
 <g stroke-width="2.3" stroke="#1c211b" stroke-linejoin="round" stroke-linecap="round">
 <g transform="rotate(-12 87 63)"><rect x="44" y="27" width="88" height="75" rx="8" fill="#22251e"/><rect x="41" y="23" width="88" height="75" rx="8" fill="#c0abea"/><path d="M42 37h85M49 30h1m5 0h1m5 0h1"/></g>
 <g transform="rotate(10 105 63)"><path fill="#fafff6" d="M72 95V16l6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4 6 4 6-4v79l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4-6-4Z"/>
 ${receipt?`<path d="M84 46h20m7 0h9M84 54h14m13 0h9M84 62h18m9 0h9M84 70h36" stroke-width="2.4"/><path d="M85 31h18v6H85z" fill="#1c211b"/>`:`<g transform="translate(85 29) scale(1.42)" stroke-width="1.8">${paths[k]}</g><path d="M87 71h30M87 78h18"/>`}</g>
 <g transform="rotate(-9 88 93)"><path d="M42 77h33l8-8h59l-6 36q-1 6-7 6H46q-6 0-6-6Z" fill="#262a21"/>
 <path d="M40 74h33l8-8h59l-6 36q-1 6-7 6H44q-6 0-6-6Z" fill="#cbf666"/>
 <path d="M47 81h21M48 87h9" stroke-width="2.3"/></g>
 <circle cx="131" cy="88" r="19" fill="#252922"/><circle cx="129" cy="86" r="19" fill="#fff"/>
 ${receipt?'<path d="M123 81c1-8 14-7 12 1-1 5-6 3-6 8m0 5v.5" stroke-width="3.5"/>':'<path d="m121 86 6 6 10-12" stroke-width="3.5"/>'}
 <path d="M22 37q0 9 8 10-8 0-8 10 0-10-8-10 8-1 8-10ZM154 17v12m-6-6h12m-2 32 7-4m-5 12h9M26 80l-6-2" stroke-width="2.5"/></g></svg>`
}
