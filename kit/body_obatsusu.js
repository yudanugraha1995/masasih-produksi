// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'OBAT PAKAI SUSU?',keyWord:'obat',hook:t=>pillBottle(1.2,'OBAT'),card:['MINUM OBAT','PAKAI SUSU','LEBIH AMAN?'],thumb:['MINUM OBAT','PAKAI SUSU','LEBIH AMAN?'],
sec:[{k:'fact',at:'Faktanya',it:[['susu',t=>milk(t,1),'L',1],['obat',t=>pillBottle(0.9,'OBAT'),'R',1]],lb:[['Faktanya','BEBERAPA OBAT NGGAK BOLEH + SUSU','r']]},
 {k:'fact',at:'Contohnya',it:[['antibiotik',t=>pillBottle(1,'ANTIBIOTIK'),'C',1]],lb:[['antibiotik','CONTOH: TETRASIKLIN, SIPROFLOKSASIN','y']]},
 {k:'fact',at:'Kalsium',it:[['Kalsium',t=>milk(t,0.9),'L',1],['mengikat',t=>molecule(0.9),'R',1]],lb:[['Kalsium','KALSIUM IKAT OBATNYA','b'],['berkurang','OBAT TERSERAP BERKURANG','r']],src:'Sumber: BPOM; U.S. FDA'},
 {k:'check',at:'Cara',title:'Paling aman:',items:[['Pakai air putih','air putih'],['Ikuti dokter/apoteker','apoteker']]},
 {k:'plot',at:'Tapi plot',it:[['jeruk',t=>grapefruit(t,1),'L',1],['melonjak',t=>bpGauge(t,0.7,0.95),'R',1]],lb:[['jeruk','JUS JERUK BALI...','y'],['melonjak','KADAR OBAT MELONJAK BERLIPAT!','r']]}],
cta:{at:'Kamu biasa',l:'TIM AIR PUTIH',ls:'AIR PUTIH',r:'TIM SUSU / TEH',rs:'SUSU/TEH',lp:t=>glass('cold',t,0.5),rp:t=>milk(t,0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
