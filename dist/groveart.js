/* Original Grove & Tide editorial illustrations. All dimensions are local SVG units. */
const drawGroveEditorial = (() => {
  let serial = 0;
  return function groveArt(scene = 'brand') {
    const key='gt'+(++serial)+'_';
    const ink='#19392f', dark='#12382f', forest='#275c45', stem='#427f50', lime='#cbf075', green='#9dd353', white='#fffcf1', oat='#f9ebd1', orange='#ff8a44', sun='#ffc556', lilac='#d7cbff', purple='#9881d6', pink='#ffb59f';
    const paint=n=>'url(#'+key+n+')';
    const group=(tr,inner,attrs='')=>'<g transform="'+tr+'" '+attrs+'>'+inner+'</g>';
    const at=(x,y,s,a,inner)=>group('translate('+x+' '+y+') rotate('+a+') scale('+s+')',inner);
    const path=(d,f='none',st=ink,w=1.65)=>'<path d="'+d+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+w+'"/>';
    const dot=(x,y,r,f,st=ink,w=1.5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+w+'"/>';
    const oval=(x,y,rx,ry,f,st='none',w=1.45)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+w+'"/>';
    const rect=(x,y,w,h,r,f,st=ink,sw=1.65)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+st+'" stroke-width="'+sw+'"/>';
    const rep=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('');
    const word=(x,y,text,size,f=ink,sp=-0.5,font='Arial, sans-serif')=>'<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+size+'" font-weight="900" text-anchor="middle" letter-spacing="'+sp+'" fill="'+f+'" stroke="none">'+text+'</text>';
    const shine=(x,y,s,f=white)=>at(x,y,s,0,path('M0 -13 Q1 -2 10 0 Q1 1 0 13 Q-1 2 -10 0 Q-1 -2 0 -13Z',f,ink,1.4));
    const shade=(x,y,rx,ry)=>'<g opacity=".17">'+oval(x,y,rx,ry,dark)+'</g>';
    const lines=(x,y,ws,inc=9,col=ink,h=3)=>ws.map((w,i)=>rect(x,y+i*inc,w,h,h/2,col,'none')).join('');
    const grad=(name,colors,vertical=false)=>'<linearGradient id="'+key+name+'" x1="0" y1="0" x2="'+(vertical?'0':'1')+'" y2="'+(vertical?'1':'0')+'">'+colors.map((c,i)=>'<stop offset="'+(i/(colors.length-1))+'" stop-color="'+c+'"/>').join('')+'</linearGradient>';
    const defs=grad('metal',['#9caea6','#f6fdff','#bccac7','#f4ffff','#94a79c'])+
      grad('mint',['#88ba56','#cdf479','#eaffac','#ccf475','#bde668','#8cba4f'])+
      grad('citrus',['#da6031','#ff9451','#ffbf85','#ff9951','#ff8e40','#de6331'])+
      grad('plum',['#967bd0','#cebbfb','#e8ddff','#d6c8ff','#c7acf7','#8a74c7'])+
      grad('carton',['#ffddac','#e9b36e'],true)+grad('card',['#fffef7','#f9efda'],true)+
      grad('glass',['#081e21','#386659','#193947','#061721'])+grad('paper',['#c7b7fd','#f6dcce'],true);
    const leaf=(x,y,s,a,f=forest)=>at(x,y,s,a,path('M0 0 Q1 -34 51 -27 Q39 7 0 0Z',f)+path('M0 0 Q16 -12 42 -23 M17 -10 L20 -21 M26 -15 L36 -13','none',f===forest?lime:ink,1.4));
    const sprig=(x,y,s,a)=>at(x,y,s,a,path('M0 0 Q17 -14 23 -60')+leaf(14,-20,.7,-84,stem)+leaf(17,-27,.82,0,forest)+leaf(22,-48,.66,-15,green));
    const wheel=(x,y,s,a,peel=orange,pulp='#ff9934')=>at(x,y,s,a,dot(0,0,35,peel)+dot(0,0,30,'#fff4c7','none')+
      rep(9,i=>group('rotate('+(i*40)+')',path('M-1 -5 Q-7 -22 -8 -26 Q0 -29 8 -26 L1 -5Z',i%2?pulp:peel,'none')+
      (i%3===1?path('M-1 -16L-2 -22','none',white,2.15):'')))+dot(0,0,3.8,white,'none'));
    const stamp=(x,y,s,light=false)=>at(x,y,s,0,word(0,0,'GROVE',20,light?white:dark,-1)+word(0,17,'&amp; TIDE',19,light?white:dark,-1));
    const tin=(x,y,s,a=0,kind='mint')=>{
      const label=dark,mini=s<.48;
      const logo=mini?path('M-29 43H29M-26 55H26','none',label,7)+path('M-23 63H22','none',label,2.3):
        stamp(0,46,1.11)+word(0,80,'SPARKLING TEA',7.7,label,.68);
      return at(x,y,s,a,
        path('M-38 5 Q-37 10 -44 17 Q-46 20 -46 26 V152 Q-46 159 -39 166 Q-39 173 0 173 Q39 173 39 166 Q46 158 46 152 V26 Q46 21 44 17 Q37 10 38 5Z',paint(kind),ink,mini?3.3:1.85)+
        path('M-44 23 Q-3 19 44 23 M-44 153 Q0 159 44 153','none',ink,1.2)+
        path('M-40 7Q-40 2 0 2T40 7V11Q0 16 -40 11Z',paint('metal'),ink,1.4)+
        oval(0,6,40,5,paint('metal'),ink,1.35)+oval(-2,6,11,2.6,white,ink,1.05)+
        path('M-39 163Q0 171 39 163L37 170Q0 178 -37 170Z',paint('metal'),ink,1.3)+
        path('M-40 26V116','none',white,1.85)+path('M40 72V149','none',kind==='citrus'?'#d35f38':kind==='mint'?'#94c953':'#a181da',2)+
        logo+
        (mini?dot(0,105,21,kind==='citrus'?lime:orange,ink,2.5)+leaf(7,92,.49,-6):leaf(1,105,.65,-10)+leaf(-1,103,.54,-94,stem)+
        wheel(-3,116,.61,-12,kind==='citrus'?green:orange,kind==='citrus'?lime:sun)+
        path('M-33 138Q-25 130 -16 138T0 138T16 138T33 138 M-30 146Q-23 139 -15 146T0 146T15 146T30 146','none',label,1.6))+
        (mini?'':path('M-38 28L-38 49M-38 58V75','none',white,2.4)+dot(33,91,2.7,white,'none')+dot(-30,114,2.1,white,'none')+dot(30,103,1.6,white,'none'))
      );
    };
    const box=(x,y,s=1,open=false)=>at(x,y,s,0,
      path('M0 0L30 -16H135L105 0Z','#ffdcaa')+path('M105 0L135 -16V48L105 65Z','#c78e52')+
      (open?path('M0 0L30 -16H135L105 0Z','#8e603b')+
       tin(33,-44,.38,0,'mint')+tin(71,-44,.38,0,'citrus')+tin(108,-44,.38,0,'plum')+
       tin(19,-33,.38,0,'plum')+tin(56,-33,.38,0,'mint')+tin(93,-33,.38,0,'citrus')+
       path('M105 0L135 -16V48L105 65Z','#c78e52')+path('M105 0L135 -16L151 -6L120 11Z','#ffe7ba'):
       path('M44 0L74 -16H91L61 0Z','#fbefa9',ink,1.2)+path('M6 -3H43M73 -3H106','none',ink,1))+
      rect(0,0,105,65,1,paint('carton'))+
      (open?path('M0 0H105L91 14H-15Z','#ffe7ba'):path('M44 0H61V14L57 12L53 14L50 12L44 14Z','#fbefa9',ink,1.1))+
      stamp(46,33,.84)+path('M15 54H78 M112 21L129 12M112 26L126 19','none',ink,1.4)+
      path('M117 49V34M113 40L117 34L121 37M127 43V28M123 34L127 28L131 31','none',dark,1.6)+
      rect(82,42,17,16,1,white,ink,1)+rep(4,i=>rect(84+i*3.1,45,i%2?1:2,9,0,dark,'none'))
    );
    const paper=(x,y,s,a,title,inner)=>at(x,y,s,a,
      path('M3 5H113L139 31V177H3Z',dark)+
      path('M0 0H110L136 26V172H0Z',paint('card'))+path('M110 0V26H136Z',lilac)+
      word(56,27,title,18,ink,-.6)+path('M14 38H122')+inner);
    const coins=(x,y,num)=>rep(num,i=>oval(x,y-5*i,20,6,sun)+oval(x,y-5*i-3,20,6,'#ffe38e'));
    const scenes = {
      brand:()=>shade(180,195,139,13)+
        dot(173,110,98,'#f8ecce','none')+dot(271,85,55,lilac,'none')+
        sprig(106,153,1.6,-65)+sprig(255,145,1.45,9)+leaf(87,168,1.33,224,green)+
        wheel(86,157,1.22,17)+
        tin(229,23,.98,10,'citrus')+tin(121,12,1.058,-9,'mint')+
        leaf(185,194,1,205)+leaf(203,197,1.5,30,stem)+
        wheel(243,174,1.14,-10)+leaf(253,165,1.06,11,forest)+leaf(258,171,1.15,49,green)+
        shine(57,56,1.04,sun)+shine(293,33,.7,lime)+shine(304,132,.95,white)+
        dot(84,27,4.6,lilac)+dot(178,29,3.2,white)+dot(315,64,4.8,orange)+dot(48,101,3.5,white),
      hire:()=>dot(204,103,93,lilac,'none')+dot(92,99,64,oat,'none')+
        path('M41 131H310L346 195V205H15V195Z','#d6a975')+
        path('M41 131H310L346 195H15Z','#f1d0a1')+path('M26 200H332','none','#926637',1.2)+
        sprig(276,87,1.05,6)+sprig(272,84,.85,-48)+
        rect(39,44,179,110,9,ink)+rect(46,51,165,96,5,paint('card'),'none')+
        dot(128,47,1.5,lilac,'none')+rect(46,51,165,12,3,lime,'none')+path('M46 63H211')+
        rep(3,i=>dot(55+i*7,57,2,[orange,white,forest][i],ink,.9))+
        word(128,89,'WELCOME',19,ink,-.8)+wheel(126,118,.53,7)+leaf(142,120,.68,8)+
        path('M39 154H218L239 179V184H21V179Z','#98aba1')+path('M39 154H218L239 179H21Z',paint('metal'))+
        path('M47 158H209L216 169H40Z',ink)+rep(13,i=>path('M'+(49+13*i)+' 160v7','none','#83968a',1.05))+
        path('M41 164H215','none','#83968a',1)+path('M112 172H146L150 177H108Z',white,ink,.95)+
        box(221,99,.78)+tin(221,78,.58,-4,'mint')+
        at(285,176,1,-11,rect(-31,-16,62,34,4,white)+rect(-28,-13,19,28,3,lilac,'none')+dot(-19,-5,5,orange)+path('M-26 10Q-19 -4 -12 10Z',forest)+lines(-4,-7,[28,21,17],6,dark,2.5)+rect(-5,-18,12,5,2,forest))+
        shine(30,35,.76,orange)+shine(238,36,.9,lime),
      stock:()=>dot(178,105,100,oat,'none')+shade(182,199,153,12)+
        path('M34 50H325V176H34Z','#f1ece0')+path('M46 50V174M70 50V174M294 50V174M314 50V174','none','#c6bba4',1.45)+
        path('M21 51L177 9L338 51V60L177 19L21 60Z',forest)+
        rect(89,50,187,126,2,paint('paper'))+path('M88 39H275V57H88Z',ink)+
        rep(5,i=>path('M88 '+(55+i*11)+'H276','none',ink,1.2))+
        rect(97,34,170,27,4,lime)+word(182,53,'GROVE &amp; TIDE',17,dark,-.35)+
        path('M35 181H293L327 165H69Z','#f5cc8d')+path('M35 181H293V200H35Z','#deaa69')+
        path('M293 181L327 165V184L293 200Z','#93603d')+rect(55,188,97,12,1,ink)+rect(175,188,97,12,1,ink)+
        box(42,135,.7)+box(42,88,.7,true)+box(118,129,.8)+box(118,77,.8)+box(204,129,.8,true)+
        tin(301,133,.41,-4,'citrus')+shine(316,97,.8,lime),
      campaign:()=>shade(183,199,149,11)+
        path('M93 197V36Q93 24 108 24H271V141Q271 178 307 195L309 198Z',paint('paper'))+
        rect(85,20,194,12,6,'#9b84d2')+oval(274,26,5,6,lilac,ink)+dot(274,26,2,dark,'none')+
        dot(170,91,49,'#ffdb7f','none')+
        /* light stand and softbox */
        path('M63 66V194M41 200L63 155L87 198M63 154V203','none',ink,4)+
        rect(58,145,10,15,3,forest)+rect(48,69,25,12,3,dark)+
        at(63,65,1,26,path('M-38 -11H-15V11H-38Q-44 0 -38 -11Z',forest)+
          path('M-23 -18L11 -38L34 -22V22L11 38L-23 18Z',ink)+
          path('M-19 -14L9 -31M-19 14L9 31','none',stem,2.4)+
          path('M6 -36L18 -38L33 -23V23L18 38L6 36L-6 20V-20Z',white)+
          path('M8 -30L17 -32L27 -20V20L18 31L8 29L1 18V-18Z','#fff6ba','none'))+
        /* plinth, fruit and chilled tea */
        path('M101 153V179Q101 195 168 195T235 179V153Z',paint('mint'))+
        oval(168,155,67,14,'#eeffb2',ink)+shade(163,157,38,6)+
        leaf(173,145,1.03,-15)+tin(158,46,.63,0,'citrus')+
        wheel(196,143,.49,0,green,lime)+leaf(203,145,.62,13,forest)+
        shine(209,66,.85,white)+shine(119,105,.74,white)+
        /* camera with a forward lens */
        at(273,153,1,-7,rect(-27,37,53,10,2,dark)+
          path('M-15 45L-24 62M15 45L21 62','none',ink,5)+
          rect(-43,-32,19,13,3,'#576e62')+rect(25,-35,15,10,3,orange)+
          path('M-23 -23L-14 -42H12L20 -24Z',ink)+rect(-12,-37,22,8,2,lilac,'none')+
          rect(-56,-25,110,64,8,forest)+rect(-56,-23,108,20,5,'#a9c1ac')+
          rect(33,-18,23,51,7,dark)+path('M38 -9V25M45 -9V25','none','#52695b',1.2)+
          dot(-44,-13,4.3,sun)+dot(-9,7,33,'#91a59f')+dot(-9,7,29,ink)+dot(-9,7,24,'#70917b')+
          dot(-9,7,21,paint('glass'))+dot(-9,7,13,'#112222')+
          dot(-15,-1,6,lilac,'none')+dot(-4,13,3,lime,'none')+
          path('M-27 10Q-25 23 -13 24','none','#b4dbca',1.6))+
        shine(307,61,1.08,lime)+shine(322,85,.53,white),
      bill:()=>dot(180,109,101,'#ffe5bc','none')+shade(178,194,142,11)+
        sprig(271,123,1.38,6)+leaf(278,120,1,4,green)+
        box(191,126,.93)+box(193,67,.91,true)+
        paper(54,40,.96,-10,'INVOICE',
          rect(14,47,108,20,4,lilac,'none')+lines(20,55,[44],5,dark,3.5)+lines(91,55,[25],7,dark,3.5)+
          lines(15,77,[54,39,44],13,'#557062',3.3)+lines(95,77,[26,26,26],13,dark,3.3)+
          path('M15 114H122')+rect(14,123,108,23,3,lime,'none')+
          word(44,139,'TOTAL',13,ink,-.5)+lines(84,133,[30],6,forest,4.5)+lines(15,155,[60],6,'#a9aca1',2.6))+
        at(145,20,1,-10,path('M4 12V-4C4 -12 -8 -12 -8 -4V18C-8 24 0 24 0 18V0','none',dark,3.2))+
        dot(203,162,32,ink)+dot(200,158,31,lime)+path('M184 158L195 169L216 146','none',ink,6)+
        shine(33,83,.74,orange)+shine(306,99,.83,white),
      close:()=>dot(186,106,98,'#efebdc','none')+shade(174,196,132,12)+
        at(101,21,1,6,rect(0,0,144,168,4,forest)+rect(5,3,134,159,2,lilac))+
        paper(61,42,.95,-11,'REPORT',
          oval(41,75,26,26,lime,ink)+path('M41 75V49A26 26 0 0 1 67 75Z',orange)+
          path('M41 75L67 75A26 26 0 0 1 24 95Z',lilac)+
          dot(41,75,10,white)+lines(78,57,[43,34,42,25],10,forest,3)+
          rect(19,131,15,19,2,forest)+rect(40,119,15,31,2,lilac)+rect(61,126,15,24,2,orange)+rect(82,111,15,39,2,lime)+rect(103,101,15,49,2,forest)+path('M14 151H121'))+
        /* calculator */
        at(207,63,1,10,rect(3,5,95,130,10,dark)+rect(0,0,95,130,10,forest)+
          rect(9,10,77,31,4,ink)+rect(12,13,71,25,3,'#dfffbb','none')+
          word(51,32,'240.0',17,ink,-1,'monospace')+
          rep(4,row=>rep(4,col=>{
            if(col===3&&row===3)return '';
            const h=col===3&&row===2?35:15;
            return rect(10+col*20,48+row*19,16,h,3,col===3?(row===2?orange:lime):row===3?lilac:white,ink,1.2);
          }))+path('M74 55h8m-4 -4v8M74 74h8M74 100h8M74 105h8','none',dark,1.8))+
        /* pencil */
        at(316,49,1,14,rect(-6,0,12,118,3,sun)+path('M0 20V116','none',orange,2)+
           path('M-6 115L0 135L6 115Z',oat)+path('M-2 128L0 135L2 128Z',ink)+
           rect(-6,0,12,12,3,pink)+rect(-7,10,14,8,1,paint('metal')))+
        coins(158,195,4)+shine(43,97,.85,orange)+shine(267,36,.9,lime),
      candle:()=>shade(184,204,138,11)+dot(176,110,97,'#e9e0ff','none')+dot(280,72,40,'#fff0cb','none')+sprig(288,152,1.05,10)+sprig(288,154,.95,-30)+leaf(74,178,1.2,196,green)+
        path('M122 88Q104 66 122 34Q141 66 122 88Z',orange,ink,1.7)+path('M122 86Q113 72 122 56Q132 72 122 86Z',sun,'none')+path('M122 98V84','none',ink,2.6)+
        rect(76,96,92,106,13,paint('plum'),ink,1.9)+oval(122,99,45,9,white,ink,1.6)+oval(122,99,34,5.5,'#ffe9ab','none')+rect(88,126,68,50,4,white,ink,1.4)+word(122,147,'SOY',16,dark,-.4)+word(122,164,'CANDLE',12.5,dark,-.2)+path('M84 112V130','none',white,2.6)+
        rect(182,166,122,36,10,paint('mint'),ink,1.9)+rect(226,165,34,38,1,white,ink,1.4)+leaf(236,190,.36,-26)+
        rect(192,131,104,36,10,'#ffd9a8',ink,1.9)+rect(228,130,32,38,1,orange,ink,1.4)+path('M236 144H252M236 152H252','none',white,2.2)+
        rect(204,97,82,35,10,paint('citrus'),ink,1.9)+rect(230,96,29,37,1,white,ink,1.4)+wheel(244.500,114,.26,0)+
        dot(196,74,9,'#ffffffb0')+dot(214,58,5.5,'#ffffffb0')+dot(184,54,4,'#ffffffb0')+shine(62,70,1,sun)+shine(328,112,.8,lime)+dot(60,118,4,orange),
      ask:()=>dot(182,110,100,'#1f5545','none')+dot(284,64,38,'#2b6a55','none')+
        path('M62 44H214Q230 44 230 60V128Q230 144 214 144H122L92 172V144H62Q46 144 46 128V60Q46 44 62 44Z',paint('mint'),ink,2)+word(138,122,'?',84,dark,0)+path('M58 62V86','none',white,3)+
        path('M194 98H306Q320 98 320 112V166Q320 180 306 180H278V204L250 180H194Q180 180 180 166V112Q180 98 194 98Z',white,ink,2)+rect(200,116,96,9,4.5,orange,'none')+rect(200,134,78,9,4.5,lilac,'none')+rect(200,152,56,9,4.5,lime,'none')+
        leaf(40,158,1.15,30,green)+leaf(40,164,1.1,64,stem)+shine(270,52,1.1,sun)+shine(320,76,.7,white)+shine(48,28,.8,orange)+dot(340,130,4,lilac),
      phone:()=>shade(182,205,130,11)+dot(178,110,98,oat,'none')+dot(268,84,46,lilac,'none')+leaf(84,170,1.25,206,forest)+leaf(86,178,1.2,176,green)+
        rect(116,16,104,186,17,dark,ink,1.9)+rect(123,26,90,166,10,white,ink,1.2)+rect(150,20,36,5,2.5,'#3f6a5b','none')+rect(131,36,74,34,7,paint('mint'),ink,1.3)+word(168,59,'$360',20,dark,-.8)+
        lines(133,82,[52,38],11,dark,4)+rect(131,108,74,24,6,'#ffe3cf','none')+dot(143,120,6,orange,ink,1.2)+rect(154,117,42,6,3,'#c36a35','none')+rect(131,140,74,24,6,'#e4f4c8','none')+dot(143,152,6,green,ink,1.2)+path('M140 152L142.500 155L147 149','none',white,2)+rect(154,149,36,6,3,stem,'none')+rect(131,172,74,14,7,dark,'none')+
        path('M226 76H304V176L294 168L284 176L274 168L265 176L255 168L245 176L236 168L226 176Z',paint('card'),ink,1.8)+word(265,98,'RECEIPT',13.500,dark,-.2)+path('M236 107H294','none',ink,1.2)+lines(236,117,[44,54,36],11,'#8aa095',4)+word(284,161,'$360',12,dark,-.4)+shine(70,66,1,sun)+shine(322,58,.8,lime)+dot(70,116,4,orange),
      growth:()=>shade(182,205,136,11)+dot(178,112,98,'#e4f4c8','none')+dot(276,72,42,'#fff0cb','none')+leaf(66,184,1.1,188,forest)+
        rect(74,142,40,60,5,paint('plum'),ink,1.8)+rect(126,114,40,88,5,paint('citrus'),ink,1.8)+rect(178,84,40,118,5,paint('mint'),ink,1.8)+rect(230,50,40,152,5,forest,ink,1.8)+path('M82 152V166M134 124V140M186 94V112M238 60V80','none',white,2.6)+
        path('M64 118Q140 110 206 46','none',ink,7)+path('M64 118Q140 110 206 46','none',orange,3.4)+path('M190 42L216 34L212 60Z',orange,ink,1.7)+dot(296,160,30,sun)+dot(296,160,22,'#ffe38e',ink,1.2)+word(296,171,'$',30,dark,0)+shine(52,70,1,sun)+shine(316,104,.8,lime)+dot(330,126,4,lilac),
      words:()=>shade(182,205,140,11)+dot(180,108,98,lilac,'none')+dot(86,84,40,'#fff0cb','none')+
        path('M46 60Q110 40 180 66Q250 40 314 60V188Q250 170 180 196Q110 170 46 188Z',dark,ink,1.9)+path('M54 54Q114 36 180 60V188Q114 164 54 180Z',white,ink,1.6)+path('M306 54Q246 36 180 60V188Q246 164 306 180Z',paint('card'),ink,1.6)+
        word(116,102,'Accrual',22,dark,-.8)+at(76,118,1,3,lines(0,0,[82,70,78,48],13,'#9db0a4',4.500))+word(238,106,'تعهدی',23,dark,0,'Tahoma, Arial, sans-serif')+at(206,122,1,-3,lines(0,0,[78,64,74,42],13,'#c9b58c',4.500))+
        path('M284 38V84L293 75L302 84V36Z',orange,ink,1.6)+leaf(48,196,1,196,green)+shine(46,40,.9,sun)+shine(328,96,.8,lime)+shine(180,30,.7,white),
      pets:()=>{
        const paw=(x,y,s,f=dark)=>at(x,y,s,0,oval(0,8,15,12,f)+oval(-17,-6,6.5,8.5,f)+oval(-6,-17,6.5,9,f)+oval(7,-17,6.5,9,f)+oval(18,-6,6.5,8.5,f));
        const bits=[[216,132],[232,126],[248,122],[264,122],[280,126],[296,132],[224,140],[240,136],[256,134],[272,136],[288,140]];
        return shade(184,204,136,11)+dot(170,110,99,lilac,'none')+dot(284,72,42,'#fff0cb','none')+leaf(66,176,1.1,196,green)+leaf(70,178,1,168,forest)+
          path('M84 44Q82 34 92 32H172Q182 34 180 44L186 58V188Q186 200 174 200H90Q78 200 78 188V58Z',paint('mint'),ink,2)+path('M84 44H180M79 60H185','none',ink,1.4)+path('M88 38H176','none',white,2)+path('M88 70V150','none',white,2.8)+
          rect(94,82,76,82,14,white,ink,1.6)+paw(132,116,1)+word(132,153,'KIBBLE',13.5,dark,.2)+rect(94,174,76,12,6,orange,ink,1.3)+
          bits.map(([x,y],i)=>dot(x,y,9,i%3?'#c98549':'#e3a566',ink,1.3)).join('')+
          path('M200 142H312L298 194Q296 200 288 200H224Q216 200 214 194Z',paint('citrus'),ink,2)+oval(256,142,56,8,'#b5531f',ink,1.6)+[[230,136],[246,132],[262,131],[278,134],[254,138]].map(([x,y])=>dot(x,y,8,'#dc9c5c',ink,1.2)).join('')+
          path('M238 172a7 7 0 1 1 5 -10h26a7 7 0 1 1 5 10a7 7 0 1 1 -5 10h-26a7 7 0 1 1 -5 -10Z',white,ink,1.5)+path('M210 154L218 188','none',white,2.4)+
          dot(322,186,16,lime,ink,1.8)+path('M309 178Q322 186 310 195M335 178Q322 186 334 195','none',white,2.2)+shine(52,66,1,sun)+shine(322,96,.8,lime)+dot(62,120,4,orange)+dot(214,60,4,white);
      },
      late:()=>{
        const sock=(x,y,s,a,f,band)=>at(x,y,s,a,path('M0 0H34V54Q34 62 42 67L66 80Q79 88 72 101Q64 113 48 106L12 88Q0 82 0 66Z',f,ink,2)+path('M0 0H34V13H0Z',band,ink,1.7)+path('M0 26H34M0 38H34','none',band,5)+path('M66 80Q79 88 72 101Q66 110 55 108Q54 92 66 80Z',band,ink,1.6)+path('M5 18V60','none',white,2.2));
        const day=(i)=>{const c=i%5,r=Math.floor(i/5),x=106+c*25,y=88+r*25,last=i===18;return i>18?'':rect(x,y,19,19,4,last?'#fff':'#e4f4c8',last?'#d9541e':ink,last?2.6:1.2)+(last?word(x+9.5,y+15,'?',15,'#d9541e',0):path('M'+(x+5)+' '+(y+10)+'l3.500 4l6.500 -8','none',stem,2.4))};
        return shade(182,205,138,11)+dot(172,110,100,oat,'none')+dot(290,70,40,lilac,'none')+leaf(64,150,1.1,205,green)+
          rect(92,40,146,154,12,dark)+rect(88,34,146,154,12,white,ink,2)+path('M88 46Q88 34 100 34H222Q234 34 234 46V72H88Z',paint('citrus'),ink,1.9)+word(161,61,'NOVEMBER',15,'#fff',.6)+
          [118,161,204].map(x=>rect(x-4,24,8,20,4,paint('metal'),ink,1.4)).join('')+rep(20,day)+
          dot(270,132,46,dark)+dot(266,128,46,forest,ink,1.8)+dot(266,128,37,white,ink,1.6)+rep(12,i=>group('translate(266 128) rotate('+i*30+')',path('M0 -31V'+(i%3?'-28':'-25'),'none',ink,i%3?1.5:2.6)))+path('M266 128V104M266 128L284 138','none',ink,3.6)+dot(266,128,4,orange)+
          sock(42,110,.82,-6,lilac,purple)+sock(286,166,.42,14,orange,sun)+shine(62,60,1,sun)+shine(326,112,.8,lime)+dot(76,92,4,orange)+dot(320,176,3.5,lilac);
      },
      robot:()=>{
        const bub=(y,w,left,f)=>rect(left?232:308-w,y,w,9.500,4.700,f,'none');
        const fold=(x,y,f)=>path('M'+x+' '+y+'L'+(x+96)+' '+(y-9)+'L'+(x+104)+' '+(y+4)+'L'+(x+8)+' '+(y+13)+'Z',f,ink,1.6);
        return shade(186,205,140,11)+dot(172,108,100,lilac,'none')+dot(52,66,34,'#fff0cb','none')+leaf(60,182,1.1,200,green)+leaf(66,184,1,168,forest)+
          fold(214,190,'#e9dcc2')+fold(222,181,white)+fold(212,172,'#f3e8d2')+
          path('M222 24H318V166L312 172L302 166L292 172L282 166L272 172L262 166L252 172L242 166L232 172L222 166Z',white,ink,2)+path('M222 24q-9 1 -9 10t9 10','#e9dcc2',ink,1.8)+
          rep(9,i=>bub(38+i*14,[46,58,38,62,44,56,40,60,48][i],i%2===0,i%2===0?'#d9e7d6':lime))+
          rect(104,132,82,62,20,paint('mint'),ink,2)+path('M112 150Q112 142 118 141','none',white,2.6)+dot(145,162,13,white,ink,1.6)+path('M139 162l4.500 4.500l8 -9','none',stem,2.8)+
          path('M184 150Q206 148 218 130','none',ink,13)+path('M184 150Q206 148 218 130','none','#bde668',9.500)+dot(219,127,8.500,lime,ink,1.8)+
          path('M106 152Q92 160 92 176','none',ink,13)+path('M106 152Q92 160 92 176','none','#bde668',9.500)+dot(92,178,8.500,lime,ink,1.8)+
          rect(116,194,20,11,5,dark)+rect(154,194,20,11,5,dark)+rect(133,122,24,14,4,paint('metal'),ink,1.5)+
          path('M145 40V24','none',ink,3)+dot(145,20,7,orange,ink,1.8)+rect(82,70,14,28,6,orange,ink,1.8)+rect(194,70,14,28,6,orange,ink,1.8)+
          rect(90,38,110,88,28,white,ink,2.200)+rect(101,54,88,56,19,dark,'none')+path('M98 62Q100 48 116 46','none','#e4efe0',3)+
          rect(119,72,12,17,6,lime,'none')+rect(159,72,12,17,6,lime,'none')+path('M135 95q10 7 20 0','none',lime,3)+
          dot(318,34,25,dark)+dot(315,31,25,orange,ink,2)+word(315,39,'×3',22,'#fff',0)+shine(56,122,1,sun)+shine(336,104,.85,lime)+dot(66,30,4,orange)+dot(206,28,3.500,white)+dot(338,150,4,lilac);
      },
      sale:()=>{
        const cans=(y,order)=>order.map((k,i)=>tin(79+i*33.5,y,.292,0,k)).join('');
        return dot(172,112,104,'#fff0cb','none')+shade(180,204,151,9)+
          rect(40,35,275,166,4,dark)+rect(51,41,252,152,2,'#bfd39e')+rect(53,54,248,14,1,'#94b08c','none')+
          rect(53,127,248,13,1,'#94b08c','none')+rect(38,56,16,147,3,forest)+rect(302,56,16,147,3,forest)+
          cans(67,['mint','mint','citrus','citrus','plum','plum','mint'])+
          cans(137,['citrus','plum','mint','mint','citrus','plum','plum'])+
          [118,188].map(y=>rect(38,y,280,11,2,'#f6c88e')+
             rect(74,y+1,37,13,2,white)+rect(82,y+6,21,3,1,dark,'none')+
             rect(210,y+1,37,13,2,white)+rect(218,y+6,21,3,1,dark,'none')).join('')+
          rep(10,i=>{const x=27+i*30;return path('M'+(46+26.2*i)+' 14H'+(72.2+26.2*i)+'L'+(x+30)+' 46V50A15 12 0 0 1 '+x+' 50V46Z',i%2?white:lime,ink,1.25)})+
          path('M27 46H327')+rect(93,8,168,33,7,ink)+word(177,31,'GROVE &amp; TIDE',21,white,-.8)+
          leaf(44,197,.59,217,stem)+leaf(40,192,.77,-95,green)+
          wheel(55,185,.65,9)+leaf(63,179,.7,20,forest)+shine(330,94,.8,orange)+shine(21,125,.7,lilac);
      }
    };
    const sceneFn=Object.prototype.hasOwnProperty.call(scenes,scene)?scenes[scene]:scenes.brand;
    return '<svg xmlns="http://www.w3.org/2000/svg" class="grove-art" viewBox="0 0 360 225" width="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>'+defs+'</defs>'+sceneFn()+'</svg>';
  };
})();

function groveArt(scene) { return drawGroveEditorial(scene); }
