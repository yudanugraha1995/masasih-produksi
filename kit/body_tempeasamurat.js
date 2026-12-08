// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'TEMPE & TAHU?',keyWord:'tempe',hook:t=>tempe(t,1.1),card:['TEMPE & TAHU','BIKIN ASAM URAT','KAMBUH?'],thumb:['TEMPE & TAHU','BIKIN ASAM URAT','KAMBUH?'],
sec:[{k:'fact',at:'Faktanya',it:[['kedelai',t=>tempe(t,0.9),'L',1],['purin',t=>molecule(0.9),'R',1]],lb:[['Faktanya','KEDELAI ADA PURIN, JUMLAH SEDANG','y']]},
 {k:'fact',at:'Penelitian',it:[['jeroan',t=>meat(0.9),'L',1],['laut',t=>sea(t,0.6),'R',1]],lb:[['Penelitian','PROTEIN NABATI NGGAK NAIKKAN RISIKO','g'],['jeroan','YANG BAHAYA: JEROAN, DAGING, SEAFOOD','r']]},
 {k:'fact',at:'Jadi makan',it:[['tempe',t=>tempe(t,0.9),'L',1],['tahu',t=>tempe(t,0.9,true),'R',1]],lb:[['wajar','PORSI WAJAR UMUMNYA AMAN','g']],src:'Sumber: Choi dkk., NEJM (2004); Arthritis Foundation'},
 {k:'check',at:'Biar asam',title:'Biar asam urat terkendali:',items:[['Banyak air putih','air'],['Jaga berat badan','berat'],['Batasi jeroan','batasi']]},
 {k:'plot',at:'Tapi plot',it:[['manis',t=>sodaCan(t,1),'L',1],['fruktosa',t=>sugarSpoon(1),'R',1]],lb:[['Pemicu','PEMICU TAK TERDUGA...','y'],['fruktosa','MINUMAN MANIS TINGGI FRUKTOSA!','r']]}],
cta:{at:'Kamu tim',l:'TIM TEMPE',ls:'TEMPE',r:'TIM TAHU',rs:'TAHU',lp:t=>tempe(t,0.5),rp:t=>tempe(t,0.5,true),aw:'tempe',bw:'tahu',vw:'atau',cw:'Jawab'}});
