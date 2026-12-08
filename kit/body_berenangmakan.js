// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'BERENANG HABIS MAKAN?',keyWord:'berenang',keySize:76,hook:t=>pool(t,0.9),card:['BERENANG','HABIS MAKAN','BIKIN KRAM?'],thumb:['BERENANG','HABIS MAKAN','BIKIN KRAM?'],
sec:[{k:'fact',at:'Faktanya',it:[['berenang',t=>pool(t,0.75),'C',1],['bukti',t=>xAt(t,at('bukti'),0,0,1.2),'R',1]],lb:[['Faktanya','BELUM ADA BUKTI KUAT','g']]},
 {k:'fact',at:'Palang',it:[['Palang',t=>hospital(t,0.6),'C',1],['satu jam',t=>clockFace(t,0.8,10),'R',1]],lb:[['Palang','ATURAN TUNGGU 1 JAM = MITOS','y']]},
 {k:'fact',at:'Yang mungkin',it:[['begah',t=>stomach(t,1,0.5),'C',1],['porsi',t=>plateDinner(0.7),'R',1]],lb:[['begah','PALING CUMA BEGAH','b']],src:'Sumber: American Red Cross Scientific Advisory Council'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Istirahat sebentar','istirahat'],['Berenang santai dulu','santai']]},
 {k:'plot',at:'Tapi plot',it:[['sendirian',t=>pool(t,0.7,true),'C',1],['anak',t=>babyFace(t,0.6),'R',1]],lb:[['Penyebab','YANG LEBIH BERBAHAYA...','y'],['sendirian','BERENANG SENDIRIAN TANPA PENGAWASAN!','r']]}],
cta:{at:'Kamu pernah',l:'TIM NUNGGU SEJAM',ls:'NUNGGU',r:'TIM LANGSUNG NYEBUR',rs:'LANGSUNG',lp:t=>clockFace(t,0.5,6),rp:t=>pool(t,0.35),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
