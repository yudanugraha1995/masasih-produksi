// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'BAWANG PUTIH MENTAH?',keyWord:'bawang',keySize:76,hook:t=>garlic(1.3),card:['BAWANG PUTIH','MENTAH TURUNIN','DARAH TINGGI?'],thumb:['BAWANG PUTIH','MENTAH TURUNIN','DARAH TINGGI?'],
sec:[{k:'fact',at:'Faktanya',it:[['bawang',t=>garlic(1),'L',1],['tekanan',t=>bpGauge(t,0.7,0.4),'R',1]],lb:[['Faktanya','BISA SEDIKIT TURUNKAN TENSI','g'],['alisin','SENYAWA ALISIN BIKIN RILEKS','b']]},
 {k:'fact',at:'Tapi efeknya',it:[['obat',t=>pillBottle(1,'OBAT'),'C',1]],lb:[['kecil','EFEKNYA KECIL','y'],['obat','NGGAK GANTIKAN OBAT DOKTER','r']]},
 {k:'fact',at:'Makan bawang',it:[['perih',t=>stomach(t,1,0.7),'L',1],['bau',t=>stinkCloud(t,1.2),'R',1]],lb:[['perih','PERUT PERIH & BAU MULUT','r']],src:'Sumber: Ried, Cochrane review (2016); NCCIH'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Jadikan bumbu','bumbu'],['Kurangi garam','garam'],['Cek tensi rutin','tensi']]},
 {k:'plot',at:'Tapi plot',it:[['pengencer',t=>pillBottle(1,'PENGENCER'),'L',1],['dokter',t=>hospital(t,0.55),'R',1]],lb:[['pengencer','BISA BENTROK OBAT PENGENCER DARAH','r'],['dokter','WAJIB TANYA DOKTER!','r']]}],
cta:{at:'Kamu kuat',l:'TIM KUAT',ls:'KUAT',r:'TIM NYERAH',rs:'NYERAH',lp:t=>garlic(0.55),rp:t=>stinkCloud(t,0.6),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
