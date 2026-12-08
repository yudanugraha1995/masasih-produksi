// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'CUCI MUKA AIR ES?',keyWord:'cuci',keySize:78,hook:t=>iceCube(1.5),card:['CUCI MUKA','PAKAI AIR ES','PORI MENGECIL?'],thumb:['CUCI MUKA','PAKAI AIR ES','PORI MENGECIL?'],
sec:[{k:'fact',at:'Faktanya',it:[['pori',t=>faceSkin(t,0.8,{}),'C',1],['genetik',t=>dna(t,0.8),'R',1]],lb:[['Faktanya','UKURAN PORI DITENTUKAN GENETIK','b'],['pintu','NGGAK BISA DIBUKA-TUTUP','y']]},
 {k:'fact',at:'Air dingin',it:[['kencang',t=>faceSkin(t,0.8,{}),'C',1],['menit',t=>clockFace(t,0.8,10),'R',1]],lb:[['kencang','CUMA KENCANG SEBENTAR','y'],['menit','EFEK HILANG BEBERAPA MENIT','r']],src:'Sumber: American Academy of Dermatology'},
 {k:'check',at:'Biar pori',title:'Biar pori terlihat kecil:',items:[['Bersihkan wajah','bersihkan'],['Pakai pelembap','pelembap'],['Sunscreen tiap hari','sunscreen']]},
 {k:'plot',at:'Tapi plot',it:[['es',t=>iceCube(1.2),'L',1],['iritasi',t=>skinBump(t,1,1),'R',1]],lb:[['ditempel','ES LANGSUNG KE KULIT...','y'],['iritasi','IRITASI, MERAH, LUKA DINGIN!','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH COBA',ls:'PERNAH',r:'TIM BELUM',rs:'BELUM',lp:t=>iceCube(0.8),rp:t=>faceSkin(t,0.35,{}),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
