// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'NASI PAKAI MIE?',keyWord:'nasi',hook:t=>noodleBowl(t,1.1),card:['MAKAN NASI','PAKAI MIE','BIKIN DIABETES?'],thumb:['MAKAN NASI','PAKAI MIE','BIKIN DIABETES?'],
sec:[{k:'fact',at:'Faktanya',it:[['nasi',t=>riceBowl(t,0.8),'L',1],['mie',t=>noodleBowl(t,0.75),'R',1]],lb:[['Faktanya','SEKALI-SEKALI NGGAK LANGSUNG DIABETES','g']]},
 {k:'fact',at:'Tapi dua-duanya',it:[['karbohidrat',t=>sugarSpoon(1.1),'C',1],['gula darah',t=>bloodDrop(0.9,'GULA'),'R',1]],lb:[['karbohidrat','DUA-DUANYA KARBOHIDRAT','y'],['gula darah','GULA DARAH NAIK LEBIH TINGGI','r']]},
 {k:'fact',at:'Kalau jadi',it:[['berat',t=>scaleWeight(t,1,'+'),'L',1],['diabetes',t=>bloodDrop(0.9,'!'),'R',1]],lb:[['berat','TIAP HARI → BERAT NAIK','r'],['diabetes','RISIKO DIABETES TIPE 2 NAIK','r']],src:'Sumber: Kemenkes RI, Isi Piringku; WHO'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Pilih salah satu','salah satu'],['Tambah sayur','sayur'],['Tambah lauk protein','protein']]},
 {k:'plot',at:'Tapi plot',it:[['lapar',t=>stomach(t,1,0.4),'L',1],['protein',t=>meat(0.8),'R',1],['serat',t=>broccoli(0.8),'C',1]],lb:[['lapar','MALAH CEPAT LAPAR LAGI!','r'],['protein','KENYANG LAMA = PROTEIN & SERAT','g']]}],
cta:{at:'Kamu tim',l:'TIM NASI + MIE',ls:'NASI+MIE',r:'TIM SALAH SATU',rs:'SALAH SATU',lp:t=>noodleBowl(t,0.45),rp:t=>riceBowl(t,0.45),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
