(() => {
'use strict';
const $ = s=>document.querySelector(s);
if (location.protocol==='file:'){
  const script=document.createElement('script');
  script.src='media/cards/offline.js';
  document.head.appendChild(script);
}
const main=$('#main'), popup=$('#popup'), B=window.Builder;
const plain=s=>String(s??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
const money=n=>`${n.toLocaleString('en-US')} EGP`;
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('oddly.'+k))??d}catch{return d}};
const put=(k,v)=>{try{localStorage.setItem('oddly.'+k,JSON.stringify(v))}catch{}};
const look=new URL(location.href).searchParams.get('look');
document.documentElement.dataset.look=['soda','studio'].includes(look)?look:'cherry';
const theme=document.documentElement.dataset.look;
const icons={
 arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',
 menu:'<path d="M3 5.5h18M3 12h18M3 18.5h13"/>',
 down:'<path d="m5 9 7 7 7-7"/>',
 heart:'<path d="M12 21S2 14.4 2 8.5C2 2.8 9.2 1.3 12 6 14.8 1.3 22 2.8 22 8.5 22 14.4 12 21 12 21Z"/>',
 bag:'<path d="M4 7.5h16l1.2 12a2 2 0 0 1-2 2.2H4.8a2 2 0 0 1-2-2.2Z"/><path d="M8.4 9.4V6a3.6 3.6 0 0 1 7.2 0v3.4"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',
 minus:'<path d="M4 12h16"/>',
 star:'<path d="M10 2C9 10 8.5 10.3 1 12c7.5 1.5 8 2 9 10 1-8 1.5-8.5 8.5-10C11.5 10.3 11 10 10 2Zm9 0v6M16 5h6m-3 11v5m-2.5-2.5h5"/>',
 dice:'<g transform="rotate(13 12 12)"><rect x="3.4" y="3.4" width="17.2" height="17.2" rx="4"/><path stroke-width="2.8" d="M8 8h.01m4 4h.01m4 4h.01M16 8h.01M8 16h.01"/></g>',
 search:'<circle cx="10" cy="10" r="7.6"/><path d="m16 16 5 5"/>',
 share:'<path d="M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2"/>',
 flower:'<path fill="currentColor" stroke="none" d="M12 6C10-3 1 2 6 8-2 5-2 17 6 15c-5 7 4 11 6 3 2 8 11 4 6-3 8 2 8-10 0-7 5-6-4-11-6-2Z"/><circle cx="12" cy="12" r="2.4" fill="var(--cherry)" stroke="none"/>'
};
const icon=(name,sz=20)=>`<svg aria-hidden="true" width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
const mark=`<svg class="wordmark" viewBox="0 0 278 117" aria-hidden="true" fill="currentColor">
<path fill-rule="evenodd" d="M29 34C-9 34-10 88 29 88S67 34 29 34ZM26 35.5C18 36 24 87 32 86.5S34 35 26 35.5Z"/>
${[0,63].map(x=>`<path transform="translate(${x})" fill-rule="evenodd" d="M118 0 93 6.5V8h4v29C88 30 61 34 61 62S86 93 97 84v3h25v-1.5h-4ZM97 39C87 28 82 45 82 61S85 92 97 82Z"/>`).join('')}
<path fill="var(--accent)" d="m194 5 26-3-13 83 4 1v2l-28-4v-1l4-.5L198 6.7h-4Z"/>
<path d="M219 35h33v1.5q-7 0-4 6.5l10 22 8-22q2-6-6-6.5V35h17v1.5q-6 0-9 6.5l-22 60c-6 16-25 16-25 1 0-12 14-13 14-2 0 7 6 11 10 0l3-8-25-53q-2-4.5-4-4.5Z"/></svg>`;
const bead=(n,cls='')=>`<i aria-hidden="true" class="loose ${cls}" style="--bx:${(n%3)*50}%;--by:${Math.floor(n/3)*50}%"></i>`;
const line=`<svg class="scribble" viewBox="0 0 280 23" preserveAspectRatio="none" aria-hidden="true"><path d="M4 17Q92-3 274 6Q173 6 104 19" fill="none" stroke="var(--accent)" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/></svg>`;
const sparks=`<svg class="sparks" viewBox="0 0 60 60" aria-hidden="true"><path d="M26 4C24 24 22 25 7 29 21 31 24 31 27 51 29 32 32 31 43 28 30 24 29 21 26 4ZM48 7v13M42 14l12-2M44 40l1 12m-7-6 14-2" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.2"/></svg>`;
const bow=`<svg class="bow" aria-hidden="true" viewBox="0 0 82 45" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6"><path d="M40 17C-6-31 6 49 40 17 78-23 83 43 40 17ZM41 18C33 29 34 44 15 39M41 19C51 25 43 38 68 39M15 17q9-5 24 0M61 16q-5-3-18 1"/></svg>`;
const titles=['The Late One','Chaos Cook','Main Character','Quiet Menace','Lost Keys','Love, Actually','Lucky Oddly No. 01','Lucky Oddly No. 02','Lucky Oddly No. 03'];
const notes=['For the one who texts “here” from the shower.','Feeds the entire group. Measures with the heart.','For the one who walks in and changes the playlist.','Looks sweet. Started the group chat drama.','For the one who needs a charm on everything they own.','For the friend you’d pick in every lifetime.',...B.lucky.map((d,i)=>B.beads['lucky'+(i+1)].note)];
const shop=[...B.presets,B.valentine,...B.lucky].map((design,i)=>({design,sku:String(i),title:titles[i],price:B.price(design),qty:1}));
const order=[0,2,1,3,4,5,6,7,8];
const custom=design=>({design,title:'Made by you',price:B.price(design),qty:1});
const luckyIDs=item=>item.design.strands.flat().filter(id=>B.beads[id].category==='Lucky');
const key=it=>JSON.stringify([it.design.clasp,it.design.strands]);
let bag=get('bag',[]), saved=get('saved',[]), unavailable=get('sold',[]), isServer=false;
let teardown,noticeTimer,selected,editing=-1,group=null,groupTimer,activeRoute,questions=[],pendingOrder;
const groupKey='room'+(location.protocol==='file:'?'-file':'');
const sold=item=>luckyIDs(item).some(id=>unavailable.includes(id));
function art(it){
  const n=Number(it.sku);
  if(n===0||n===1)return `<img class="charm" src="media/${n===0?'sky':'rose'}.webp" alt="${titles[n]} bag charm">`;
  if(n>=2&&n<=5)return `<span role="img" aria-label="${titles[n]} bag charm" class="charm quad" style="background-position:${n%2?'100%':'0'} ${n>=4?'100%':'0'}"></span>`;
  return `<span class="charm vector">${B.preview(it.design)}</span>`;
}
const tile=it=>'tile tile-'+(/^[0-8]$/.test(it.sku)?it.sku:'custom');
function toast(msg){
  const t=$('#toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>t.classList.remove('show'),3000);
}
function overlay(content,cls=''){
  popup.className=cls;
  popup.innerHTML=`<div class="pop-in"><button class="circle dismiss" data-do="dismiss" aria-label="Close">${icon('close')}</button>${content}</div>`;
  if(!popup.open)popup.showModal();
  popup.scrollTop=0;
  popup.querySelector('.dismiss').focus({preventScroll:true});
  document.body.classList.add('locked');
}
function close(){popup.close();document.body.classList.remove('locked')}
popup.addEventListener('close',()=>{if(!popup.open)document.body.classList.remove('locked')});
popup.addEventListener('click',e=>{if(e.target===popup&&e.clientX>=0)close()});
function header(){
  $('#header').innerHTML=`<a href="#friends" class="ribbon">${icon('flower',15)} Get 10% off when you order 4+ charms together ${icon('flower',15)}</a>
  <nav class="nav wrap" aria-label="Main">
    <div class="links left">
      <button data-do="menu" class="mobile" aria-label="Open menu">${icon('menu',26)}</button>
      <details class="desk menu"><summary>Shop ${icon('down',14)}</summary><div><a href="#shop">All charms</a><a href="#ready">Ready-made</a><a href="#lucky">Lucky Oddlys</a><a href="#drop">Valentine’s drop</a></div></details>
      <a href="#build" class="desk">Build a charm</a>
      <a href="#friends" class="desk">With friends</a>
    </div>
    <a href="#home" aria-label="Oddly home" class="brand">${mark}</a>
    <div class="links right">
      <a href="#quiz" class="quiz-link desk">${icon('star',21)} Take the quiz</a>
      <button data-do="saved" aria-label="Saved charms" class="saved-btn">${icon('heart',24)}<i hidden></i></button>
      <button data-do="bag" aria-label="Shopping bag" class="bag-btn">${icon('bag',24)} <span id="count"></span></button>
    </div>
  </nav>`;
  $('#footer').innerHTML=`<div class="foot wrap"><div><a class="brand" href="#home" aria-label="Oddly home">${mark}</a><div class="script">build it, bead by bead.</div></div>
  <div><b>The charm bar</b><a href="#build">Build a charm</a><a href="#shop">Shop all</a><a href="#lucky">Lucky Oddlys</a><a href="#drop">Valentine’s drop</a></div>
  <div><b>Play with us</b><a href="#quiz">Take the quiz</a><button data-do="random">Surprise me</button><a href="#friends">With friends</a><button data-do="saved">Saved charms</button></div>
  <div><b>Need a hand?</b><button data-do="help">FAQs &amp; charm care</button><button data-do="bag">Your bag</button><a href="looks.html">Compare site designs ${icon('arrow',16)}</a></div></div>
  <div class="wrap fine"><span>© Oddly</span><span>Handmade in Egypt ${icon('heart',14)}</span></div>`;
  numbers();
}
function numbers(){
  $('#count').textContent=bag.reduce((a,b)=>a+b.qty,0);
  $('.saved-btn i').hidden=!saved.length;
  document.querySelectorAll('[data-fav]').forEach(btn=>{
    const it=shop[btn.dataset.fav]||selected,has=it&&saved.some(x=>key(it)===key(x));
    btn.setAttribute('aria-pressed',String(!!has));
    btn.setAttribute('aria-label',(has?'Unsave ':'Save ')+(it?.title||'charm'));
  });
}
const faver=it=>`<button class="circle fav" data-fav="${it.sku??'current'}" aria-label="Save ${plain(it.title)}">${icon('heart',21)}</button>`;
function card(n){
  const it=shop[n];
  return `<article class="pcard">
   <button class="card-open" data-do="product" data-id="${n}">
    <span class="${tile(it)}">${art(it)}${sold(it)?'<span class="tag">Sold out</span>':n===5?'<span class="tag">Valentine’s</span>':n>=6?'<span class="tag">1 of 1</span>':''}</span>
    <span class="cap"><strong>${it.title}</strong><span>${money(it.price)}</span></span>
   </button>${faver(it)}
   <button class="circle quick" data-do="quick" data-id="${n}" aria-label="Add ${it.title} to bag" ${sold(it)?'disabled':''}>${icon('plus')}</button>
   ${n>=6?`<div class="script">${notes[n]}</div>`:''}
  </article>`
}
function banner(){
  const strip=`<span>Handmade in Egypt</span>${bead(0)}<span>Make it yours</span>${bead(7)}<span>One bead at a time</span>${bead(2)}<span>Better with friends</span>${bead(5)}`;
  return `<div class="strip" aria-label="Handmade in Egypt. Make it yours, one bead at a time. Better with friends."><div aria-hidden="true">${strip.repeat(4)}</div></div>`;
}
function hero(){
  const row=`<div class="hero-actions"><a class="pill" href="#build">Build your charm ${icon('arrow',22)}</a><button class="pill alt" data-do="random">${icon('dice',23)} Surprise me</button></div>`;
  const sub=`<p>Handmade bag &amp; key charms. Pick every bead,<br class="break"> or let us find your match.</p>`;
  const draw=`<svg class="curl" viewBox="0 0 110 60" aria-hidden="true"><path d="M105 52C76 48 54 24 70 21 91 18 70 67 10 13M11 32 8 11 30 10" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
  if(theme==='studio')return `<section class="studiohero"><div class="studio-copy"><div class="kicker">The Oddly Studio &nbsp; / &nbsp; Egypt</div><h1>Build it,<br><em>bead by bead.</em></h1>${sub}${row}</div></section>`;
  if(theme==='soda')return `<section class="sodahero"><div class="sodacopy"><div class="kicker">${icon('star')} Oddly charm club</div><h1>Build it,<br>bead by<br><em>bead.</em>${bead(0)}</h1>${sub}${row}</div><div class="sodapic"><button aria-label="Shop Chaos Cook" data-do="product" data-id="1">${art(shop[1])}</button>${bead(2)}${bead(7)}<a class="seal" href="#quiz">Which<br>Oddly<br>are you?</a></div></section>`;
  return `<section class="hero">
   <div class="hero-inner">
   <button data-do="product" data-id="0" class="hang sky" aria-label="Shop The Late One">${art(shop[0])}</button>
   <button data-do="product" data-id="1" class="hang rose" aria-label="Shop Chaos Cook">${art(shop[1])}</button>
   <div class="hcopy">
    <div class="eyebrow">${bow}</div>
    <h1>Build it,<br><em>bead by <span>bead.${line}</span></em></h1>
    ${sub}${row}
   </div>
   ${bead(3,'lilaflower')+bead(1,'pearly')+bead(4,'candy')+bead(6,'bubble')+bead(7,'vanilla')}
   <span class="spark-one">${sparks}</span><span class="spark-two">${sparks}</span>
   <div class="scrawl">${draw}<span>made by you!</span></div>
   </div>
  </section>`;
}
function friendsPromo(){
  return `<section class="people"><div class="party"><img src="media/bead-night.jpg" alt="Friends making charms around a table full of beads and snacks"></div>
   <div><div class="kicker">${icon('heart',18)} The group order</div><h2>One for each<br> <em>friend.</em></h2>
   <p>Pick the bead that gives your friend away. A padel racket for the one who books the court, a tiny clock for the one who’s still getting ready.</p>
   <p>Design together, share one order and take 10% off four or more charms.</p>
   <a class="pill" href="#friends">Build with friends ${icon('arrow')}</a></div></section>`;
}
function setLap(){
  const band=$('.strip>div');
  if(band)band.style.setProperty('--lap',(band.children[8].getBoundingClientRect().x-band.children[0].getBoundingClientRect().x)+'px');
}
window.addEventListener('resize',setLap);
function home(){
  main.innerHTML=hero()+banner()+`
  <section class="wrap block"><div class="section-title"><h2>Ready-made <em>charms</em>${sparks}</h2><a class="uline" href="#shop">Shop all ${icon('arrow')}</a></div>
  <div class="grid">${order.slice(0,4).map(card).join('')}</div></section>
  <section class="match"><div>${bead(2)}${bead(4)}${bead(3)}${bead(0)}${bead(1)}${bead(5)}<p class="script">seven questions, five possible matches</p><h2>Which Oddly <em>are you?</em></h2><a class="pill" href="#quiz">Take the quiz ${icon('star')}</a></div></section>
  <section class="wrap block"><div class="section-title"><h2>Lucky <em>Oddlys</em>${sparks}</h2><a class="uline" href="#lucky">See all ${icon('arrow')}</a></div><p>One special bead, one numbered card. Once it’s gone, it’s gone.</p>
  <div class="grid three">${[6,7,8].map(card).join('')}</div></section>${friendsPromo()}
  <section class="tease"><div class="script">a little love letter</div><h2>The Valentine’s <em>drop</em></h2><a href="#drop" class="uline">Meet Love, Actually ${icon('arrow')}</a>${bead(0)}${bead(8)}</section>`;
}


function catalog(which){
  const data={
    shop:['All charms','Pick one as it is, or swap the beads and make it yours.',order],
    lucky:['Lucky Oddlys','A one-of-one bead, a numbered card and a little luck. Each bead can only be bought once.',[6,7,8]],
    ready:['Ready-made charms','Pick your personality or take the quiz to let us play matchmaker.',order.slice(0,5)],
    drop:['Valentine’s drop','A love letter in cherry red, pink bows and pearls. For your best friend, your crush, or yourself.',[5]]
  };
  const [title,desc,ids]=data[which];
  main.innerHTML=`<section class="catalog wrap block">
   <div class="center">${bow}<h1>${title}</h1><p>${desc}</p></div>
   <div class="filters">${Object.keys(data).map(k=>`<a href="#${k}" class="${which===k?'chosen':''}">${k==='ready'?'Ready-made':data[k][0]}</a>`).join('')}</div>
   ${which==='drop'?productBody(shop[5],'Limited edition',false):`<div class="grid ${which==='lucky'?'three':''}">${ids.map(card).join('')}</div>`}
   </section>`;
  if(which==='drop')selected=shop[5];
}
function productBody(it,kicker,dialog=true,extra=''){
  const isLucky=!!luckyIDs(it).length;
  return `<section class="product">
   <div class="productart"><div class="${tile(it)}">${art(it)}<img class="keepsake" alt="${plain(it.title)} meaning card" src="media/cards/${it.sku}.jpg" hidden></div>${faver(it)}
   <button class="card-toggle" data-do="flip">See the card</button></div>
   <div class="productcopy">
   <div class="kicker">${kicker||(isLucky?'One of one':'Ready-made charm')}</div>
   <h2 ${dialog?'id="pop-title"':''}>${plain(it.title).replace('No. ','No.&nbsp;')}</h2>
   <p class="script">${notes[it.sku]||'A little piece of you.'}</p>
   <div class="price">${money(it.price)}<a href="media/cards/${it.sku}.jpg" download="Oddly-${plain(it.title)}.jpg" class="save-card" data-card="${it.sku}">Download card ↓</a></div>
   <details class="recipe"><summary>What’s on it? ${icon('plus',17)}</summary>
   <p>${plain(B.describe(it.design))}</p><small>${isLucky?'Includes a numbered lucky card.':'Hand-strung to order. Ribbon and finishing details may vary. The builder shows the bead layout.'}</small></details>
   <div class="buyrow"><button class="pill" data-do="pick" ${sold(it)?'disabled':''}>${sold(it)?'Sold out':'Add to bag '+icon('bag')}</button><button class="circle" aria-label="Share this charm" data-do="share">${icon('share')}</button></div>
   <div class="inline"><button class="uline" data-do="tweak">Customise it ${icon('arrow',17)}</button>${extra}</div>
   </div></section>`;
}
function product(n,kind=''){
  if(typeof kind!=='string')kind='';
  selected=shop[n];
  const again=kind?`<button class="uline" data-do="random">Roll again ${icon('dice',18)}</button>`:'';
  overlay(productBody(selected,kind?'You didn’t choose, it chose you.':'',true,again),'wide');
  numbers();
}
function favorite(it,onlySave=false){
  const i=saved.findIndex(x=>key(x)===key(it));
  if(i>=0&&onlySave){toast('Already in your saved charms');return}
  if(i<0)saved.push({...it,qty:1});else saved.splice(i,1);
  put('saved',saved);numbers();
  if(!popup.open)toast(i<0?'Saved for later':'Removed from saved charms');
}
function showSaved(){
  overlay(`<h2 id="pop-title">Saved charms</h2>${saved.length?saved.map((it,i)=>`<div class="item">
    <div class="${tile(it)}">${art(it)}</div><div><h3>${plain(it.title)}</h3><small>${money(it.price)}</small>
    <div class="inline"><button data-do="edit-save" data-id="${i}">Edit</button><button data-do="move" data-id="${i}" ${sold(it)?'disabled':''}>${sold(it)?'Sold out':'Add to bag'}</button><button data-do="forget" data-id="${i}">Remove</button></div></div></div>`).join(''):empty('Tap a heart to save a charm here.') }`,'drawer');
}
const empty=title=>`<div class="center blank">${bead(0)}<p>${title}</p><a href="#shop" class="pill">Shop charms ${icon('arrow')}</a><a href="#build" class="uline">Build a charm</a></div>`;
function add(it){
  const same=bag.find(x=>key(x)===key(it));
  if(sold(it))return fail('That lucky bead has sold. Pick another bead to continue.');
  if(luckyIDs(it).some(id=>bag.some(x=>luckyIDs(x).includes(id))))return fail('This one-of-one bead is already in your bag.');
  if(same&&same.qty>=99)return fail('Your bag already has 99 of these.');
  if(same)same.qty++;else bag.push({...it,qty:1});
  put('bag',bag);numbers();showBag();
}
function totals(items){
  const count=items.reduce((n,i)=>n+i.qty,0);
  const sub=items.reduce((n,i)=>n+i.price*i.qty,0);
  const off=count>=4?Math.round(sub/10):0;
  return `<div class="totals">
  <div>Subtotal (${count})<span>${money(sub)}</span></div>
  ${off?`<div>10% group discount <span>−${money(off)}</span></div>`:'<small>Add '+(4-count)+' more '+(count===3?'charm':'charms')+' to get 10% off.</small>'}
  <div class="grand">Total <span>${money(sub-off)}</span></div></div>`;
}
function showBag(){
  overlay(`<h2 id="pop-title">Your bag</h2>${bag.length?bag.map((it,i)=>`<div class="item">
   <div class="${tile(it)}">${art(it)}</div>
   <div><h3>${plain(it.title)}</h3><small>${sold(it)?'Sold out':money(it.price*it.qty)}</small>
   <div class="inline">
    <div class="quantity"><button aria-label="Decrease quantity" data-do="minus" data-id="${i}" ${it.qty===1?'disabled':''}>${icon('minus',15)}</button>${it.qty}<button aria-label="Increase quantity" data-do="plus" data-id="${i}" ${it.qty>=99||luckyIDs(it).length?'disabled':''}>${icon('plus',15)}</button></div>
    <button data-do="edit-item" data-id="${i}">Edit</button><button data-do="remove" data-id="${i}">Remove</button>
   </div><button class="group-add" data-do="join" data-id="${i}">${icon('plus',15)} Move to group order</button>
   </div></div>`).join('')+totals(bag)+`<button class="pill full" data-do="checkout" ${bag.some(sold)?'disabled':''}>Checkout ${icon('arrow')}</button>
   <div class="center more"><a class="uline" href="#shop">Keep shopping</a> <a class="uline" href="#friends">Group order</a></div>`:empty('Your bag is waiting for a little charm.')}`,'drawer');
}
function modify(it){
  put('draft',it.design);go('build');
}
function mountBuilder(){
  const initial=get('draft',null);
  teardown=B.mount(main,initial,{
    unavailable,toast,
    add:d=>{
      const it=custom(d);
      if(editing>=0&&bag[editing]){
        if(sold(it)||luckyIDs(it).some(id=>bag.some((b,i)=>i!==editing&&luckyIDs(b).includes(id))))return fail('That lucky bead is no longer available.');
        bag[editing]={...it,qty:luckyIDs(it).length?1:bag[editing].qty};
        editing=-1;updateBag();return;
      }
      add(it)
    },
    save:d=>favorite(custom(d),true),
    change:d=>put('draft',d),
    share:d=>share(custom(d))
  });
}
const base=()=>location.href.split('#')[0];
async function copyField(){
  const field=$('#sharefield');
  field.select();
  try{await navigator.clipboard.writeText(field.value)}catch{try{if(!document.execCommand('copy'))return}catch{return}}
  $('#copybtn').textContent='Copied!';
}
function share(it){
  const code=it.sku!==undefined?'piece/'+it.sku:'design/'+btoa(JSON.stringify(it.design));
  showLink(base()+'#'+code,'Share your charm',location.protocol==='file:'?'This preview link works on this computer. To send a design to another device, use the shared shop.':'Anyone who can open this shop can see your design.');
}
function showLink(link,title,desc){
  overlay(`<h2 id="pop-title">${title}</h2><p>${desc}</p><input class="input" aria-label="Share link" id="sharefield" readonly value="${plain(link)}"><button class="pill" id="copybtn" data-do="copy">Copy link ${icon('share')}</button>`,'smallpop');
}
const quiz=[
 ['It’s 9 pm and plans just changed. You…',['Panic a little',4],['Go with it',3],['Already have a backup',2]],
 ['Your bag right now?',['Perfectly organised',3],['A black hole',4],['Somewhere in between',0]],
 ['Pick a snack for a long day.',['Something sweet',2],['Something salty',1],['Whatever’s closest',0]],
 ['When do you show up?',['Early, with snacks',1],['Right on time',3],['Fashionably late',0]],
 ['A friend asks a favour. You…',['Say yes immediately',1],['Think it through',3],['Forget to hit send',4]],
 ['Pick a weekend.',['A big party',2],['A quiet night in',3],['A random adventure',4]],
 ['My friends say I’m the one who…',['Is “five minutes away”',0],['Feeds everyone',1],['Steals the show',2],['Starts chaos quietly',3],['Loses everything',4]]
];
function drawQuiz(){
  const i=questions.length;
  let result='';
  if(i===quiz.length){
    let scores=Array(5).fill(0);
    questions.forEach((id,j)=>scores[id]+=j===6?2.5:1);
    let n=scores.indexOf(Math.max(...scores));selected=shop[n];
    result=productBody(selected,'Your Oddly match',false,`<button class="uline" data-do="retake">Retake quiz</button>`);
  }
  main.innerHTML=`<section class="quizpage">${result||`<div class="qpanel"><div class="kicker">Which Oddly are you? &nbsp; ${i+1} / 7</div>
  <div class="progress" aria-hidden="true">${quiz.map((q,j)=>bead([0,2,8,1,7,4,3][j],j<=i?'on':'')).join('')}</div>
  <h1>${quiz[i][0]}</h1><div class="opts">${quiz[i].slice(1).map(([ans,id])=>`<button data-do="answer" data-id="${id}">${ans} ${icon('arrow',18)}</button>`).join('')}</div>
  <div class="inline">${i?'<button data-do="back">← Back</button>':'<a href="#home">← Home</a>'}<button data-do="random">${icon('dice',18)} Surprise me</button></div></div>`}</section>`;
  numbers();main.focus({preventScroll:true});
}
function fail(msg){
  if(popup.open){
    let err=$('#pop-error');
    if(!err){err=document.createElement('p');err.id='pop-error';err.setAttribute('role','alert');popup.querySelector('.pop-in').appendChild(err)}
    err.textContent=msg;err.scrollIntoView({block:'nearest'});
  }else toast(msg);
}


async function api(path,method='GET',body){
  const response=await fetch('/api/'+path,{method,headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'Couldn’t load the shop. Please try again.');
  return data;
}
async function status(){
  if(!location.protocol.startsWith('http'))return;
  try{
    const data=await api('status');
    if(Array.isArray(data.unavailable)){isServer=true;unavailable=data.unavailable}
  }catch{}
}
const localID=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
function setRoom(g){
  group=g;put(groupKey,g?.closed?null:g?.id);if(!isServer&&g)put('g.'+g.id,g);
}
async function room(id=get(groupKey,null)){
  if(!id)return null;
  if(!/^[a-f0-9]{32}$/.test(id))throw Error('Please check your group link.');
  const g=isServer?await api('groups/'+id):get('g.'+id,null);
  if(!g)throw Error('Group unavailable. In the file preview, groups only work in this browser.');
  return g;
}
async function startRoom(){
  const g=isServer?await api('groups','POST',{}):{id:localID(),entries:[]};
  setRoom(g);
}
function groupUI(){
  if(!group||group.closed){
    main.innerHTML=`<section class="people friends">
    <div class="party"><img src="media/bead-night.jpg" alt="A table of beads, ribbons and snacks at a charm-making party"></div>
    <div>${bow}<h1>Made with <em>friends.</em></h1><p>One charm each, one order together. Get 10% off when you pick four or more.</p>
    <ol><li>Start a group and share your invite link.</li><li>Choose or build your own charm. Move it from your bag to the group with your name.</li><li>Check out together with one delivery address.</li></ol>
    ${group?.closed?'<p>This group has checked out.</p>':''}<button class="pill" data-do="create">Start a group ${icon('arrow')}</button>
    ${isServer?'':'<small>File preview · Try a group on this browser, or run the included server to invite others.</small>'}</div></section>`;
    return;
  }
  main.innerHTML=`<div class="group wrap block"><div class="center"><div class="kicker">With friends</div><h1>Our <em>charms.</em></h1>
   <p>Four or more charms get 10% off. One friend checks out for everyone.</p>
   <div class="inline"><button class="pill" data-do="invite">Invite friends ${icon('share')}</button><button class="pill alt" data-do="bag">Add from bag ${icon('bag')}</button></div></div>
   <div class="groupbody">${group.entries.length?group.entries.map((e,i)=>`<div class="item"><div class="${tile(e.item)}">${art(e.item)}</div>
   <div><div class="kicker">${plain(e.name)}</div><h3>${plain(e.item.title)}</h3><small>${e.item.qty} × ${money(e.item.price)}</small>
   <div class="inline"><button data-do="duplicate" data-id="${i}">Make one like this</button><button data-do="removegroup" data-id="${i}">Remove</button></div></div></div>`).join('')+totals(group.entries.map(e=>e.item))+`<button class="pill full" data-do="groupcheckout">Group checkout ${icon('arrow')}</button>`:'<p class="group-empty">No charms yet. Add a charm to your bag, then choose “Move to group order”.</p>'}
   <div class="inline"><a class="uline" href="#build">Build a charm</a><a class="uline" href="#shop">Shop ready-made</a></div>
   <div class="inline endgroup"><button data-do="refresh">Refresh</button><button data-do="leave">Leave group</button></div></div></div>`;
}
async function friends(gid){
  try{
    const g=await room(gid||undefined);
    if(activeRoute!=='friends')return;
    setRoom(g);
  }catch(e){setRoom(null);toast(e.message)}
  groupUI();
  if(group&&!group.closed){
    const roomId=group.id;
    groupTimer=setInterval(async()=>{
      if(document.hidden||popup.open||group?.id!==roomId)return;
      try{const fresh=await room(roomId);
        if(!popup.open&&activeRoute==='friends'&&group?.id===roomId&&JSON.stringify(fresh)!==JSON.stringify(group)){
          setRoom(fresh);groupUI();
        }
      }catch{}
    },3500);
  }
}
function join(i){
  overlay(`<h2 id="pop-title">Who’s it for?</h2><p>Move ${bag[i].qty} × ${plain(bag[i].title)} into ${get(groupKey,null)?'your':'a new'} group order. Everyone in the group can see this name.</p>
  <form id="joinform" data-id="${i}"><label>First name or nickname<input class="input" name="name" placeholder="Your name" maxlength="45" required></label><button class="pill">Move to group ${icon('arrow')}</button></form>`,'smallpop');
}
async function sendItem(i,name){
  let g=await room();
  if(!g||g.closed){await startRoom();g=group}
  const it=bag[i];
  if(!it||sold(it))throw Error('Please check your bag and try again.');
  if(!name.trim())throw Error('Please enter your name.');
  if(isServer)g=await api('groups/'+g.id,'POST',{name,item:it});
  else{
    if(g.entries.some(e=>luckyIDs(it).some(b=>luckyIDs(e.item).includes(b))))throw Error('That one-off bead is in the group already.');
    g.entries.push({id:localID(),name,item:it});
  }
  setRoom(g);bag.splice(i,1);put('bag',bag);numbers();go('friends');
}
function checkout(together){
  const items=together?group.entries.map(e=>({...e.item,owner:e.name})):bag;
  pendingOrder={items,groupId:together?group.id:undefined,groupEntryIds:together?group.entries.map(e=>e.id):undefined};
  overlay(`<h2 id="pop-title">${together?'Group checkout':'Checkout'}</h2>
  <p class="demo">Test order only. Use sample details. No payment or delivery will be made.</p>
  <form id="checkout">
   <label>Full name<input name="name" class="input" maxlength="120" required></label>
   <label>Phone number<input name="phone" type="tel" class="input" maxlength="40" required></label>
   <label>City in Egypt<input name="city" class="input" maxlength="120" required></label>
   <label>Delivery address<input name="address" class="input" maxlength="500" required></label>
   <label>Gift or delivery note (optional)<textarea name="notes" rows="2" class="input" maxlength="1000"></textarea></label>
   <details class="recipe"><summary>Review charms ${icon('plus',17)}</summary>${items.map(it=>`<p><b>${it.owner?plain(it.owner)+' · ':''}${plain(it.title)} × ${it.qty}</b><br>${plain(B.describe(it.design))}</p>`).join('')}</details>${totals(items)}
   <button class="pill full">Place test order ${icon('arrow')}</button>
  </form>`,'drawer');
}
async function placeOrder(customer){
  const order=pendingOrder;
  if(!['name','address','city'].every(k=>customer[k].trim()))throw Error('Please fill in your delivery details.');
  if((customer.phone.match(/\p{Nd}/gu)||[]).length<7)throw Error('Please enter a valid phone number.');
  let receipt;
  if(isServer){
    try{receipt=await api('orders','POST',{...order,customer})}
    catch(e){await status();throw e}
    await status();
  }else{
    const ids=order.items.flatMap(luckyIDs);
    unavailable=get('sold',[]);
    if(ids.some(b=>unavailable.includes(b)))throw Error('A lucky bead has sold. Choose a different one.');
    if(order.groupId){
      const g=await room(order.groupId);
      if(g.closed||g.entries.length!==order.groupEntryIds.length||g.entries.some(e=>!order.groupEntryIds.includes(e.id)))throw Error('The group changed. Review the order again.');
      setRoom({...g,closed:true});
    }
    unavailable.push(...ids);put('sold',unavailable);
    const subtotal=order.items.reduce((n,i)=>n+i.qty*i.price,0);
    receipt={id:'OD-'+localID().slice(0,10).toUpperCase(),total:subtotal-(order.items.reduce((n,i)=>n+i.qty,0)>=4?Math.round(subtotal/10):0)};
    put('lastOrder',{...receipt,items:order.items});
  }
  if(order.groupId)setRoom(null);
  else {bag=[];put('bag',[])}
  close();numbers();route();
  overlay(`<div class="center">${bead(0)}<h2 id="pop-title">Test order saved.</h2>
  <p>${receipt.id} · ${money(receipt.total)}</p>
  <p>Your preview order was saved ${isServer?'on the shop server':'in this browser'}. No payment was taken.</p>
  <button class="pill" data-do="receipt">Download order details</button>
  <div><a class="uline" href="#home">Back to Oddly</a></div></div>`,'smallpop');
  pendingOrder={items:order.items,...receipt};
}
function downloadReceipt(){
  const t=pendingOrder;
  const text='Oddly · Test order '+t.id+'\n\n'+t.items.map(i=>[i.owner||'',i.qty+' × '+i.title+' · '+money(i.price*i.qty),B.describe(i.design),...luckyIDs(i).map(k=>B.beads[k].name+' · '+B.beads[k].note)].filter(Boolean).join('\n')).join('\n\n')+'\n\nTotal after discounts  '+money(t.total)+'\nNo payment or delivery.';
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download='Oddly-'+t.id+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
document.addEventListener('submit',async ev=>{
  if(!['joinform','checkout'].includes(ev.target.id))return;
  ev.preventDefault();
  const form=ev.target, data=Object.fromEntries(new FormData(form));
  const btn=form.querySelector('button');btn.disabled=true;
  try{if(form.id==='joinform')await sendItem(+form.dataset.id,data.name);else await placeOrder(data)}
  catch(e){fail(e.message)}finally{btn.disabled=false}
});
function help(){
  const faq=[
    ['How do I build a charm?','Choose your clasp. Tap or drag beads onto a strand, or pick a ready-made strand to start. Add up to four strands with ten beads each. Your price updates as you go.'],
    ['What makes a Lucky Oddly special?','The numbered bead comes with its own meaning card. Only one charm can include it. Adding it to a bag does not reserve it.'],
    ['Can we order as friends?','Start a group in With friends. Share the link, then each friend moves their design from their bag to the group. One person checks out. Four or more charms get 10% off.'],
    ['How should I care for it?','Clip the clasp to a sturdy loop. Keep your charm away from water and perfume, wipe it with a soft cloth and never use the beads as a handle.'],
    ['Can I place a real order?','This is a shop preview. You can assemble a charm and save a test order. Payments and shipping are not active.']
  ];
  overlay(`<h2 id="pop-title">A little help</h2>${faq.map(([q,a])=>`<details class="recipe"><summary>${q}${icon('plus',17)}</summary><p>${a}</p></details>`).join('')}`,'drawer')
}
function menu(){
  overlay(`<div class="brand" id="pop-title" aria-label="Menu">${mark}</div><div class="menulist">
   <a href="#build">Build a charm</a><a href="#shop">Shop all</a><a href="#lucky">Lucky Oddlys</a><a href="#drop">Valentine’s drop</a><a href="#friends">With friends</a><a href="#quiz">Take the quiz</a><button data-do="random">Surprise me ${icon('dice')}</button><button data-do="help">FAQs &amp; care</button></div>`,'drawer');
}


function go(hash){
  close();
  if(location.hash==='#'+hash)route();
  else location.hash=hash;
}
function route(){
  close();teardown?.();teardown=null;clearInterval(groupTimer);
  const [path,...args]=location.hash.slice(1).split('/');
  const arg=args.join('/')||undefined;
  activeRoute=path||'home';
  if(activeRoute!=='build')editing=-1;
  main.innerHTML='';
  switch(path){
    case 'shop':case 'lucky':case 'ready':case 'drop':catalog(path);break;
    case 'friends':friends(arg);break;
    case 'quiz':questions=[];drawQuiz();break;
    case 'build':mountBuilder();break;
    case 'piece':home();if(/^[0-8]$/.test(arg))product(+arg);break;
    case 'design':{
      try{
        const d=JSON.parse(atob(arg));
        if(!B.valid(d))throw Error();
        put('draft',d);history.replaceState(null,'','#build');activeRoute='build';mountBuilder()
      }catch{home();toast('This design link is incomplete.')}
      break;
    }
    default:home()
  }
  numbers();window.scrollTo(0,0);document.fonts.ready.then(setLap);
}
const actions={
  menu,help,
  flip(i,b){
    const card=b.closest('.productart').querySelector('.keepsake');
    card.hidden=!card.hidden;
    b.textContent=card.hidden?'See the card':'See the charm';
  },
  bag:showBag,saved:showSaved,dismiss:close,product,copy:copyField,receipt:downloadReceipt,
  random(){let x=Math.floor(Math.random()*5);if(popup.open&&+selected?.sku===x)x=(x+1)%5;product(x,'surprise')},
  pick(){add(selected)},quick(i){add(shop[i])},tweak(){editing=-1;modify(selected)},share(){share(selected)},
  move(i){add(saved[i])},forget(i){favorite(saved[i]);showSaved()},
  'edit-save'(i){editing=-1;modify(saved[i])},'edit-item'(i){editing=i;modify(bag[i])},
  answer(id){questions.push(id);drawQuiz()},
  back(){questions.pop();drawQuiz()},retake(){questions=[];drawQuiz()},
  plus(i){if(!luckyIDs(bag[i]).length&&bag[i].qty<99)bag[i].qty++;updateBag()},
  minus(i){if(bag[i].qty>1)bag[i].qty--;updateBag()},
  remove(i){bag.splice(i,1);if(editing===i)editing=-1;else if(editing>i)editing--;updateBag()},
  create:async()=>{await startRoom();go('friends')},join,
  checkout(){checkout(false)},groupcheckout(){checkout(true)},
  invite(){showLink(base()+'#friends/'+group.id,'Invite friends',!isServer?'This group is saved in this browser. Use the included server to invite friends on other devices.':'Anyone with the link can see and change your group’s charms and check out. '+(['localhost','127.0.0.1'].includes(location.hostname)?'This local link works in another browser on this computer.':''))},
  refresh(){go('friends')},leave(){setRoom(null);go('friends')},
  duplicate(i){editing=-1;modify(group.entries[i].item)},
  removegroup(i){
    const entry=group.entries[i];
    overlay(`<h2 id="pop-title">Remove this charm?</h2><p>${plain(entry.name)}’s ${plain(entry.item.title)} will leave the group order.</p><button class="pill" data-do="confirm" data-entry="${plain(entry.id)}">Remove charm</button>`,'smallpop')
  },
  async confirm(i,el){
    const id=el.dataset.entry;
    if(isServer)setRoom(await api('groups/'+group.id+'/'+id,'DELETE'));
    else{const g=await room();g.entries=g.entries.filter(e=>e.id!==id);setRoom(g)}
    close();groupUI();
  }
};
function updateBag(){put('bag',bag);numbers();showBag()}
document.addEventListener('click',async ev=>{
  const menu=$('details.menu');
  const link=ev.target.closest('a');
  if(link?.classList.contains('save-card')&&window.oddlyCards){
    link.href=window.oddlyCards[link.dataset.card];return;
  }
  if(!ev.target.closest('.menu')||link)menu.open=false;
  if(link&&link.hash&&link.hash!=='#main'&&!ev.ctrlKey&&!ev.metaKey){
    ev.preventDefault();go(link.hash.slice(1));return;
  }
  const b=ev.target.closest('button[data-do],button[data-fav]');
  if(!b||b.disabled)return;
  if(b.closest('.product')){
    const ref=b.closest('.product').querySelector('[data-fav]').dataset.fav;
    if(shop[ref])selected=shop[ref];
  }
  if(b.hasAttribute('data-fav'))return favorite(shop[b.dataset.fav]||selected);
  const action=actions[b.dataset.do];
  if(!action)return;
  b.disabled=true;
  try{await action(Number(b.dataset.id),b)}catch(e){fail(e.message)}
  finally{b.disabled=false}
});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')$('.menu').open=false});
async function runStore(){
  header();await status();route();
  window.addEventListener('hashchange',route);
}
runStore();
})();
