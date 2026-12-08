// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'PISANG MALAM?',keyWord:'malam',hook:t=>banana(t,1),card:['MAKAN PISANG','MALAM-MALAM','BIKIN GEMUK?'],thumb:['MAKAN PISANG','MALAM-MALAM','BIKIN GEMUK?'],
sec:[{k:'fact',at:'Faktanya',it:[['berat',t=>scaleWeight(t,1,'+'),'C',0.9],['total',t=>calendar(t,0.7),'R',1]],lb:[['Faktanya','BUKAN SOAL JAM MAKAN','g'],['total','TAPI TOTAL KALORI SEHARIAN','y']]},
 {k:'fact',at:'Satu buah',it:[['Satu',t=>banana(t,0.9),'C',1],['seratus',t=>flame(t,0.8),'R',1],['magnesium',t=>runner(t,0.55),'L',1]],lb:[['Satu','1 PISANG ±100 KALORI','y'],['serat','SERAT, KALIUM, MAGNESIUM','g']]},
 {k:'fact',at:'Pisang juga',it:[['triptofan',t=>bed(0,0,0.8),'C',1],['hormon',t=>zzz(0,0,t),'R',1]],lb:[['triptofan','ADA TRIPTOFAN','b'],['hormon','BAHAN HORMON TIDUR','b']],src:'Sumber: USDA FoodData Central'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Satu buah secukupnya','satu buah'],['Tanpa cokelat & keju','cokelat']]},
 {k:'plot',at:'Tapi plot',it:[['digoreng',t=>gorengan(1.1),'C',1],['tiga',t=>flame(t,1),'R',1]],lb:[['digoreng','DIGORENG = 2–3X KALORI!','r'],['gorengannya','YANG BIKIN GEMUK: GORENGANNYA!','r']]}],
cta:{at:'Kamu tim',l:'TIM PISANG REBUS',ls:'REBUS',r:'TIM PISANG GORENG',rs:'GORENG',lp:t=>banana(t,0.45),rp:t=>gorengan(0.55),aw:'rebus',bw:'goreng',vw:'atau',cw:'Jawab'}});
