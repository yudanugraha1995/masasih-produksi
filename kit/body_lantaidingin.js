// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'LANTAI DINGIN?',keyWord:'lantai',hook:t=>iceCube(1.4),card:['DUDUK DI','LANTAI DINGIN','BIKIN AMBEIEN?'],thumb:['DUDUK DI','LANTAI DINGIN','BIKIN AMBEIEN?'],
sec:[{k:'myth',at:'Dari kecil',bubble:'Jangan duduk di lantai dingin!'},
 {k:'fact',at:'Faktanya',it:[['pembuluh',t=>bloodDrop(1.2),'C',1],['tekanan',t=>scaleWeight(t,0.7,'!'),'R',1],['mengejan',t=>toilet(0.6),'L',1]],lb:[['Faktanya','PEMBULUH DARAH MEMBENGKAK','r'],['mengejan','MENGEJAN, SEMBELIT, DUDUK LAMA','y']]},
 {k:'fact',at:'Dinginnya',it:[['Dinginnya',t=>iceCube(1.2),'C',1],['bukan',t=>xAt(t,at('bukan'),0,0,1.4),'C',1]],lb:[['Dinginnya','LANTAI DINGIN BUKAN PENYEBAB','g']],src:'Sumber: NHS, Piles (haemorrhoids)'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Banyak sayur & buah','sayur'],['Minum air putih cukup','minum'],['Jangan nahan BAB','nahan']]},
 {k:'plot',at:'Tapi plot',it:[['kloset',t=>toilet(0.9),'C',1],['HP',t=>phone(t,0.8),'R',1]],lb:[['Biang','BIANG WASIR TERSEMBUNYI...','y'],['kloset','DUDUK LAMA DI KLOSET + MAIN HP!','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH',ls:'PERNAH',r:'TIM NGGAK',rs:'NGGAK',lp:t=>iceCube(0.8),rp:t=>checkAt(t,0,0,0,0.9),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
