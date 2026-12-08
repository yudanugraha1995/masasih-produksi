// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'LUKA + KOPI?',keyWord:'luka',hook:t=>cupCoffee(t,1.1),card:['LUKA DITABURI','BUBUK KOPI','DARAH BERHENTI?'],thumb:['LUKA DITABURI','BUBUK KOPI','DARAH BERHENTI?'],
sec:[{k:'fact',at:'Faktanya',it:[['kopi',t=>cupCoffee(t,0.9),'L',1],['kuman',t=>bacterium(1,'#7BC96F',0,'evil',t),'R',1]],lb:[['Faktanya','BUBUK KOPI NGGAK STERIL','r'],['kuman','BAWA KOTORAN & KUMAN','r']]},
 {k:'fact',at:'Risikonya',it:[['infeksi',t=>wound(t,0.9),'C',1],['tetanus',t=>bacterium(1,'#C77DDB',0,'evil',t),'R',1]],lb:[['infeksi','RISIKO INFEKSI & TETANUS','r']],src:'Sumber: NHS, Cuts and grazes'},
 {k:'check',at:'Cara yang',title:'Cara yang benar:',items:[['Tekan kain bersih 10 menit','tekan'],['Cuci air mengalir','cuci'],['Tutup plester','plester']]},
 {k:'plot',at:'Tapi plot',it:[['ditutup',t=>bandage(t,1),'C',1],['kering',t=>sun(t,0.6),'R',1]],lb:[['ditutup','LUKA DITUTUP & LEMBAP','g'],['cepat','JUSTRU LEBIH CEPAT SEMBUH!','g']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH',ls:'PERNAH',r:'TIM PLESTER',rs:'PLESTER',lp:t=>cupCoffee(t,0.5),rp:t=>bandage(t,0.45),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
