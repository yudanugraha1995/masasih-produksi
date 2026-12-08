// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'BAYAM DIPANASKAN?',keyWord:'bayam',keySize:80,hook:t=>spinach(t,1),card:['SAYUR BAYAM','DIPANASKAN ULANG','JADI RACUN?'],thumb:['SAYUR BAYAM','DIPANASKAN ULANG','JADI RACUN?'],
sec:[{k:'fact',at:'Faktanya',it:[['nitrat',t=>spinach(t,0.9),'C',1]],lb:[['Faktanya','BAYAM MENGANDUNG NITRAT','b']]},
 {k:'fact',at:'Kalau sayur',it:[['suhu',t=>clockFace(t,0.8,10),'L',1],['bakteri',t=>bacterium(1,'#7BC96F',0,'evil',t),'R',1],['nitrit',t=>poisonDrop(1),'C',1]],lb:[['suhu','DIBIARKAN LAMA DI SUHU RUANG','y'],['nitrit','BAKTERI UBAH JADI NITRIT','r']]},
 {k:'fact',at:'Tapi kalau',it:[['kulkas',t=>fridge(t,0),'L',1],['satu kali',t=>flame(t,0.8),'R',1]],lb:[['kulkas','SIMPAN KULKAS, PANASKAN SEKALI','g'],['aman','UMUMNYA AMAN BUAT DEWASA','g']],src:'Sumber: EFSA, Nitrate in vegetables; BfR'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Masak secukupnya','secukupnya'],['Habiskan hari itu','habiskan']]},
 {k:'plot',at:'Tapi plot',it:[['bayi',t=>babyFace(t,1),'C',1],['oksigen',t=>o2(0.9),'R',1]],lb:[['bayi','YANG PALING RENTAN: BAYI!','r'],['oksigen','GANGGU DARAH BAWA OKSIGEN','r']]}],
cta:{at:'Kamu sering',l:'TIM SIMPAN BESOK',ls:'SIMPAN',r:'TIM HABISKAN',rs:'HABISKAN',lp:t=>fridge(t,0),rp:t=>spinach(t,0.45),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
