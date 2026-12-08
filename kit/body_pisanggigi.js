// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'KULIT PISANG?',keyWord:'kulit',hook:t=>banana(t,1.1,true),card:['GOSOK GIGI','PAKAI KULIT PISANG','BIKIN PUTIH?'],thumb:['GOSOK GIGI','PAKAI KULIT PISANG','BIKIN PUTIH?'],
sec:[{k:'myth',at:'Trik',bubble:'Gosok pakai kulit pisang, gigi langsung putih!'},
 {k:'fact',at:'Faktanya',it:[['kulit',t=>banana(t,0.9,true),'L',1],['bukti',t=>xAt(t,at('bukti'),0,0,1.2),'R',1]],lb:[['Faktanya','BELUM ADA BUKTI ILMIAH','r']]},
 {k:'fact',at:'Kalium',it:[['email',t=>tooth(t,1.1,{}),'C',1]],lb:[['email','NGGAK TEMBUS LAPISAN EMAIL','y']]},
 {k:'fact',at:'Gigi kuning',it:[['kopi',t=>cupCoffee(t,0.8),'L',1],['rokok',t=>cigarette(0.8,0),'R',1]],lb:[['kopi','NODA KOPI, TEH, ROKOK','y']],src:'Sumber: American Dental Association'},
 {k:'check',at:'Biar gigi',title:'Biar gigi sehat:',items:[['Pasta berfluoride','berfluoride'],['Sikat 2x sehari','sehari'],['Ke dokter gigi','periksa']]},
 {k:'plot',at:'Tapi plot',it:[['email',t=>tooth(t,1,{}),'L',1],['keras',t=>toothbrush(1,-20),'R',1]],lb:[['kuning','MAKIN LAMA MAKIN KUNING...','y'],['keras','EMAIL MENIPIS: SIKAT KEKERASAN!','r']]}],
cta:{at:'Kamu pernah',l:'TIM PERNAH COBA',ls:'PERNAH',r:'TIM ODOL AJA',rs:'ODOL',lp:t=>banana(t,0.45,true),rp:t=>toothbrush(0.6),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
