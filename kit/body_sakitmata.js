// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'SAKIT MATA MENULAR?',keyWord:'sakit',keySize:78,hook:t=>eyeBall(t,1.3,true),card:['LIHAT ORANG','SAKIT MATA','BISA KETULARAN?'],thumb:['LIHAT ORANG','SAKIT MATA','BISA KETULARAN?'],
sec:[{k:'fact',at:'Faktanya',it:[['tatapan',t=>eyeView(0.9),'C',1],['menular',t=>xAt(t,at('menular'),0,0,1.3),'C',1]],lb:[['Faktanya','NGGAK MENULAR LEWAT TATAPAN','g']]},
 {k:'fact',at:'Virus atau',it:[['tangan',t=>hand(t,0.9,{}),'L',1],['menyentuh',t=>eyeBall(t,0.8,true),'R',1]],lb:[['kontak','MENULAR LEWAT KONTAK TANGAN','r']]},
 {k:'fact',at:'Bisa juga',it:[['handuk',t=>towel(0.9),'L',1],['bantal',t=>pillow(0.8),'R',1]],lb:[['handuk','HANDUK, BANTAL, TETES MATA','y']],src:'Sumber: CDC, Conjunctivitis'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Rajin cuci tangan','cuci'],['Jangan ngucek mata','ngucek'],['Jangan pinjam barang','pinjam']]},
 {k:'plot',at:'Tapi plot',it:[['Kacamata',t=>glasses(1),'C',1],['silau',t=>sun(t,0.8),'R',1]],lb:[['Kacamata','KACAMATA HITAMNYA...','y'],['silau','KARENA MATANYA SILAU!','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH TAKUT',ls:'TAKUT',r:'TIM SANTAI',rs:'SANTAI',lp:t=>eyeBall(t,0.5,true),rp:t=>glasses(0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
