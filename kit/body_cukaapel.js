// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'CUKA APEL?',keyWord:'cuka',hook:t=>vinegarBottle(t,1.1),card:['MINUM','CUKA APEL','BIKIN KURUS?'],thumb:['MINUM','CUKA APEL','BIKIN KURUS?'],
sec:[{k:'fact',at:'Faktanya',it:[['kenyang',t=>stomach(t,1,0),'L',1],['gula darah',t=>bloodDrop(0.9,'GULA'),'R',1]],lb:[['Faktanya','SEDIKIT BANTU RASA KENYANG','g'],['gula darah','TAHAN LONJAKAN GULA DARAH','g']]},
 {k:'fact',at:'Tapi efeknya',it:[['berat',t=>scaleWeight(t,1,'?'),'C',1]],lb:[['berat','EFEK KE BERAT BADAN KECIL','y'],['ajaib','BUKAN OBAT AJAIB','r']]},
 {k:'fact',at:'Cuka apel juga',it:[['asam',t=>acidDrop(1),'L',1],['email',t=>tooth(t,1,{}),'R',1],['tenggorokan',t=>throatPain(t,0.9),'C',1]],lb:[['asam','SANGAT ASAM!','r'],['email','KIKIS EMAIL GIGI & PERIH TENGGOROKAN','r']],src:'Sumber: Khezri dkk. (2018); Hill dkk., J Am Diet Assoc (2005)'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Encerkan dulu','encerkan'],['Pakai sedotan','sedotan'],['Jaga pola makan','pola']]},
 {k:'plot',at:'Tapi plot',it:[['tablet',t=>pillBottle(1,'TABLET'),'L',1],['luka',t=>throatPain(t,1),'R',1]],lb:[['tablet','TABLET CUKA APEL...','y'],['luka','NYANGKUT DI KERONGKONGAN & BIKIN LUKA!','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH COBA',ls:'PERNAH',r:'TIM OGAH',rs:'OGAH',lp:t=>vinegarBottle(t,0.5),rp:t=>apple(t,0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
