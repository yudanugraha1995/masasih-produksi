// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'KERAMAS PAS HAID?',keyWord:'keramas',hook:t=>shower(t,1.1),card:['KERAMAS','PAS HAID','NGGAK BOLEH?'],thumb:['KERAMAS','PAS HAID','NGGAK BOLEH?'],
sec:[{k:'myth',at:'Katanya',bubble:'Keramas bikin haid berhenti!'},
 {k:'fact',at:'Faktanya',it:[['keramas',t=>shower(t,0.9),'L',1],['hubungan',t=>xAt(t,at('hubungan'),0,0,1.2),'R',1]],lb:[['Faktanya','NGGAK ADA HUBUNGANNYA','g']]},
 {k:'fact',at:'Mandi dan',it:[['segar',t=>soapBar(t,0.9),'C',1],['pegal',t=>thermo(t,0.8,0.5),'R',1]],lb:[['segar','MALAH LEBIH SEGAR & BERSIH','y'],['pegal','AIR HANGAT REDAKAN PEGAL','b']],src:'Sumber: NHS, Periods'},
 {k:'check',at:'Biar nyaman',title:'Biar nyaman:',items:[['Pakai air hangat','hangat'],['Keringkan rambut','keringkan']]},
 {k:'plot',at:'Tapi plot',it:[['pembalut',t=>pad(t,0.9),'C',1],['jam',t=>clockFace(t,0.8,10),'R',1]],lb:[['pembalut','GANTI PEMBALUT TIAP 4–6 JAM!','r'],['gatal','BIAR NGGAK GATAL & IRITASI','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH DILARANG',ls:'PERNAH',r:'TIM NGGAK',rs:'NGGAK',lp:t=>shower(t,0.45),rp:t=>soapBar(t,0.45),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
