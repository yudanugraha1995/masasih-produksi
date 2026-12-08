// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'ES PAS HAID?',keyWord:'es',hook:t=>iceCube(1.5),card:['MINUM ES','PAS HAID','DARAH BEKU?'],thumb:['MINUM ES','PAS HAID','DARAH BEKU?'],
sec:[{k:'myth',at:'Mitos',bubble:'Jangan minum es, nanti darahnya beku!'},
 {k:'fact',at:'Faktanya',it:[['minuman',t=>glass('cold',t,1),'C',1],['membekukan',t=>xAt(t,at('membekukan'),0,0,1.3),'C',1]],lb:[['Faktanya','ES NGGAK BEKUKAN DARAH HAID','g']]},
 {k:'fact',at:'Begitu',it:[['suhu',t=>thermo(t,1.1,0.6),'C',1],['derajat',t=>bigNum(t,at('derajat'),'37°','C',0,0),'R',1]],lb:[['suhu','LANGSUNG JADI SUHU TUBUH ±37°C','b']]},
 {k:'fact',at:'Gumpalan',it:[['Gumpalan',t=>bloodDrop(1),'C',1],['normal',t=>checkAt(t,at('normal'),0,0,1.1),'R',1]],lb:[['Gumpalan','GUMPALAN KECIL ITU NORMAL','g']],src:'Sumber: NHS, Heavy periods; ACOG'},
 {k:'check',at:'Biar nyaman',title:'Biar nyaman:',items:[['Cukup istirahat','istirahat'],['Kompres hangat','kompres']]},
 {k:'plot',at:'Tapi plot',it:[['koin',t=>coin(1.1),'C',1],['dokter',t=>hospital(t,0.5),'R',1]],lb:[['gumpalan','GUMPALAN SEBESAR KOIN + DARAH BANYAK','r'],['dokter','→ PERIKSA KE DOKTER!','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH DILARANG',ls:'PERNAH',r:'TIM NGGAK',rs:'NGGAK',lp:t=>iceCube(0.8),rp:t=>pad(t,0.45),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
