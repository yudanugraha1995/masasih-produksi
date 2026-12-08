// ===== Mandi Air Panas Tiap Hari? Masa Sih Bikin Kulit Kering? (Style A, batch 40) ===== NEWFX B21FX P40FX
{const E=DUR+0.2;
const bc=at('Masa sih')-0.1,b1=at('Katanya')-0.15,b2=at('Faktanya')-0.15,b3=at('Air hangat')-0.15,b4=at('Biar aman')-0.15,b5=at('Tapi plot')-0.15,b6=at('Kamu tim')-0.15;
sHook({t0:0,t1:bc,key:'AIR PANAS?',keyAt:at('panas'),keySize:96,prop:t=>shower(t,1.15),ps:1.5,py:1080,bg:'#3A2A16',glow:'#F2A541',
 particle:(t,i)=>`<circle r="18" fill="#fff" opacity=".55"/>`,surpriseAt:at('kering'),extra:t=>popAt(t,at('kering'),faceSkin(t,0.55,{spots:0,sad:true}),V(1180,1350),1380,1)});
sCard({t0:bc,t1:b1,lines:['MANDI AIR PANAS','TIAP HARI?','KULIT KERING?'],yukAt:b1+0.4,hold:t=>g('scale(.35)',shower(t,1))});
sMyth({t0:b1,t1:b2,bubble:'Air panas enak buat ngilangin capek!',bubbleAt:b1+0.2,worryAt:b1+1.2});
sFact({t0:b2,t1:b3,bg:'#2A1F2B',glow:'#E5383B',
 world:t=>{let s=g(tr(V(880,700),1000,1.25),shower(t,1))+popAt(t,at('terlalu'),flame(t,1.3),V(1120,1300),830,1);
  for(let i=0;i<5;i++)s+=popAt(t,at('minyak')+i*0.12,oilDrop(0.8),V(760,620)+i*V(80,110),1250-Math.sin(t*3+i)*40-((t-at('minyak'))>0?Math.min(260,(t-at('minyak'))*90):0),1);
  s+=popAt(t,at('kering',b2),faceSkin(t,0.62,{sad:true}),V(1170,1300),1060,1);
  s+=popAt(t,at('lama',b2),clockFace(t,0.9,10),V(1170,1300),760,1);return s;},
 labels:[{at:b2+0.1,txt:'AIR TERLALU PANAS',bg:'#E5383B',until:at('minyak')},{at:at('minyak'),txt:'MINYAK ALAMI KULIT TERKIKIS',bg:'#F2A541',fill:OL,until:at('kering',b2)},
  {at:at('kering',b2),txt:'KERING, GATAL, BERSISIK',bg:'#E5383B',until:at('apalagi')},{at:at('apalagi'),txt:'APALAGI KALAU MANDINYA LAMA',bg:'#5B6C8F',size:V(50,56)}]});
sFact({t0:b3,t1:b4,bg:'#14301F',glow:'#3BB273',grid:true,
 world:t=>{let s=g(tr(V(820,700),1050,1.1),thermo(t,1.2,0.45))+checkAt(t,at('aman',b3),V(1130,1300),850,1.4);
  s+=popAt(t,at('rileks'),heart(1.3,t),V(1130,1300),1180,1);return s;},
 labels:[{at:b3+0.1,txt:'AIR HANGAT SUAM-SUAM KUKU',bg:'#3BB273',until:at('rileks')},{at:at('rileks'),txt:'AMAN & OTOT LEBIH RILEKS',bg:'#3BB273'}],src:'Sumber: American Academy of Dermatology'});
sCheck({t0:b4,t1:b5,title:'Biar aman:',items:[['Mandi 5–10 menit',at('lima')],['Sabun yang lembut',at('sabun')],['Langsung pakai pelembap',at('pelembap')]],hold:t=>g('scale(.4)',lotion(1)),label:'JADI GINI'});
sPlot({t0:b5,t1:b6,bg:'#3A1616',glow:'#E5383B',
 world:t=>{const p0=b5+1.6;if(t<p0)return '';let s=g(tr(V(900,640),1080,1.2),thermo(t,1,0.8))+xAt(t,at('bukan'),V(900,640),1080,1.3);
  if(t>at('menggosok'))s+=g(tr(V(1000,1250)+Math.sin(t*14)*60,1350,1.3,-10),towel(1))+popAt(t,at('keras'),skinBump(t,1,1),V(1000,1250),1520,1);return s;},
 labels:[{at:b5+1.7,txt:'BUKAN CUMA SUHUNYA...',bg:'#F2A541',fill:OL,until:at('menggosok')},{at:at('menggosok'),txt:'GOSOK HANDUK KERAS-KERAS!',bg:'#E5383B'}]});
sCTAsub({t0:b6,t1:E,ln:'TIM AIR PANAS',ls:'AIR PANAS',rn:'TIM AIR DINGIN',rs:'AIR DINGIN',lp:t=>shower(t,0.55),rp:t=>iceCube(0.9),aAt:at('panas',b6),bAt:at('dingin',b6),vsAt:at('atau',b6),commentAt:at('Jawab',b6),subAt:at('subscribe',b6),lc:'#E5383B',rc:'#5DB7EA'});
}
const THUMB={t:1.5,lines:['MANDI AIR PANAS','TIAP HARI?','KULIT KERING?']};
