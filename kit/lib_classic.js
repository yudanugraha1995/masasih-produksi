// ===== mkClassic (user 7-8 Des): sistem lama + PLOT TWIST DI AKHIR =====
if(typeof _bk==="undefined"){var _bk=x=>{x=clamp(x);const c1=1.4,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2);};}
// hook WOYYY (YUMA) -> kartu judul emas -> scene fakta (emoji besar + label) -> checklist "Biar aman" -> PLOT TWIST (letterbox) -> tanya komentar + SUBSCRIBE.
// Aktif kalau body memuat CLASSICFX (bersama NEWFX B21FX). Anchor otomatis dari WORDS.
function emo2(e,size=300){return `<text x="0" y="0" font-size="${size}" text-anchor="middle" dominant-baseline="central" font-family="Noto Color Emoji">${e}</text>`;}
function _qStart(){let j=-1;for(let k=WORDS.length-1;k>=0;k--){if(_n(WORDS[k].w).startsWith('jawab')){j=k;break;}}
 if(j<0)return DUR-4;let k=j-1;while(k>0&&!/[.!]$/.test(WORDS[k-1].w))k--;return WORDS[k].s-0.1;}
function mkClassic(o){const E=DUR+0.2;
 const tCard=at('Masa',0.3)-0.1, tF=at(o.factAt||'Faktanya',tCard)-0.15, tB=at(o.tipAt||'Biar',tF)-0.15, tP=at('plot',tB)-0.45, tQ=_qStart();
 THUMB={t:1.0,lines:o.card};
 sHook({t0:0,t1:tCard,key:o.key,keyAt:at(o.keyWord||o.key.split(' ')[0].toLowerCase()),keySize:o.keySize||88,prop:t=>emo2(o.hook,280),ps:1.25,py:1120,bg:o.bg||'#FFE9A8',glow:'#FFFFFF',
  particle:(t,i)=>`<circle r="14" fill="#fff" opacity=".7"/>`,surpriseAt:tCard-0.3});
 sCard({t0:tCard,t1:tF,lines:o.card,yukAt:Math.min(tF-0.6,tCard+1.2),hold:t=>g('scale(.3)',emo2(o.hook,300))});
 // fakta: tiap entri [kata, emoji, label, warna] = 1 scene mulai di kata itu
 const fx=o.fx;const ft=fx.map((f,i)=>i===0?tF:at(f[0],tF)-0.1);
 fx.forEach((f,i)=>{const t0=ft[i],t1=i+1<fx.length?ft[i+1]:tB;if(t1<=t0+0.3)return;const p=PAL[i%PAL.length];
  sFact({t0,t1,bg:p[0],glow:p[1],grid:i%2==1,world:t=>g(tr(960,1000+Math.sin(t*2)*12,1,Math.sin(t*1.5)*3),emo2(f[1],360)),
   labels:[{at:t0+0.1,txt:f[2],bg:LBC[f[3]||'y'][0],fill:LBC[f[3]||'y'][1],size:f[2].length>24?V(44,50):undefined}],src:i===fx.length-1?o.src:undefined});});
 sCheck({t0:tB,t1:tP,title:o.tipTitle||'Biar aman:',items:o.tips.map(([x,w])=>[x,at(w,tB)]),hold:t=>g('scale(.3)',emo2(o.hook,300)),label:'JADI GINI'});
 sPlot({t0:tP,t1:tQ,bg:'#3A1616',glow:'#E5383B',cardDur:1.3,world:t=>t<tP+1.3?'':g(tr(960,1000,1,Math.sin(t*9)*4),emo2(o.plot[0],380)),
  labels:[{at:tP+1.4,txt:o.plot[1],bg:'#E5383B',fill:'#fff',size:o.plot[1].length>24?V(44,50):undefined}]});
 sEnd({t0:tQ,t1:E,qLines:o.q,commentAt:at('Jawab',tQ),subAt:at('subscribe',tQ),prop:t=>emo2(o.hook,240),bg:o.endBg||'#FFE7A3'});
}

// ===== mkClassic2 (user 8 Des: gambar HARUS sesuai penjelasan + animasi banyak) =====
// sc:[{at:'kata mulai scene', chip:'TEKS ATAS', items:[[kata, emoji|fn(t), pos, anim, size]]}]
// pos: C L R T B TL TR BL BR ; anim: drop rise slideL slideR float shake spin escape rain wobble pulse walk
const POS2={C:[960,1020],L:[680,1030],R:[1240,1030],T:[960,780],B:[960,1250],TL:[690,790],TR:[1230,790],BL:[690,1250],BR:[1230,1250]};
const BG2=[['#FFE9A8','#FFF8E1'],['#CDEBF5','#F2FBFF'],['#D7F5DF','#F3FFF6'],['#FFD9E4','#FFF3F7'],['#E6DDFB','#F7F3FF'],['#FFE0C2','#FFF6EC']];
function _ease(x){x=clamp(x);return 1-Math.pow(1-x,3);}
function item2(t,ta,e,pos,anim,size){const u=t-ta;if(u<0)return '';const p=POS2[pos||'C'];let x=p[0],y=p[1],r=0,op=1,sc=1;const k=_bk(u/0.6);
 const one=(xx,yy,rr,oo,ss)=>g(`translate(${fmt(xx)} ${fmt(yy)}) rotate(${fmt(rr)}) scale(${fmt(ss)})`,typeof e==='function'?e(u):emo2(e,size),`opacity="${fmt(oo)}"`);
 switch(anim){
  case 'drop':y=lerp(y-650,y,k)+(u>0.6?Math.sin(u*3)*8:0);break;
  case 'rise':y=lerp(y+650,y,k)+(u>0.6?Math.sin(u*3)*8:0);break;
  case 'slideL':x=lerp(x-750,x,k);y+=Math.sin(u*3)*6;break;
  case 'slideR':x=lerp(x+750,x,k);y+=Math.sin(u*3)*6;break;
  case 'shake':op=clamp(u/0.2);x+=Math.sin(u*40)*12;r=Math.sin(u*25)*6;break;
  case 'spin':op=clamp(u/0.2);r=u*160;break;
  case 'wobble':op=clamp(u/0.2);r=Math.sin(u*6)*14;y+=Math.sin(u*3)*10;break;
  case 'pulse':op=clamp(u/0.2);sc=1+0.06*Math.sin(u*7);break;
  case 'walk':x=lerp(x+700,x,_ease(u/1.2));y-=Math.abs(Math.sin(u*9))*22*(u<1.2?1:0.3);break;
  case 'escape':{let s='';for(let i=0;i<6;i++){const ph=((u*0.8+i/6)%1);s+=one(x-160+i*64+Math.sin(u*2+i)*20,y+120-ph*520,Math.sin(u*3+i)*20,Math.sin(ph*Math.PI)*clamp(u/0.3),0.45);}return s;}
  case 'rain':{let s='';for(let i=0;i<10;i++){const yy=((u*520+rnd(i)*700)%760)+640,xx=520+rnd(i+5)*880;s+=one(xx,yy,Math.sin(u*4+i)*25,clamp(u/0.3),0.4);}return s;}
  default:op=clamp(u/0.25);y+=Math.sin(u*2.5)*12;}
 return one(x,y,r,op,sc);}
function towelRub(u){const k=Math.sin(u*10)*60;return `<g transform="translate(${fmt(k)} 0) rotate(-12)"><rect x="-150" y="-70" width="300" height="140" rx="22" fill="#5DB7EA" stroke="#161828" stroke-width="7"/><path d="M-150,-30H150M-150,30H150" stroke="#fff" stroke-width="10"/></g><path d="M-260,120Q0,40 260,120" stroke="#F3C9A8" stroke-width="90" stroke-linecap="round" fill="none"/>`;}
function bgDots(t,c){let s='';for(let i=0;i<14;i++){const yy=((t*(40+rnd(i)*50)+rnd(i+2)*1900)%2000)-40,xx=420+rnd(i+9)*1080;s+=`<circle cx="${fmt(xx+Math.sin(t+i)*20)}" cy="${fmt(1900-yy)}" r="${fmt(10+rnd(i+4)*18)}" fill="${c}" opacity=".35"/>`;}return s;}
function sBeat(o){S.push({t0:o.t0,t1:o.t1,
 world:t=>{const b=o.bg;let s=`<rect width="1920" height="1920" fill="${b[0]}"/><circle cx="960" cy="960" r="700" fill="${b[1]}" opacity=".9" filter="url(#glowf)"/>`+bgDots(t,'#fff');
  if(o.dark)s+=`<rect width="1920" height="1920" fill="#2A0E0E" opacity=".55"/>`+rays(960,300,9,1500,10,.25,t*6);
  o.items.forEach(([w,e,p,a,z],j)=>{const ta=j===0?o.t0+0.05:(typeof w==='number'?w:Math.max(o.t0+0.05,at(w,o.t0-0.3)-0.05));s+=item2(t,ta,e,p,a,z||(p==='C'||!p?440:300));});return s;},
 cam:t=>camV(t,o.t0,o.t1,[960-20,970,1],[960+20,950,1]),
 hud:t=>(o.chip?hudLabel(t,o.t0+0.1,o.chip,{bg:o.dark?'#E5383B':'#161828',fill:o.dark?'#fff':'#FFE27A',size:Math.min(V(66,56),Math.floor(V(990,1700)/(o.chip.length*0.6))),y:V(470,110),r:-2}):'')+(o.src?srcText(o.src,fadeIn(t,o.t0+0.3,.4)):'')});}
function mkClassic2(o){const E=DUR+0.2;
 const iM=WORDS.findIndex((w,k)=>_n(w.w)==='masa'&&WORDS[k+1]&&_n(WORDS[k+1].w).startsWith('sih'));
 const tCard=(iM>=0?WORDS[iM].s:1.5)-0.1, tS=(iM>=0&&WORDS[iM+2]?WORDS[iM+2].s:tCard+1)-0.1;
 const tB=at(o.tipAt||'Biar',tS)-0.15, tP=at('plot',tB)-0.45, tQ=_qStart();
 THUMB={t:1.0,lines:o.card};
 sHook({t0:0,t1:tCard,key:o.key,keyAt:at(o.keyWord||o.key.split(' ')[0].toLowerCase()),keySize:o.keySize||88,prop:t=>emo2(o.hook,280),ps:1.25,py:1120,bg:'#FFE9A8',glow:'#FFFFFF',particle:(t,i)=>`<circle r="14" fill="#fff" opacity=".7"/>`,surpriseAt:tCard-0.3});
 sCard({t0:tCard,t1:tS,lines:o.card,yukAt:tS+5,hold:t=>g('scale(.3)',emo2(o.hook,300))});
 const st=o.sc.map((c,i)=>i===0?tS:at(c.at,tS)-0.12);
 o.sc.forEach((c,i)=>{const t0=st[i],t1=i+1<o.sc.length?st[i+1]:tB;if(t1<=t0+0.2)return;sBeat({t0,t1,bg:BG2[i%BG2.length],chip:c.chip,items:c.items,src:i===o.sc.length-1?o.src:undefined});});
 sCheck({t0:tB,t1:tP,title:o.tipTitle||'Biar aman:',items:o.tips.map(([x,w])=>[x,at(w,tB)]),hold:t=>g('scale(.3)',emo2(o.hook,300)),label:'JADI GINI'});
 const pc=tP+1.3;S.push({t0:tP,t1:pc,world:t=>bgGlow('#3A1616','#E5383B',.45)+rays(960,100,7,1500,8,.35),cam:t=>[960,960,1],hud:t=>letterbox(t,tP)+g(tr(W/2,V(900,500),1,-3),`<text x="0" y="0" text-anchor="middle" font-family="B2" font-weight="800" font-size="${V(150,120)}" fill="url(#gold)" filter="url(#tsh)">PLOT TWIST!</text>`)});
 sBeat({t0:pc,t1:tQ,bg:['#FFD9D3','#FFF3F0'],dark:true,chip:o.plot.chip,items:o.plot.items});
 sEnd({t0:tQ,t1:E,qLines:o.q,commentAt:at('Jawab',tQ),subAt:at('subscribe',tQ),prop:t=>emo2(o.hook,240),bg:'#FFE7A3'});
}
