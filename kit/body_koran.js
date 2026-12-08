// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'BUNGKUS KORAN?',keyWord:'gorengan',hook:t=>gorengan(1.2),card:['GORENGAN','DIBUNGKUS KORAN','AMAN?'],thumb:['GORENGAN','DIBUNGKUS KORAN','AMAN?'],
sec:[{k:'fact',at:'Faktanya',it:[['tinta',t=>newspaper(t,1),'L',1],['timbal',t=>poisonDrop(0.9),'R',1]],lb:[['Faktanya','TINTA KORAN BISA MENGANDUNG TIMBAL','r']]},
 {k:'fact',at:'Kalau kena',it:[['panas',t=>gorengan(1),'L',1],['berminyak',t=>oilDrop(1),'R',1]],lb:[['panas','PANAS + MINYAK = ZAT PINDAH KE MAKANAN','r']]},
 {k:'fact',at:'Sekali-sekali',it:[['menumpuk',t=>poisonDrop(1),'C',1]],lb:[['sering','KALAU SERING, ZAT MENUMPUK DI TUBUH','r']],src:'Sumber: BPOM RI'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Kertas khusus makanan','kertas'],['Bawa wadah sendiri','wadah']]},
 {k:'plot',at:'Tapi plot',it:[['kresek',t=>kresek(t,1),'L',1],['BPOM',t=>xAt(t,at('BPOM'),0,0,1.3),'R',1]],lb:[['kresek','KRESEK HITAM: PLASTIK DAUR ULANG','y'],['BPOM','BPOM LARANG UNTUK MAKANAN!','r']]}],
cta:{at:'Kamu sering',l:'TIM KORAN',ls:'KORAN',r:'TIM KERTAS MAKANAN',rs:'KERTAS',lp:t=>newspaper(t,0.45),rp:t=>gorengan(0.6),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
