/* Peaches Site Pup. Pixel art pups by Jen Zeigler. */
(function () {
'use strict';
var cfg = window.PeachesPup || {};
var STYLES={"solid": {"f": {"sit": ["", "", "", "", ".............kkkkkkkkkk..........", "...........kkhhhhhhhhhhkk........", "........kkkkhhhhhhhhhhhhkkkk.....", ".......kdddkggggggggggggkdddk....", ".......kdddkggggggggggggkdddk....", ".......kdddkgkwggggggwkgkdddk....", ".......kddkggekggggggkeggkddk....", ".......kddkgcchhhhhhhhccgkddk....", "........kkkgghhhnnnnhhhggkkk.....", ".........kggghhhhkkhhhhgggk......", "..........kkgghkhhhhkhggkk.......", "...........kkrrrrrrrrrrkk........", ".........kgggggggwwgggggggk......", "........kggggggwwwwwwggggggk.....", "........kgggggggwwwwgggggggk.....", "........kgggkgggkggkgggkgggk.....", ".......kgggkkhhhkkkkhhhkkgggk....", ".......kkkkk.kkkkkkkkkk.kkkkk...."], "blink": ["", "", "", "", ".............kkkkkkkkkk..........", "...........kkhhhhhhhhhhkk........", "........kkkkhhhhhhhhhhhhkkkk.....", ".......kdddkggggggggggggkdddk....", ".......kdddkggggggggggggkdddk....", ".......kdddkggggggggggggkdddk....", ".......kddkggkkggggggkkggkddk....", ".......kddkgcchhhhhhhhccgkddk....", "........kkkgghhhnnnnhhhggkkk.....", ".........kggghhhhkkhhhhgggk......", "..........kkgghkhhhhkhggkk.......", "...........kkrrrrrrrrrrkk........", ".........kgggggggwwgggggggk......", "........kggggggwwwwwwggggggk.....", "........kgggggggwwwwgggggggk.....", "........kgggkgggkggkgggkgggk.....", ".......kgggkkhhhkkkkhhhkkgggk....", ".......kkkkk.kkkkkkkkkk.kkkkk...."], "happy": ["", "", "", "", ".............kkkkkkkkkk..........", "...........kkhhhhhhhhhhkk........", "........kkkkhhhhhhhhhhhhkkkk.....", ".......kdddkggggggggggggkdddk....", ".......kdddkggggggggggggkdddk....", ".......kdddkgkwggggggwkgkdddk....", ".......kddkggekggggggkeggkddk....", ".......kddkgcchhhhhhhhccgkddk....", "........kkkgghhhnnnnhhhggkkk.....", ".........kggghhhhkkhhhhgggk......", "..........kkgghkppppkhggkk.......", "...........kkrrrrrrrrrrkk........", ".........kgggggggwwgggggggk......", "........kggggggwwwwwwggggggk.....", "........kgggggggwwwwgggggggk.....", "........kgggkgggkggkgggkgggk.....", ".......kgggkkhhhkkkkhhhkkgggk....", ".......kkkkk.kkkkkkkkkk.kkkkk...."], "bed": ["....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "....................................", ".............kkkkkk.................", ".........kkkkhhhhhhkkkkkkkk.........", ".......kkhhhhhhhhhhhhhkddhhkk.......", "......kggggggggggggggkdddggggk......", "......kgggggggggggggkkddggggggk.....", "....kkggggggggggggggkgkgggkkggkk....", "..kkmmkgggggggggggggkgggggcgggnmkk..", ".kmmmkkggggggggggggggkgggggggknmmmk.", ".kmmkikkkdddddddddddwwkkgggkkiikmmk.", ".kmmkiikkkkkkddddddkkkkikkkiiiikmmk.", ".kmmmkkkkiiiikkkkkkiiiiiiiikkkkmmmk.", "..kkmmmmmkkkkkkkkkkkkkkkkkkmmmmmkk..", "....kkkkMMMMMMMMMMMMMMMMMMMMkkkk....", "........kkkkkkkMMMMMMkkkkkkk........", "...............kkkkkk..............."]}, "nap": 20000, "quirk": "tilt", "zsize": 22, "tap": ["Hi friend!", "Boop!", "Woof!", "Pets please"], "thanks": ["Thank you!!", "Best treat ever", "More please?", "Yum yum yum"], "snore": ["Five more minutes", "*snore*"]}, "patched": {"f": {"sit": ["", "", "", "", ".............kkkkkkkkkk..........", "...........kkVVVVVWhhhhkk........", "........kkkkVVVVVVWhhhhhkkkk.....", ".......kdddkWWWWWWWgggggkdddk....", ".......kdddkWWWWWWggggggkdddk....", ".......kdddkWeeWWWgggwegkdddk....", ".......kddkWWkkWWWgggkkggkddk....", ".......kddkWccVVVVVVVVccgkddk....", "........kkkWWVVVnnnnVVVggkkk.....", ".........kWWWVVsVkkVsVVgggk......", "..........kkWWVksVVskVWgkk.......", "...........kklrqrlrqrlrkk........", ".........kgggggwwwwwwgggggk......", "........kgggggwwwwwwwwgggggk.....", "........kggggggwwwwwwggggggk.....", "........kgggkgggkggkgggkgggk.....", ".......kgggkkhhhkkkkhhhkkgggk....", ".......kkkkk.kkkkkkkkkk.kkkkk...."], "blink": ["", "", "", "", ".............kkkkkkkkkk..........", "...........kkVVVVVWhhhhkk........", "........kkkkVVVVVVWhhhhhkkkk.....", ".......kdddkWWWWWWWgggggkdddk....", ".......kdddkWWWWWWggggggkdddk....", ".......kdddkWWWWWWggggggkdddk....", ".......kddkWWkkWWWgggkkggkddk....", ".......kddkWccVVVVVVVVccgkddk....", "........kkkWWVVVnnnnVVVggkkk.....", ".........kWWWVVsVkkVsVVgggk......", "..........kkWWVksVVskVWgkk.......", "...........kklrqrlrqrlrkk........", ".........kgggggwwwwwwgggggk......", "........kgggggwwwwwwwwgggggk.....", "........kggggggwwwwwwggggggk.....", "........kgggkgggkggkgggkgggk.....", ".......kgggkkhhhkkkkhhhkkgggk....", ".......kkkkk.kkkkkkkkkk.kkkkk...."], "side": ["", "", "", "", ".............kkkkkkkkkk..........", "...........kkVVVVVWhhhhkk........", "........kkkkVVVVVVWhhhhhkkkk.....", ".......kdddkWWWWWWWgggggkdddk....", ".......kdddkWWWWWWggggggkdddk....", ".......kdddkWkkWWWgggkkgkdddk....", ".......kddkWWWeWWWggggeggkddk....", ".......kddkWccVVVVVVVVccgkddk....", "........kkkWWVVVnnnnVVVggkkk.....", ".........kWWWVVsVkkVsVVgggk......", "..........kkWWVksVVskVWgkk.......", "...........kklrqrlrqrlrkk........", ".........kgggggwwwwwwgggggk......", "........kgggggwwwwwwwwgggggk.....", "........kggggggwwwwwwggggggk.....", "........kgggkgggkggkgggkgggk.....", ".......kgggkkhhhkkkkhhhkkgggk....", ".......kkkkk.kkkkkkkkkk.kkkkk...."], "happy": ["", "", "", "", ".............kkkkkkkkkk..........", "...........kkVVVVVWhhhhkk........", "........kkkkVVVVVVWhhhhhkkkk.....", ".......kdddkWWWWWWWgggggkdddk....", ".......kdddkWWWWWWggggggkdddk....", ".......kdddkWeeWWWgggwegkdddk....", ".......kddkWWkkWWWgggkkggkddk....", ".......kddkWccVVVVVVVVccgkddk....", "........kkkWWVVVnnnnVVVggkkk.....", ".........kWWWVVsVkkVsVVgggk......", "..........kkWWVkppppkVWgkk.......", "...........kklrqrppqrlrkk........", ".........kgggggwwwwwwgggggk......", "........kgggggwwwwwwwwgggggk.....", "........kggggggwwwwwwggggggk.....", "........kgggkgggkggkgggkgggk.....", ".......kgggkkhhhkkkkhhhkkgggk....", ".......kkkkk.kkkkkkkkkk.kkkkk...."], "bed": ["....................................", "....................................", "....................................", "....................................", "....................................", "....................................", "....................................", ".............kkkkkk.................", ".........kkkkhhhhhhkkkkkkkk.........", ".......kkhhhhhhhhhhhhWkddWWkk.......", "......kggggggggggggggkdddWWWWk......", "......kgggggggggggggkkddWWWWWWk.....", "....kkggggggggggggggkWkWWWkkWWkk....", "..kkmmkgggggggggggggkWWWWWcWWWnmkk..", ".kmmmkkggggggggggggggkWWWWWWWknmmmk.", ".kmmkikkkdddddddddddwwkkWWWkkiikmmk.", ".kmmkiikkkkkkddddddkkkkikkkiiiikmmk.", ".kmmmkkkkiiiikkkkkkiiiiiiiikkkkmmmk.", "..kkmmmmmkkkkkkkkkkkkkkkkkkmmmmmkk..", "....kkkkMMMMMMMMMMMMMMMMMMMMkkkk....", "........kkkkkkkMMMMMMkkkkkkk........", "...............kkkkkk..............."]}, "nap": 12000, "quirk": "side", "zsize": 28, "tap": ["Hi cutie", "Excuse me?", "Rub my belly", "Is it nap time?"], "thanks": ["About time", "Thank you, darling", "Mine!", "Now I nap"], "snore": ["*SNORE*", "Do not disturb", "Zzz..."]}};
var DEFAULT_DOGS=[{name:'Peaches',style:'solid',size:'big',coat:'#6f7986',eye:'#d39a45',collar:'#d33a3f',bed:'#c9474b'},{name:'Luna',style:'patched',size:'small',coat:'#7b6354',eye:'#3a2618',collar:'#f5c518',bed:'#8a55ad'}];
function rgb(h){h=String(h||'').replace('#','');if(!/^[0-9a-f]{6}$/i.test(h))h='777777';return [0,2,4].map(function(i){return parseInt(h.substr(i,2),16)})}
function mix(h,t,a){var c=rgb(h),d=rgb(t);return '#'+c.map(function(v,i){var n=Math.round(v+(d[i]-v)*a);return ('0'+n.toString(16)).slice(-2)}).join('')}
function palette(dog){var c=dog.coat,b=dog.bed;return {k:mix(c,'#000000',0.62),g:c,h:mix(c,'#ffffff',0.18),d:mix(c,'#000000',0.26),w:'#f4f1ec',W:'#f6f3ee',V:'#ffffff',s:'#c9c3bb',n:'#1a1a1c',e:dog.eye,r:dog.collar,l:'#6b3f12',q:mix(c,'#000000',0.6),p:'#ee8fa0',c:'#d98c9a',m:b,M:mix(b,'#000000',0.2),i:'#efe2d0'}}
function makeDef(dog){var st=STYLES[dog.style]||STYLES.solid;var d=Object.assign({},st);d.name=dog.name||'Pup';d.pal=palette(dog);d.w=dog.size==='small'?150:180;return d}
var FX={k:'#2a2e35',b:'#e9c98f',r:'#d33a3f'};
var BONE=[".kk....kk.","kbbkkkkbbk",".kbbbbbbk.","kbbkkkkbbk",".kk....kk."];
var HEART=[".kk.kk.","krrkrrk","krrrrrk",".krrrk.","..krk..","...k..."];
var ZZZ='\ud83d\udca4';
function paint(cv,rows,pal){var x=cv.getContext('2d');x.clearRect(0,0,cv.width,cv.height);rows.forEach(function(r,y){for(var i=0;i<r.length;i++){var c=pal[r[i]];if(c){x.fillStyle=c;x.fillRect(i,y,1,1)}}})}
function sprite(rows,scale){var c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;c.style.width=c.width*scale+'px';c.className='pp-fx';paint(c,rows,FX);return c}
function el(tag,attrs){var e=document.createElement(tag);for(var k in attrs)e.setAttribute(k,attrs[k]);return e}
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
function rand(a){return a[Math.floor(Math.random()*a.length)]}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}
var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var active=performance.now();

function say(anchor,t){var b=el('div',{'class':'pp-bubble'});b.textContent=t;document.body.appendChild(b);var r=anchor.getBoundingClientRect();b.style.left=Math.min(innerWidth-b.offsetWidth-8,Math.max(8,r.left+r.width/2-b.offsetWidth/2))+'px';b.style.top=(r.top-36)+'px';setTimeout(function(){b.remove()},1800)}
function hearts(anchor,n){var r=anchor.getBoundingClientRect();for(var i=0;i<n;i++)setTimeout(function(){var h=sprite(HEART,4);h.classList.add('pp-float');h.style.left=(r.left+r.width*(0.3+Math.random()*0.4))+'px';h.style.top=(r.top+6)+'px';document.body.appendChild(h);setTimeout(function(){h.remove()},1300)},i*180)}

function Pet(id,def,left,hasFriend){
  var me=this;this.def=def;
  var btn=el('button',{'class':'pp-pet pp-'+id,type:'button','aria-label':def.name+' the dog. Tap to say hi.'});
  btn.style.left=left+'px';btn.style.setProperty('--w',def.w+'px');
  var cv=el('canvas',{width:36,height:22}),hv=el('canvas',{'class':'pp-head',width:36,height:22,'aria-hidden':'true'});
  btn.appendChild(cv);btn.appendChild(hv);document.body.appendChild(btn);this.btn=btn;
  var state='sit',frame='',until=0,nextQuirk=performance.now()+2000+Math.random()*3000,quirkOn=false,nextBlink=0,zT=0,hopT=0,bone=null,onAte=null;
  function split(rows,head){return rows.map(function(r,i){return (i<15)===head?r:''})}
  function setFrame(f){if(f===frame)return;frame=f;if(f==='bed'){paint(cv,def.f.bed,def.pal);hv.getContext('2d').clearRect(0,0,36,22);hv.style.transform=''}else{paint(cv,split(def.f[f],false),def.pal);paint(hv,split(def.f[f],true),def.pal)}}
  function tilt(d){hv.style.transform=d?'rotate('+d+'deg)':''}
  this.sleep=function(){state='sleep';quirkOn=false;tilt(0);setFrame('bed')};
  this.wake=function(msg){state='sit';tilt(0);quirkOn=false;frame='';setFrame('sit');nextQuirk=performance.now()+1500+Math.random()*2000;if(msg)say(btn,msg)};
  this.asleep=function(){return state==='sleep'};
  this.feed=function(done){
    onAte=done;state='wait';quirkOn=false;frame='';
    if(def.quirk==='side')setFrame('side');else{setFrame('sit');tilt(10)}
    var r=btn.getBoundingClientRect(),b=sprite(BONE,4);document.body.appendChild(b);bone=b;
    var tx=r.left+r.width*0.5-20,ground=r.top+r.height*0.62,y=calm?ground:-30;
    b.style.left=tx+'px';b.style.top=y+'px';
    function landed(){tilt(0);state='eat';until=performance.now()+900}
    if(calm)landed();else(function fall(){y+=Math.max(6,(ground-y)*0.14);if(y>=ground){b.style.top=ground+'px';landed();return}b.style.top=y+'px';requestAnimationFrame(fall)})();
  };
  btn.addEventListener('click',function(){
    active=performance.now();
    if(window.PeachesPupBedtime){say(btn,rand(def.snore));return}
    if(state==='sleep'){me.wake('Huh? I was napping');return}
    if(state!=='sit')return;
    hearts(btn,2);say(btn,rand(def.tap));
    frame='';setFrame('happy');until=performance.now()+1200;tilt(def.quirk==='tilt'?rand([-14,14]):6);quirkOn=def.quirk==='tilt';nextQuirk=performance.now()+1300;hopT=performance.now();
    if(def.quirk!=='tilt')setTimeout(function(){tilt(0)},1200);
  });
  this.tick=function(now){
    if(state==='sleep'){if(!calm&&now-zT>(def.quirk==='side'?1300:1700)){zT=now;var z=el('div',{'class':'pp-zzz'});z.textContent=ZZZ;z.style.fontSize=def.zsize+'px';var r=btn.getBoundingClientRect();z.style.left=(r.left+r.width*0.72)+'px';z.style.top=(r.top+r.height*0.2)+'px';document.body.appendChild(z);setTimeout(function(){z.remove()},2100)}}
    else if(state==='eat'){setFrame(Math.floor(now/160)%2?'happy':'sit');if(now>until){if(bone){bone.remove();bone=null}hearts(btn,3);say(btn,rand(def.thanks));state='sit';frame='';setFrame('happy');until=now+1200;if(onAte){var f=onAte;onAte=null;f()}}}
    else if(state==='sit'){
      var hop=calm?0:Math.max(0,1-(now-hopT)/500);btn.style.setProperty('--hop',(-Math.sin(hop*Math.PI)*14)+'px');
      if(now<until){}
      else if(def.quirk==='side'&&quirkOn){setFrame('side');if(now>nextQuirk){quirkOn=false;nextQuirk=now+4000+Math.random()*5000}}
      else if(now>nextBlink){setFrame('blink');nextBlink=now+2500+Math.random()*3000;until=now+160}
      else{
        setFrame('sit');
        if(now>nextQuirk){
          if(def.quirk==='tilt'){if(quirkOn){tilt(0);quirkOn=false;nextQuirk=now+4000+Math.random()*5000}else{tilt(rand([-14,14]));quirkOn=true;nextQuirk=now+1100+Math.random()*700}}
          else{quirkOn=true;nextQuirk=now+1400+Math.random()*800;if(hasFriend&&!calm&&Math.random()<0.4)setTimeout(function(){hearts(btn,1)},300)}
        }
      }
      if(now-active>def.nap)me.sleep();
    }
  };
}

function start(){
  var dogs=(cfg.dogs&&cfg.dogs.length?cfg.dogs:DEFAULT_DOGS).slice(0,2),ids=dogs;
  var small=innerWidth<600,scale=small?0.67:1,x=small?6:16,pets=[];
  dogs.forEach(function(dog,i){var def=makeDef(dog);def.w=Math.round(def.w*scale);pets.push(new Pet('dog'+(i+1),def,x,dogs.length>1));x+=def.w-(small?18:34)});
  var tallest=0;pets.forEach(function(p){tallest=Math.max(tallest,Math.round(p.def.w*22/36))});
  document.documentElement.style.setProperty('--pp-space',(tallest+12)+'px');document.body.classList.add('pp-has-pups');
  if(cfg.dock){
    var dock=el('div',{id:'pp-dock'});
    var t=el('button',{type:'button','class':'pp-treat peaches-toss'});t.textContent=ids.length>1?'Treats!':'Toss a treat';
    var b=el('button',{type:'button','class':'pp-bed peaches-bed'});
    dock.appendChild(t);dock.appendChild(b);document.body.appendChild(dock);
  }
  var total=cfg.rest?(+cfg.total||0):(+store.get('peaches-treats')||0);
  function showTotal(){var t=total.toLocaleString();each('.peaches-total',function(s){s.textContent=t});each('.peaches-total-label',function(s){s.textContent=total===1?'treat so far':'treats so far'})}
  showTotal();
  if(cfg.rest)fetch(cfg.rest,{credentials:'omit'}).then(function(r){return r.json()}).then(function(d){if(d&&typeof d.total==='number'){total=d.total;showTotal()}}).catch(function(){});

  var bedtime=store.get('peaches-bed')==='1',busy=false;
  function setBed(on,quiet){
    bedtime=on;window.PeachesPupBedtime=on;store.set('peaches-bed',on?'1':'0');
    each('.peaches-bed',function(b){b.textContent=on?'Wake up':'Bedtime'});
    each('.peaches-toss',function(b){b.disabled=on;if(b.classList.contains('pp-treat'))b.style.display=on?'none':''});
    pets.forEach(function(p,i){if(on)p.sleep();else p.wake(quiet||i>0?'':'Good morning!')});
    if(on&&!quiet)say(pets[0].btn,'Night night');
  }
  function toss(){
    if(busy||bedtime)return;busy=true;active=performance.now();
    each('.peaches-toss',function(b){b.disabled=true});
    var left=pets.length,counted=false;
    pets.forEach(function(p){if(p.asleep())p.wake();p.feed(function(){
      if(!counted){counted=true;total++;showTotal();if(!cfg.rest)store.set('peaches-treats',total);
        if(cfg.rest)fetch(cfg.rest,{method:'POST',credentials:'omit'}).then(function(r){return r.json()}).then(function(d){if(d&&typeof d.total==='number'){total=d.total;showTotal()}}).catch(function(){})}
      if(--left===0){busy=false;setTimeout(function(){each('.peaches-toss',function(b){b.disabled=bedtime})},400)}
    })});
  }
  document.addEventListener('click',function(e){
    var t=e.target;if(!t||!t.closest)return;
    if(t.closest('.peaches-toss')){e.preventDefault();toss()}
    else if(t.closest('.peaches-bed')){e.preventDefault();setBed(!bedtime)}
  });
  ['pointermove','scroll','keydown','touchstart'].forEach(function(ev){addEventListener(ev,function(){active=performance.now()},{passive:true})});
  setBed(bedtime,true);
  (function loop(now){pets.forEach(function(p){p.tick(now)});requestAnimationFrame(loop)})(performance.now());
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
