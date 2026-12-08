// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'TAHI LALAT DICABUT?',keyWord:'tahi',keySize:78,hook:t=>moleSkin(t,0.9,{bad:1}),card:['TAHI LALAT','DICABUT','JADI KANKER?'],thumb:['TAHI LALAT','DICABUT','JADI KANKER?'],
sec:[{k:'fact',at:'Faktanya',it:[['dokter',t=>hospital(t,0.6),'L',1],['benar',t=>checkAt(t,at('benar'),0,0,1.2),'R',1]],lb:[['Faktanya','DIANGKAT DOKTER = AMAN','g']]},
 {k:'fact',at:'Yang berbahaya',it:[['dicabut',t=>scissors(t,0.9),'L',1],['infeksi',t=>wound(t,0.8),'R',1]],lb:[['berbahaya','JANGAN CABUT / KOREK SENDIRI!','r']]},
 {k:'fact',at:'Tahi lalat perlu',it:[['diperiksa',t=>magnifier(t,0.9),'L',1],['simetris',t=>moleSkin(t,0.7,{bad:1}),'R',1]],lb:[['simetris','NGGAK SIMETRIS, TEPI NGGAK RATA','y'],['membesar','WARNA CAMPUR, MEMBESAR, BERUBAH','y']],src:'Sumber: American Academy of Dermatology'},
 {k:'plot',at:'Tapi plot',it:[['baru',t=>moleSkin(t,0.9,{bad:2,n:3}),'C',1]],lb:[['melanoma','MELANOMA LEBIH SERING...','y'],['baru','MUNCUL SEBAGAI TAHI LALAT BARU!','r']]}],
cta:{at:'Kamu punya',l:'TIM DI WAJAH',ls:'WAJAH',r:'TIM DI BADAN',rs:'BADAN',lp:t=>faceSkin(t,0.35,{spots:1}),rp:t=>moleSkin(t,0.4,{}),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
