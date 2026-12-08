// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'GARAM LAUT?',keyWord:'garam',hook:t=>saltShaker(1.2,'GARAM'),card:['GARAM LAUT','LEBIH SEHAT','DARI GARAM DAPUR?'],thumb:['GARAM LAUT','LEBIH SEHAT','DARI GARAM DAPUR?'],
sec:[{k:'fact',at:'Faktanya',it:[['laut',t=>sea(t,0.75),'L',1],['dapur',t=>saltShaker(0.9,'DAPUR'),'R',1]],lb:[['Faktanya','SAMA-SAMA NATRIUM KLORIDA','b']]},
 {k:'fact',at:'Mineral',it:[['Mineral',t=>molecule(0.9),'C',1]],lb:[['Mineral','MINERAL TAMBAHAN SANGAT KECIL','y']]},
 {k:'fact',at:'Yang penting',it:[['natrium',t=>saltShaker(1,'GARAM'),'L',1],['tekanan',t=>bpGauge(t,0.7,0.85),'R',1]],lb:[['natrium','YANG PENTING JUMLAHNYA','y'],['tekanan','NATRIUM BERLEBIH = TENSI NAIK','r']]},
 {k:'fact',at:'Kemenkes',it:[['sendok',t=>sugarSpoon(1.1),'C',1]],lb:[['sendok','MAKS ±1 SENDOK TEH SEHARI','g']],src:'Sumber: Permenkes No. 30/2013; WHO'},
 {k:'plot',at:'Tapi plot',it:[['yodium',t=>saltShaker(1,'YODIUM'),'L',1],['gondok',t=>sweatFace(t,0.8),'R',1]],lb:[['yodium','GARAM DAPUR ADA YODIUM','g'],['gondok','CEGAH GONDOK! GARAM LAUT BANYAK YANG NGGAK','r']]}],
cta:{at:'Kamu pakai',l:'TIM GARAM DAPUR',ls:'DAPUR',r:'TIM GARAM LAUT',rs:'LAUT',lp:t=>saltShaker(0.5,'DAPUR'),rp:t=>sea(t,0.35),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
