/* Oddly charm studio. Catalog, pricing & validation are shared with the Node server. */
(function () {
  'use strict';

  const clasps = {gold:'Gold', silver:'Silver', pink:'Rose', blue:'Sky'};
  const beads = {};
  function bead(id, name, category, price, material, shape = 'round', note = '') {
    beads[id] = {id, name, category, price, material, shape, note};
  }
  bead('pearl', 'Pearl', 'Basics', 5, 'ivory');
  bead('heart', 'Dot heart', 'Shapes', 15, 'cherry', 'heart');
  bead('sky', 'Sky glass', 'Basics', 5, 'sky');
  bead('daisy', 'Daisy', 'Shapes', 15, 'ivory', 'flower');
  bead('bow', 'Ribbon', 'Shapes', 15, 'pink', 'bow');
  bead('cherry', 'Cherry', 'Basics', 5, 'cherry');
  bead('lilac', 'Lilac', 'Basics', 5, 'lilac');
  bead('cherries', 'Twins', 'Shapes', 20, 'cherry', 'cherries');
  bead('pink', 'Blush', 'Basics', 5, 'pink');
  bead('star', 'Stardust', 'Shapes', 15, 'lilac', 'star');
  bead('fleur', 'Mint bloom', 'Shapes', 15, 'mint', 'flower');
  bead('eye', 'Nazar', 'Shapes', 15, 'navy', 'eye');
  bead('petal', 'Love', 'Shapes', 15, 'pink', 'heart');
  bead('mint', 'Sea glass', 'Basics', 5, 'mint');
  bead('gold', 'Gilt', 'Basics', 5, 'gold');
  bead('navy', 'Ink', 'Basics', 5, 'navy');
  bead('creamstar', 'Milky way', 'Shapes', 10, 'ivory', 'star');
  bead('orange', 'Clementine', 'Basics', 5, 'orange');
  bead('sun', 'Lemon', 'Basics', 5, 'butter');
  bead('berry', 'Jam', 'Shapes', 15, 'cherry', 'berry');
  bead('silver', 'Mirror', 'Basics', 5, 'silver');
  bead('skystar', 'Sky star', 'Shapes', 10, 'denim', 'star');
  bead('pinkstar', 'Rose star', 'Shapes', 10, 'pink', 'star');
  bead('violet', 'Violet', 'Shapes', 10, 'lilac', 'flower');
  bead('key', 'Heart key', 'Shapes', 20, 'gold', 'key');
  bead('melon', 'Melon', 'Shapes', 15, 'pink', 'melon');
  bead('daisychain', 'Tiny daisy', 'Shapes', 3, 'ivory', 'flower');
  bead('tinycream', 'Mini pearl', 'Basics', 2, 'ivory', 'mini');
  bead('tinyblue', 'Mini sky', 'Basics', 2, 'sky', 'mini');
  bead('tinypink', 'Mini rose', 'Basics', 2, 'pink', 'mini');
  bead('tinyred', 'Mini red', 'Basics', 2, 'cherry', 'mini');
  bead('tinylilac', 'Mini lilac', 'Basics', 2, 'lilac', 'mini');
  bead('padel', 'Padel pro', 'Friends', 20, 'mint', 'padel', 'Booked the court before anyone said yes.');
  bead('cook', 'Chaos cook', 'Friends', 20, 'cherry', 'cook', 'Feeds everyone. Leaves the dishes.');
  bead('designer', 'Designer', 'Friends', 20, 'orange', 'designer', 'Already moved the sofa in their head.');
  bead('late', 'The late one', 'Friends', 20, 'pink', 'late', '“Almost there” means still in bed.');
  bead('lucky1', 'No. 01', 'Lucky', 35, 'gold', 'star', 'For the exam you didn’t study for.');
  bead('lucky2', 'No. 02', 'Lucky', 35, 'sky', 'moon', 'For when your phone is at one percent.');
  bead('lucky3', 'No. 03', 'Lucky', 35, 'jade', 'clover', 'For the group chat that finally replies.');
  for (const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') bead('letter'+c, c, 'Letters', 10, 'ivory', 'letter');

  function made(...strands) { return {clasp:'gold',strands}; }
  const names = ['The Late One', 'Chaos Cook', 'Main Character', 'Quiet Menace', 'Lost Keys'];
  const presets = [
    made(['tinycream','tinycream','tinycream','heart','tinycream','tinycream'],
      ['tinyblue','tinyblue','tinyblue','tinyblue','daisy','cherry','skystar'],
      ['daisychain','daisychain','daisychain','daisychain']),
    made(['tinycream','tinypink','tinypink','tinypink','pinkstar','tinypink'],
      ['tinycream','tinyred','tinycream','petal','tinycream','cherries'],
      ['tinylilac','tinylilac','tinylilac','violet','tinyred','tinylilac','tinyred']),
    made(['lilac','star','lilac','lilac'], ['pearl','pearl','petal']),
    made(['fleur','pearl','pink','pearl'], ['pearl','melon','mint']),
    made(['navy','sky','eye','creamstar'], ['tinycream','tinycream','sky','navy','pearl'], ['key'])
  ];
  const lucky = [
    made(['pearl','lilac','gold','lilac','pearl','lucky1']),
    made(['sky','pearl','sky','navy','pearl','lucky2']),
    made(['mint','pearl','mint','gold','pearl','lucky3'])
  ];
  const valentine = made(['pearl','heart','pearl','heart'],['pearl','bow','pearl','bow','pink','pearl']);
  const own = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
  const MAX_STRANDS = 4, MAX_BEADS = 10, BASE = 120, EXTRA_STRAND = 20;
  function valid(d, allowEmpty = false) {
    if (!d || typeof d !== 'object' || Array.isArray(d) ||
        Object.keys(d).length !== 2 || !own(d,'clasp') || !own(d,'strands') ||
        typeof d.clasp !== 'string' || !own(clasps,d.clasp) ||
        !Array.isArray(d.strands) || !d.strands.length || d.strands.length > MAX_STRANDS) return false;
    const unique = new Set();
    for (const s of d.strands) {
      if (!Array.isArray(s) || (!allowEmpty && !s.length) || s.length > MAX_BEADS) return false;
      for (const id of s) {
        if (typeof id !== 'string' || !own(beads,id) || unique.has(id)) return false;
        if (beads[id].category === 'Lucky') unique.add(id);
      }
    }
    return true;
  }
  function price(d) {
    return BASE + (d.strands.length-1) * EXTRA_STRAND + d.strands.flat().reduce((n,id)=> n + beads[id].price,0);
  }
  function describe(d) {
    return [clasps[d.clasp]+' clasp',...d.strands.map((s,i) => 'Strand '+(i+1)+' · '+s.map(id => {
      const b = beads[id];
      if (b.shape === 'letter') return 'Letter '+b.name;
      if (b.category === 'Lucky') return 'Lucky '+b.name;
      return b.name;
    }).join(' → '))].join('\n');
  }
  const clone = d => ({clasp:d.clasp,strands:d.strands.map(s => s.slice())});

  const Builder = {valid:d=>valid(d), price, describe, beads, presets, lucky, valentine, mount, preview};
  if (typeof module !== 'undefined' && module.exports) module.exports = Builder;
  else window.Builder = Builder;

  // Each preview has its own paint definitions, so it can be exported independently.
  const colors = {
    ivory:'fffefa fffcf1 f2e7d8 c5b3aa 9b877a f2e9db',
    cherry:'ffb39a f64044 d9071d 920619 5f0518 c92426',
    sky:'f6fdff d5ecfe aacdea 7291bd 62759b b9d7ed',
    denim:'d8f4ff 77b9ed 397fc0 254c84 183d64 729ed2',
    pink:'fff2f2 ffdeda f8a9b9 d98094 a44862 f9b7be',
    lilac:'fffaff eadafa dabded a585c7 8461a2 cfb8ea',
    mint:'f8ffea def5c8 a4d6ad 78ab89 406c66 b4e2bb',
    jade:'e0ffb8 89c87e 4ca46f 226948 104638 8ec48c',
    navy:'bdcbeb 364f96 1b3974 101d50 0e1134 496097',
    orange:'ffe6a1 ffab5a ff723c b73e25 902317 ef8651',
    butter:'fffeb8 ffec6c fac342 de9210 926924 f0bf53',
    gold:'fffce1 ffe6a9 d59c43 794124 482510 e6b04a',
    silver:'ffffff f1f1f0 bab9bd 77818c 434045 dcd5ca'
  };
  let serial = 0;
  function paint(metal = 'gold') {
    const p = 'bead'+(++serial)+'-';
    const ref = id => 'url(#'+p+id+')';
    const used = new Set();
    const material = m => { used.add(m); return ref(m); };
    const defs = () => {
      let defs = '<defs>';
      const stops = (shades, percents) => shades.map((c,i)=>'<stop offset="'+percents[i]+'%" stop-color="#'+c+'"/>').join('');
      for (const m of used) {
        defs += '<radialGradient id="'+p+m+'" cx=".39" cy=".35" r=".65" fx=".25" fy=".18">'+stops(colors[m].split(' '),[0,26,55,77,88,100])+'</radialGradient>';
      }
      const a=colors[metal==='blue'?'sky':metal].split(' ');
      const shine = [a[3],a[1],'fffffc',a[2],a[4],a[3],a[2],'ffffef',a[2],a[3],a[4],a[1],a[0],a[2],a[4]];
      const pct = [0,4,10,19,23,29,36,49,61,69,74,83,91,97,100];
      for (const [id,x,y] of [['metal',.95,.32],['glint',.25,.85],['rim',1,0]]) {
        defs += '<linearGradient id="'+p+id+'" x2="'+x+'" y2="'+y+'">'+stops(shine,pct)+'</linearGradient>';
      }
      return defs+'</defs>';
    };
    const circle = (x,y,r,fill,more='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
    const oval = (x,y,w,h,fill,more='') => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${fill}" ${more}/>`;
    const path = (d,fill,more='') => `<path d="${d}" fill="${fill}" ${more}/>`;
    const line = (d,stroke,width,opacity=1) => path(d,'none',`stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" opacity="${opacity}"`);
    const group = (transform,body) => `<g transform="${transform}">${body}</g>`;
    const repeat = (n,cb) => Array.from({length:n},(_,i)=>cb(i)).join('');
    const spot = oval(-4.6,-6.3,3.6,1.65,'#ffffff','opacity=".91" transform="rotate(-25 -4.6 -6.3)"') + circle(.55,-8.2,1.12,'white','opacity=".8"');
    const glow = line('M-8 4 C-4 11 5 12 9 4','#fff8e2',.9,.45);
    const sphere = m => circle(0,0,11.6,material(m),'stroke="#684132" stroke-width=".28" stroke-opacity=".4"') + glow +
      (m==='ivory' ? oval(-3,-4,6.3,5,'white','opacity=".45"')+line('M6 -6 Q11 1 5 6','white',1.5,.6) : '')+spot;
    const scale = {round:1,mini:.76,melon:1,key:1,heart:1.12,star:1.15,flower:1.07,moon:1.08,clover:1.13,bow:1.1,cherries:1.05,late:1,padel:1,cook:1.02,designer:1.05,berry:1.07,letter:1,eye:1};
    function render(id) {
      const {material:m,shape,name} = beads[id];
      const fill=material(m), gilt=material('gold');
      const enamel = 'stroke="'+gilt+'" stroke-width="1" stroke-linejoin="round"';
      const heart='M0 11.2 C-1 11.2 -12 3 -12 -4 A6.2 6.2 0 0 1 0 -6.1 A6.2 6.2 0 0 1 12 -4 C12 3 1 11.2 0 11.2Z';
      const leaf=path('M0 0 Q-6 -6 -11 0 Q-5 5 0 0Z',material('jade'));
      let out = '';
      switch(shape) {
        case 'mini': case 'round': out = sphere(m); break;
        case 'melon':
          out=oval(0,0,10.8,13,fill)+
            line('M-3 -11 Q-8 0 -3 11 M3 -11 Q8 0 3 11','#fff9e5',3,.88)+
            line('M0 -11 V11','#d68c94',.65,.6)+spot; break;
        case 'key':
          out=group('rotate(-21)',cable('M0 -.5 V13 M0 8 H4 V7.3 M0 11 H5 V10.5',2.1)+
            group('translate(0 -7) scale(.59)',cable(heart,3.8))+
            oval(0,1,2.6,1.2,ref('rim'))); break;
        case 'letter':
          out = '<rect x="-11" y="-11" width="22" height="22" rx="5" fill="'+fill+'" stroke="#ad8d7540"/>'+
          '<rect x="-9.7" y="-10" width="18.4" height="18" rx="4.5" fill="#fffcf4" opacity=".83"/>'+
          '<text text-anchor="middle" font-size="14.5" font-family="Georgia,serif" font-weight="bold" y="4.5" fill="#712230">'+name+'</text>'; break;
        case 'eye':
          out = sphere(m)+circle(0,0,8.3,'#fff9e6')+circle(0,0,5.9,material('sky'))+circle(0,0,3.7,'#14122d')+circle(-1,-2,1,'white')+spot; break;
        case 'heart':
          out = path(heart,fill,'stroke="#662021" stroke-opacity=".3" stroke-width=".35"') +
            line('M-9 -4 Q-8 -8 -5 -7','#fff9e1',1.2,.68)+line('M6 3 Q9 1 10 -3','white',.75,.58);
          if (id==='heart') out += [[-8,-2],[-2,-3],[4,-6],[8,-1],[2,1],[-4,3],[0,7]].map(([x,y])=>circle(x,y,1.35,'#fffdf2')).join('');
          break;
        case 'star':
          out = path('M-2 -10 Q0 -14 2 -10 L4 -5 L10 -4 Q14 -4 11 -1 L6 4 L7.5 10 Q8 13 5 11 L0 8 L-5 11 Q-8 13 -7.5 10 L-6 4 L-11 -1 Q-14 -4 -10 -4 L-4 -5Z',fill,enamel)+
            line('M-9 -2 L-3 -3 L-.6 -9','#fff',1.1,.82)+circle(1,3,1,'white','opacity=".5"'); break;
        case 'flower':{
          const petals=id==='violet'?5:8;
          out=repeat(petals,i=>group('rotate('+(360*i/petals)+')',oval(0,-6.2,petals===5?5.4:3.4,6,fill,'stroke="#856644" stroke-width=".26" stroke-opacity=".55"')+oval(-1.5,-9.2,1.2,1.9,'#fff','opacity=".84"')))+
            circle(0,0,petals===5?2.5:4.4,material(id==='fleur'?'ivory':id==='violet'?'gold':'butter'))+circle(-1,-1.6,1,'white'); break;
        }
        case 'cherries':
          out = line('M-6 5 Q-5 -4 3 -11 Q4 -4 6 3','#53734c',1.55)+group('translate(2 -9) rotate(-16)',leaf)+
            group('translate(-6 5) scale(.56)',sphere('cherry'))+group('translate(6 3.2) scale(.6)',sphere('cherry')); break;
        case 'bow':
          out = repeat(2,i=>group('scale('+(i?-1:1)+' 1)',
            path('M0 -3 Q-2 2 -8 9 L-4 9 L-2 12 L1 0Z',fill)+
            path('M0 -2 Q-12 -17 -13 -5 Q-14 5 -1 1Z',fill,'stroke="#b04b61" stroke-opacity=".5" stroke-width=".35"')+
            line('M-11 -6 Q-10 -10 -5 -5','white',1,.68)+line('M-8 -2 L-1 0','#be4459',1,.6)))+
            circle(0,-.7,3.6,fill)+circle(-1,-2,1,'white'); break;
        case 'berry':
          out = path('M-10 -3 Q-9 -10 0 -8 Q11 -10 10 -2 Q9 6 1 12 Q-8 9 -10 -3Z',fill)+
            group('translate(0 -8)',leaf+group('scale(-1 1)',leaf)+group('rotate(-70) scale(.64)',leaf))+
            [[0,-4],[-5,-2],[5,-1],[-2,2],[4,4],[1,7]].map(([x,y])=>oval(x,y,.65,1.2,'#ffeaab')).join(''); break;
        case 'moon':
          out = path('M5.5 -11 A12 12 0 1 0 11 5 Q1 6 -1 -2 Q-2 -7 5.5 -11Z',fill,enamel)+
            line('M-8 -2 Q-7 -7 -2 -8','white',1,.8)+group('translate(7 -4) scale(.34)',render('lucky1')); break;
        case 'clover':
          out = repeat(4,i=>group('rotate('+(90*i)+') translate(0 -6) scale(.58)',path(heart,fill,enamel)+spot))+circle(0,0,2,gilt); break;
        case 'late':
          out = circle(0,0,12,fill,enamel)+circle(0,0,9.7,'#fff9e5')+repeat(12,i=>group('rotate('+(i*30)+')',circle(0,-8,i%3?.45:.8,'#944234')))+
            line('M-3 -5 L0 0 L6 2','#792438',1.5)+circle(0,0,1.6,gilt); break;
        case 'padel':
          out = group('rotate(30)',line('M0 -4 V13','#72423c',3.7)+line('M0 8 V13','#f0c5a1',3.9)+
            path('M0 7 Q-14 -5 -6 -11 Q0 -16 6 -11 Q14 -5 0 7Z',fill,enamel)+
            repeat(9,i=>circle((i%3-1)*3.5,Math.floor(i/3)*3.5-8,.92,'#325d54')))+circle(8.3,7.5,4,material('butter')); break;
        case 'designer':
          out = path('M-8 5 L-10 -8 Q-10 -12 -5 -12 H5 Q10 -12 10 -8 L8 5Z',fill,enamel)+
            path('M-7 3 H7 V8 H-7Z',fill)+line('M-7 8 L-8 12 M7 8 L8 12','#6f3e27',2)+
            repeat(2,i=>group('translate('+(i?9:-9)+' 2)',oval(0,0,3.3,6,fill,enamel)))+
            oval(0,3,7,2.5,fill,enamel)+circle(0,-5,1,gilt); break;
        case 'cook':
          out = line('M-13 -1 H13 M0 -8 V-6','#85542e',2.5)+
            path('M-10 -3 L-9 6 Q-9 9 0 9 Q9 9 9 6 L10 -3Z',fill,enamel)+path('M-11 -4 Q0 -12 11 -4Z',fill,enamel)+
            line('M-6 1 V5','white',1.5,.84)+oval(0,-9,2.7,1.5,gilt); break;
      }
      return group('scale('+scale[shape]+')',out);
    }

    function cable(d,w=6) {
      return line(d,'#4e2d1c',w+.7,.75)+line(d,ref('metal'),w)+line(d,ref('glint'),w*.48,.56)+line(d,'#fffede',w*.14,.62);
    }
    const ring = (cx,cy,r,w=6) => cable('M'+cx+' '+(cy-r)+'a'+r+' '+r+' 0 1 1 -.01 0Z',w);
    function clip() {
      const clasp = cable('M-17 22 C-17 -1 17 -1 17 22 V43 C17 64 -17 64 -17 43 V22',6.8)+
        line('M-17 22 V41',ref('metal'),4)+line('M-20 22 H-13 M-20 40 H-14','#542f15',1,.78)+
        circle(-16,43,4.7,ref('glint'))+circle(-16,43,2.2,ref('rim'))+
        oval(0,59,9,4.5,ref('glint'))+
        '<rect x="-8" y="57" width="16" height="10" rx="3" fill="'+ref('rim')+'" stroke="#755934" stroke-width=".45"/>';
      return group('rotate(18 0 67)',clasp)+ring(0,77,11,5)+ring(0,110,30,6.5)+
        cable('M10 73 Q13 86 3 88',5)+circle(28,99,3.3,ref('metal'))+circle(28,99,1.5,'#785a32');
    }
    return {defs,render,cable,clip,circle,oval,path,line,group,ref};
  }

  function beadIcon(id) {
    const paintKit=paint(), art=paintKit.render(id);
    return '<svg class="bb-gem" viewBox="-16 -16 32 32" aria-hidden="true">'+paintKit.defs()+art+'</svg>';
  }
  function preview(d) {
    return drawCharm(d);
  }
  function drawCharm(d, settings) {
    if (!valid(d,true)) return '';
    const active = settings?.active, selected = settings?.selected;
    const kit = paint(d.clasp);
    const {circle,oval,group,ref,line,cable}=kit;
    let art=kit.clip(), hit='', bottom=0;
    const count=d.strands.length;
    d.strands.forEach((s,k)=>{
      const diff=k-(count-1)/2, theta=diff*(count===4?.79:1.02);
      const attachX=Math.sin(theta)*30, attachY=110+Math.cos(theta)*30;
      const xAt = i=>diff*(37+Math.min(i,9)*2.4);
      const start = 172-Math.abs(diff)*4;
      const firstX=xAt(0), holeX=attachX+Math.sin(theta)*2;
      // Use the physical pitch of the small beads, pendants and chain links.
      let cursor=start-14;
      const positions=s.map(id=>{
        const big=['star','heart','flower','eye','cherries','melon','key'].includes(beads[id].shape);
        const chain=id==='daisychain';
        const radius=chain?19:id==='key'?24:big?17:beads[id].shape==='mini'?10.5:13.5;
        const size=chain?.74:id==='key'?1.6:big?1.22:1;
        const center=cursor+radius;
        cursor+=2*radius;
        return {center,radius,size};
      });
      const tipY=cursor+2, keyOnly=s.length===1&&s[0]==='key';
      const endY=keyOnly?start-8:s.length?tipY:start-12;
      bottom=Math.max(bottom,endY+6);
      art += cable('M'+holeX+' '+(attachY-4)+' Q'+(holeX+6)+' '+(attachY+2)+' '+holeX+' '+(attachY+10)+' Q'+(holeX-5)+' '+(attachY+5)+' '+(holeX-3)+' '+(attachY+1),2.9);
      let wire='M'+holeX+' '+(attachY+9);
      wire+=' L'+firstX+' '+(start-15)+' L'+xAt(Math.max(0,s.length-1))+' '+endY;
      art+=line(wire,'#946330',1.8)+line(wire,ref('metal'),1.15);
      art+=oval(firstX,start-14,4,2.8,ref('metal'));
      s.forEach((id,i)=>{
        const {center:y,radius,size}=positions[i],x=xAt(i),loc='translate('+x+' '+y+')';
        if (i) art+=oval(x-diff,y-radius,4,2.8,ref('metal'));
        if (id==='daisychain') {
          for (const offset of [-15,-11,11,15]) {
            art+=oval(x+offset*diff*.06,y+offset,1.6,2.8,'none','stroke="'+ref('metal')+'" stroke-width="1.3"');
          }
        }
        if (selected===i && active===k) art+=circle(x,y,Math.min(18,radius+1.5),'#fff5e3','stroke="#86232d" stroke-width="1.5"');
        const tilt=beads[id].shape==='letter'?0:Math.sin(i*94+k*41)*9;
        art += group(loc+' rotate('+tilt+') scale('+size+')','<g data-stone="'+k+'-'+i+'">'+kit.render(id)+'</g>');
        if (settings) hit += '<g class="bb-hit" data-slot="'+k+'-'+i+'" role="button" tabindex="0" aria-label="'+beads[id].name+', strand '+(k+1)+', bead '+(i+1)+'">'+circle(x,y,Math.min(18,radius+.25),'transparent')+'</g>';
      });
      if (s.length&&!keyOnly) art+=oval(xAt(s.length-1),tipY-1.8,4.2,3.2,ref('glint'))+circle(xAt(s.length-1),tipY+1.5,2.1,ref('metal'));
      if (settings && s.length<MAX_BEADS) {
        const x=xAt(s.length),y=s.length?tipY+19:start+2;
        bottom=Math.max(bottom,y+18);
        const color=k===active?'#7a2230':'#95736a';
        art+=circle(x,y,13.1,'#fffbef','stroke="'+color+'" stroke-width="1" stroke-dasharray="2 2"')+
          group('translate('+x+' '+y+')',line('M-4 0 H4 M0 -4 V4',color,1.5));
        hit+='<g class="bb-hit" data-slot="'+k+'-'+s.length+'" role="button" tabindex="0" aria-label="Select strand '+(k+1)+'">'+circle(x,y,15,'transparent')+'</g>';
        if (!s.length && count===1) {
          art+=line('M0 192 V245','#aa896b',1,.7)+[207,233,259].map(y=>circle(x,y,11,'#fff9ee','stroke="#aa896b" stroke-dasharray="2.2 2.2"')).join('');
          bottom=275;
        }
      }
    });
    const zoom=!!settings?.zoom;
    const top=zoom?144:-2;
    const height=Math.max(settings?278:0,bottom+6)-top;
    const half=Math.max(47,(count-1)*30+20,settings&&!zoom?110:0);
    return '<svg xmlns="http://www.w3.org/2000/svg" class="bb-charm" width="100%" height="100%" viewBox="-'+half+' '+top+' '+(half*2)+' '+height+'" '+(settings?'role="group" aria-label="Your charm"':'role="img" aria-label="'+clasps[d.clasp]+' clasp, '+count+' strand'+(count===1?'':'s')+'"')+'>'+kit.defs()+'<g class="bb-art">'+art+'</g>'+hit+'</svg>';
  }

  const icons = {
    zoom:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16 16l6 6M7 10h6M10 7v6',
    whole:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0ZM16 16l6 6M7 10h6',
    save:'M20 5a5.5 5.5 0 0 0-8 0 5.5 5.5 0 0 0-8 8l8 8 8-8a5.5 5.5 0 0 0 0-8Z',
    share:'M12 15V3m-5 5 5-5 5 5M7 11H4v10h16V11h-3',
    undo:'M4 10h10a6 6 0 0 1 0 12M4 10l6-6M4 10l6 6',
    redo:'M20 10H10a6 6 0 0 0 0 12M20 10l-6-6m6 6-6 6',
    clear:'M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7',
    up:'M12 20V4m-7 7 7-7 7 7', down:'M12 4v16m-7-7 7 7 7-7',
    plus:'M12 4v16M4 12h16', close:'M6 6l12 12M18 6 6 18',
    bag:'M4 8h16l1 13H3L4 8Zm4 1V6a4 4 0 1 1 8 0v3'
  };
  function icon(name) {
    return '<svg class="bb-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
  }
  function button(action,text,other='',disabled=false) {
    return '<button type="button" data-act="'+action+'" '+other+(disabled?' disabled':'')+'>'+text+'</button>';
  }
  function mount(root, initial, api={}) {
    const categories=['All','Basics','Shapes','Letters','Friends','Lucky'];
    let design=valid(initial,true)?clone(initial):made([]);
    let active=0,selected=null,tab='All',mode='beads',drag=null,zoom=false;
    const undo=[],redo=[];
    const sold=id => api.unavailable?.includes(id);
    const chosen=id => beads[id].category==='Lucky' && design.strands.some(s=>s.includes(id));
    const full = () => design.strands.length===MAX_STRANDS;
    const current = () => design.strands[active];
    const packed = () => ({clasp:design.clasp,strands:design.strands.filter(s=>s.length).map(s=>s.slice())});
    const $=q=>root.querySelector('.bb-'+q);
    const tabs=(act,labels,choice)=>labels.map(t=>button(act+':'+t,t,'aria-pressed="'+(t===choice)+'"')).join('');
    const titleFor=(id)=>beads[id].name+' · '+beads[id].price+' EGP'+(beads[id].note?' · '+beads[id].note:'');
    const tool=(act,title,disabled=false,label='')=>button(act,icon(act)+label,'title="'+title+'" aria-label="'+title+'"',disabled);
    const frame = '<svg aria-hidden="true" class="bb-doodle" viewBox="0 0 118 84" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"><path d="M12 10Q16 68 102 57M92 48l12 9-12 9"/><path d="M58 9Q61 23 72 25Q60 27 59 40Q56 27 46 25Q56 22 58 9Z"/></svg>';
    root.innerHTML=`<section class="builder">
      <div class="bb-top"><h1>Build a charm<span>.</span></h1><div class="bb-keep"></div></div>
      <div class="bb-layout">
        <div class="bb-board">
          <div class="bb-sheet">
            <div class="bb-history"></div>
            <div class="bb-visual"></div>
            <div class="bb-hint" aria-hidden="true">Start here!${frame}</div>
            <div class="bb-editor"></div>
          </div>
        </div>
        <div class="bb-console">
          <div class="bb-clasps"></div>
          <div class="bb-strands"></div>
          <div class="bb-shop">
            <div class="bb-modes"></div>
            <div class="bb-filters" role="group" aria-label="Browse beads"></div>
            <div class="bb-tray"></div>
          </div>
        </div>
        <div class="bb-purchase"></div>
      </div>
      <span class="bb-reader" role="status" aria-live="polite"></span>
    </section>`;
    const tell = text => { $('reader').textContent=text; api.toast?.(text); };
    function showTray(reset) {
      const scroll=$('tray').scrollTop;
      $('modes').innerHTML=button('mode:beads','Bead box','aria-pressed="'+(mode==='beads')+'"')+
        button('mode:ready','Ready strands','aria-pressed="'+(mode==='ready')+'"');
      $('filters').innerHTML=mode==='beads'?tabs('tab',categories,tab):'Pick a strand to add to your clasp.';
      $('tray').classList.toggle('bb-ready',mode==='ready');
      $('tray').classList.toggle('bb-special',tab==='Lucky'||tab==='Friends');
      if(mode==='ready'){
        $('tray').innerHTML=presets.map(({strands},i)=>'<section class="bb-preset"><h3>'+names[i]+'</h3>'+
          strands.map((s,j)=>{
            const blocked=s.some(sold);
            const cost=s.reduce((n,id)=>n+beads[id].price,0)+(design.strands.every(item=>item.length)?EXTRA_STRAND:0);
            return button('preset:'+i+'-'+j,'<span>'+s.map(beadIcon).join('')+'</span><b>'+(blocked?'Sold out':'+'+cost+' EGP')+'</b>'+icon('plus'),'aria-label="Add '+names[i]+' strand '+(j+1)+' for '+cost+' EGP"',blocked);
          }).join('')+'</section>').join('');
      } else {
        const filtered=Object.values(beads).filter(b=>tab==='All'?b.category!=='Letters':b.category===tab);
        $('tray').innerHTML=filtered.map(({id,name,price,note})=>{
          const limit=sold(id)?'Sold out':chosen(id)?'In use':'';
          const noteText=(tab==='Lucky'||tab==='Friends')&&note?'<span class="bb-note">'+note+'</span>':'';
          return button('bead:'+id,beadIcon(id)+'<span><b>'+name+'</b><small>'+(limit||'+'+price+' EGP')+'</small></span>'+noteText,
            'data-bead="'+id+'" title="'+titleFor(id)+'" aria-label="'+name+', '+(limit||price+' EGP')+'"',!!limit);
        }).join('');
        if (tab==='Lucky') $('tray').insertAdjacentHTML('afterbegin','<p>One of each. Your numbered card comes with it.</p>');
      }
      $('tray').scrollTop=reset?0:scroll;
    }

    function draw(opts={}) {
      const item=packed(),empty=!item.strands.length;
      const blocked=item.strands.flat().filter(sold);
      const n=design.strands.length, len=current().length;
      const focused=document.activeElement;
      const restore=root.contains(focused)?focused.dataset.act:null;
      if (empty) zoom=false;
      $('visual').classList.toggle('bb-zoom',zoom);
      $('visual').innerHTML=drawCharm(design,{active,selected,zoom});
      $('keep').innerHTML=tool('save','Save design',empty,'Save')+tool('share','Share design',empty,'Share');
      $('hint').hidden=!(empty&&n===1);
      $('history').innerHTML=tool('undo','Undo',!undo.length)+tool('redo','Redo',!redo.length)+
        (empty?'':zoom?tool('whole','Zoom out'):tool('zoom','Zoom into beads'))+
        tool('clear','Start over',empty&&n===1&&design.clasp==='gold','Clear');
      if(selected!==null){
        const id=current()[selected], b=beads[id];
        $('editor').innerHTML=`<div class="bb-selected">
          ${tool('close','Deselect bead')}
          <b>${b.name}</b>
          ${tool('up','Move up',selected===0)}${tool('down','Move down',selected===len-1)}
          ${button('remove',icon('clear'),'aria-label="Remove '+b.name+'" title="Remove bead"')}
          </div>`+(b.note?'<small>'+b.note+'</small>':'');
      } else $('editor').innerHTML=blocked.length?'<strong>Sold out · Remove '+beads[blocked[0]].name+' to order.</strong>':
        (empty?(window.matchMedia('(pointer:coarse)').matches?'Tap to add a bead. Hold to drag.':'Tap or drag a bead to start.'):
          (!len?'Your first bead here adds a 20 EGP strand.':'Tap a bead to edit or drag to move.'));
      $('clasps').innerHTML='<h2>Clasp</h2><div>'+Object.entries(clasps).map(([id,label])=>
        button('clasp:'+id,'<i class="bb-metal bb-'+id+'"></i>'+label,'aria-pressed="'+(id===design.clasp)+'"')).join('')+'</div>';
      $('strands').innerHTML='<h2>Strand</h2><div>'+design.strands.map((s,i)=>
        button('strand:'+i,i+1,'aria-pressed="'+(i===active)+'" aria-label="Strand '+(i+1)+', '+s.length+' beads"')).join('')+
        (full()?'':button('new',icon('plus'),'title="New strand · +20 EGP" aria-label="New strand, 20 EGP"'))+
        (n>1?button('drop',icon('clear'),'title="Remove current strand" aria-label="Remove current strand"'):'')+
        '<small>'+len+' / '+MAX_BEADS+' beads</small></div>';
      const total=empty?BASE:price(item);
      $('purchase').innerHTML='<div><span aria-live="polite">'+total+' EGP</span><small>'+(empty?'Clasp & first strand':item.strands.length+' strand'+(item.strands.length===1?'':'s')+' · '+item.strands.flat().length+' bead'+(item.strands.flat().length===1?'':'s'))+'</small></div>'+
        button('add',icon('bag')+'Add to bag','',empty||!!blocked.length);
      if (opts.tray!==false) showTray(opts.reset);
      if (restore && opts.restore!==false) {
        const target = root.querySelector('[data-act="'+restore+'"]');
        if(target&&!target.disabled&&target!==focused) target.focus({preventScroll:true});
      }
    }
    const snapshot=()=>({d:clone(design),active,selected});
    function submit(change,opts) {
      undo.push(snapshot()); if (undo.length>80) undo.shift();
      redo.length=0;
      change();
      draw(opts);
      api.change?.(clone(design));
    }
    function restore(from,to) {
      if(!from.length)return;
      to.push(snapshot());
      const prev=from.pop();
      design=prev.d; active=prev.active; selected=prev.selected;
      draw(); api.change?.(clone(design));
    }
    function insert(id,k=active,idx=design.strands[k].length){
      if (sold(id)||chosen(id))return;
      if (design.strands[k].length>=MAX_BEADS) return tell(full()?'That strand is full. Remove a bead first.':'Ten beads fit on a strand. Try a new one.');
      submit(()=>{active=k;current().splice(idx,0,id);selected=null;}, {tray:mode==='ready'||beads[id].category==='Lucky'});
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $('visual').querySelector('[data-stone="'+k+'-'+idx+'"]')?.classList.add('bb-placed');
      }
      if (beads[id].note) tell(beads[id].note);
    }
    function move(from,idx,to,pos) {
      const src=design.strands[from], dest=design.strands[to];
      if (src===dest && (idx===pos || (idx===src.length-1&&pos===src.length)))return;
      if (src!==dest && dest.length>=MAX_BEADS)return tell('That strand is full.');
      submit(()=>{
        const [id]=src.splice(idx,1);
        active=to;
        selected=Math.min(pos,dest.length);
        dest.splice(selected,0,id);
      });
    }
    function select(k,i){
      active=k;
      selected=i<current().length?i:null;
      draw({tray:false});
    }
    function addPreset(key) {
      const [i,j]=key.split('-').map(Number);
      const s=presets[i].strands[j];
      if (s.some(sold)) return;
      const slot=current().length?design.strands.findIndex(t=>!t.length):active;
      if(full()&&slot<0)return tell('Four strands fit on a clasp. Remove a strand to make room.');
      submit(()=>{
        active=slot<0?design.strands.length:slot;
        design.strands[active]=s.slice();selected=null;
      });
    }
    function click(e) {
      const btn=e.target.closest('[data-act],[data-slot]');
      if (!btn || btn.disabled) return;
      if (btn.dataset.slot) {
        const [k,i]=btn.dataset.slot.split('-').map(Number);
        if (i===design.strands[k].length) {
          mode='beads';
          showTray();
          const first=$('tray').querySelector('button:not(:disabled)');
          first?.focus({preventScroll:true});
          $('tray').scrollIntoView({block:'nearest'});
        }
        return select(k,i);
      }
      const [act,key]=btn.dataset.act.split(':');
      switch(act){
        case 'mode': mode=key;draw({reset:true});break;
        case 'tab': tab=key;draw({reset:true});break;
        case 'clasp':
          if(design.clasp!==key)submit(()=>design.clasp=key,{tray:false});
          break;
        case 'new':
          if (!full())submit(()=>{active=design.strands.length;design.strands.push([]);selected=null;});
          break;
        case 'drop':
          if(design.strands.length>1)submit(()=>{design.strands.splice(active,1);active=Math.min(active,design.strands.length-1);selected=null;});
          break;
        case 'strand': select(+key,design.strands[+key].length);break;
        case 'zoom': case 'whole': zoom=act==='zoom';draw({tray:false});break;
        case 'bead': insert(key);break;
        case 'preset': addPreset(key);break;
        case 'remove':
          if(selected!==null)submit(()=>{current().splice(selected,1);selected=null;});
          break;
        case 'up': case 'down': move(active,selected,active,selected+(act==='up'?-1:1));break;
        case 'close': selected=null;draw({tray:false});break;
        case 'undo': restore(undo,redo);break;
        case 'redo': restore(redo,undo);break;
        case 'clear': submit(()=>{design=made([]);active=0;selected=null;});break;
        case 'save': case 'share': case 'add': {
          const d=packed();
          if (valid(d) && (act!=='add'||!d.strands.flat().some(sold))) api[act]?.(d);
          break;
        }
      }
    }
    // Dragging waits for a short hold on touch screens so the tray still scrolls.
    let suppress=false;
    const clearDrag = () => {
      if(!drag)return;
      clearTimeout(drag.timer);
      drag.ghost?.remove();
      drag.source.classList.remove('bb-moving');
      drag.target?.classList.remove('bb-over');
      $('sheet')?.classList.remove('bb-accept');
      drag=null;
    };
    function startDrag() {
      if(!drag || drag.ghost) return;
      const ghost=document.createElement('div');
      ghost.className='bb-ghost';ghost.setAttribute('aria-hidden','true');
      ghost.innerHTML=beadIcon(drag.id);
      document.body.append(ghost);drag.ghost=ghost;
      drag.source.classList.add('bb-moving');$('sheet').classList.add('bb-accept');
      moveGhost(drag.x,drag.y);
    }
    function down(e) {
      suppress=false;
      if(e.button!==0 || !e.isPrimary) return;
      const source=e.target.closest('[data-slot],[data-bead]:not(:disabled)');
      if(!source)return;
      const slot=source.dataset.slot?.split('-').map(Number);
      const id=slot ? design.strands[slot[0]][slot[1]] : source.dataset.bead;
      if(!id)return;
      drag={source,id,slot,x:e.clientX,y:e.clientY,pointer:e.pointerId,touch:e.pointerType==='touch'};
      if(drag.touch)drag.timer=setTimeout(startDrag,210);
    }
    function moveGhost(x,y) {
      drag.ghost.style.transform='translate('+(x-25)+'px,'+(y-26)+'px)';
      const target=document.elementFromPoint(x,y)?.closest('[data-slot],[data-act^="strand:"]');
      drag.target?.classList.remove('bb-over');
      drag.target=root.contains(target)?target:null;
      drag.target?.classList.add('bb-over');
    }
    function pointerMove(e) {
      if(!drag||e.pointerId!==drag.pointer)return;
      if(!drag.ghost && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6) {
        if(drag.touch&&!drag.slot)return clearDrag();
        startDrag();
      }
      if(drag?.ghost) {e.preventDefault();moveGhost(e.clientX,e.clientY);}
    }
    function pointerUp(e){
      if(!drag || e.pointerId!==drag.pointer)return;
      if(!drag.ghost)return clearDrag();
      suppress=true;
      moveGhost(e.clientX,e.clientY);
      const {id,source,slot,target}=drag;
      clearDrag();
      const el=document.elementFromPoint(e.clientX,e.clientY);
      if(!target&&!$('sheet').contains(el))return;
      let k=active,pos=design.strands[k].length;
      if(target?.dataset.slot)[k,pos]=target.dataset.slot.split('-').map(Number);
      if(target?.dataset.act){k=Number(target.dataset.act.split(':')[1]);pos=design.strands[k].length;}
      if(target===source&&slot)return select(...slot);
      if(!slot)return insert(id,k,pos);
      move(...slot,k,pos);
    }
    const controller=new AbortController();
    const on=(elem,event,cb,opts={})=>elem.addEventListener(event,cb,{signal:controller.signal,...opts});
    on(root,'pointerdown',down);
    on(document,'pointermove',pointerMove);
    on(document,'pointerup',pointerUp);
    on(document,'pointercancel',clearDrag);
    on(window,'blur',clearDrag);
    on(root,'touchmove',e=>{if(drag?.ghost&&e.cancelable)e.preventDefault();},{passive:false});
    on(root,'contextmenu',e=>{if(drag)e.preventDefault();});
    on(root,'click',e=>{if(!suppress||!e.detail)click(e);suppress=false;});
    on(root,'keydown',e=>{
      if(e.key==='Escape'){clearDrag();selected=null;draw({tray:false});return;}
      if ((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='z') {
        e.preventDefault();return e.shiftKey?restore(redo,undo):restore(undo,redo);
      }
      const slot=e.target.closest('[data-slot]');
      if (!slot)return;
      const [k,i]=slot.dataset.slot.split('-').map(Number);
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();select(k,i);$('editor').querySelector('button')?.focus({preventScroll:true});
      }
    });
    draw();
    return ()=>{clearDrag();controller.abort();};
  }
 
})();
