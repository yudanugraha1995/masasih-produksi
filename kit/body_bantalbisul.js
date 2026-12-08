// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'DUDUK DI BANTAL?',keyWord:'duduk',hook:t=>pillow(1.3),card:['DUDUK DI','ATAS BANTAL','BIKIN BISULAN?'],thumb:['DUDUK DI','ATAS BANTAL','BIKIN BISULAN?'],
sec:[{k:'myth',at:'Larangan',bubble:'Jangan duduk di bantal, nanti bisulan!'},
 {k:'fact',at:'Faktanya',it:[['bisul',t=>skinBump(t,1.1,1),'L',1],['Staphylococcus',t=>bacterium(1,'#F2A541',0,'evil',t),'R',1]],lb:[['Faktanya','BISUL = INFEKSI BAKTERI','r'],['Staphylococcus','STAPHYLOCOCCUS DI KANTONG RAMBUT','y']]},
 {k:'fact',at:'Pemicunya',it:[['keringat',t=>sweatFace(t,0.8),'L',1],['gesekan',t=>shirt(0.8),'R',1]],lb:[['Pemicunya','KOTOR, KERINGAT, GESEKAN','y']]},
 {k:'fact',at:'Duduk di bantal',it:[['bantal',t=>pillow(1),'C',1],['bukan',t=>xAt(t,at('bukan'),0,0,1.3),'C',1]],lb:[['bukan','BANTAL BUKAN PENYEBAB','g']],src:'Sumber: NHS, Boils and carbuncles'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Mandi teratur','mandi'],['Ganti baju basah','ganti'],['Jangan pencet bisul','pencet']]},
 {k:'plot',at:'Tapi plot',it:[['Sarung',t=>pillow(1),'L',1],['bakteri',t=>bacterium(1,'#7BC96F',0,'evil',t),'R',1]],lb:[['Sarung','SARUNG BANTAL JARANG DICUCI','y'],['bakteri','SARANG BAKTERI & PEMICU JERAWAT!','r']]}],
cta:{at:'Kamu dulu',l:'TIM DIMARAHIN',ls:'DIMARAHIN',r:'TIM AMAN',rs:'AMAN',lp:t=>pillow(0.6),rp:t=>checkAt(t,0,0,0,0.9),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
