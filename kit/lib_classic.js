// ===== mkClassic (user 7-8 Des): sistem lama + PLOT TWIST DI AKHIR =====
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
