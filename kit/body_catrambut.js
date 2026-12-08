// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'RAMBUT DICAT?',keyWord:'rambut',hook:t=>dyeBottle(1.2),card:['RAMBUT DICAT','BIKIN','BOTAK?'],thumb:['RAMBUT DICAT','BIKIN','BOTAK?'],
sec:[{k:'fact',at:'Faktanya',it:[['batang',t=>hairs(t,1,0),'C',1],['akar',t=>follicle(t,0.9,{}),'R',1]],lb:[['Faktanya','CAT KERJA DI BATANG RAMBUT','g'],['folikel','FOLIKEL NGGAK MATI','g']]},
 {k:'fact',at:'Tapi bahan',it:[['kimianya',t=>dyeBottle(1),'L',1],['rapuh',t=>hairs(t,0.9,1),'R',1]],lb:[['kimianya','BAHAN KIMIA BIKIN RAPUH','y'],['di-bleaching','APALAGI KALAU SERING BLEACHING','r']],src:'Sumber: American Academy of Dermatology'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Jeda beberapa minggu','jeda'],['Pakai kondisioner','kondisioner'],['Tes alergi dulu','alergi']]},
 {k:'plot',at:'Tapi plot',it:[['stres',t=>sweatFace(t,0.9),'L',1],['zat besi',t=>meat(0.8),'R',1],['diikat',t=>comb(0.9),'C',1]],lb:[['stres','STRES & KURANG ZAT BESI','r'],['diikat','RAMBUT DIIKAT TERLALU KENCANG!','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH NGECAT',ls:'PERNAH',r:'TIM ALAMI',rs:'ALAMI',lp:t=>dyeBottle(0.55),rp:t=>hairs(t,0.5,0),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
