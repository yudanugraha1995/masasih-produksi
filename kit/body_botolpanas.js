// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'BOTOL DI MOBIL?',keyWord:'botol',hook:t=>drinkBottle(t,1.1),card:['AIR BOTOL','KEPANASAN DI MOBIL','JADI RACUN?'],thumb:['AIR BOTOL','KEPANASAN DI MOBIL','JADI RACUN?'],
sec:[{k:'fact',at:'Faktanya',it:[['suhu',t=>car(t,0.8),'L',1],['plastik',t=>drinkBottle(t,0.9),'R',1]],lb:[['suhu','SUHU TINGGI: SEDIKIT ZAT PLASTIK PINDAH','y']]},
 {k:'fact',at:'Tapi penelitian',it:[['batas',t=>shield(1),'C',1]],lb:[['batas','KADARNYA JAUH DI BAWAH BATAS AMAN','g']],src:'Sumber: Food Chem Toxicol; U.S. FDA'},
 {k:'check',at:'Tetap',title:'Lebih baik:',items:[['Simpan di tempat sejuk','sejuk'],['Hindari sinar matahari','matahari']]},
 {k:'plot',at:'Tapi plot',it:[['ulang',t=>drinkBottle(t,1),'L',1],['bakteri',t=>bacterium(1,'#7BC96F',0,'evil',t),'R',1]],lb:[['ulang','DIISI ULANG BERKALI-KALI TANPA DICUCI','y'],['bakteri','SARANG BAKTERI!','r']]}],
cta:{at:'Kamu suka',l:'TIM ISI ULANG',ls:'ISI ULANG',r:'TIM BOTOL BARU',rs:'BARU',lp:t=>drinkBottle(t,0.5),rp:t=>drinkBottle(t,0.5,'#3BB273'),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
