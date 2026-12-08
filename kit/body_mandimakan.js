// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'MANDI HABIS MAKAN?',keyWord:'mandi',hook:t=>shower(t,1.1),card:['MANDI','HABIS MAKAN','PERUT SAKIT?'],thumb:['MANDI','HABIS MAKAN','PERUT SAKIT?'],
sec:[{k:'myth',at:'Katanya',bubble:'Habis makan jangan mandi, nanti sakit perut!'},
 {k:'fact',at:'Faktanya',it:[['aliran',t=>bloodDrop(1),'L',1],['kulit',t=>shower(t,0.8),'R',1],['kecil',t=>checkAt(t,at('kecil'),0,0,1.2),'C',1]],lb:[['Faktanya','ALIRAN DARAH KE KULIT NAIK SEDIKIT','b'],['kecil','EFEKNYA KECIL BUAT ORANG SEHAT','g']]},
 {k:'fact',at:'Kalau perut',it:[['banyak',t=>plateDinner(0.9),'C',1],['cepat',t=>clockFace(t,0.8,12),'R',1]],lb:[['banyak','BIASANYA KARENA KEBANYAKAN MAKAN','y']],src:'Sumber: Harvard Health Publishing'},
 {k:'check',at:'Biar nyaman',title:'Biar nyaman:',items:[['Kasih jeda sebentar','jeda'],['Hindari air terlalu panas','panas']]},
 {k:'plot',at:'Tapi plot',it:[['rebahan',t=>bed(0,0,0.9),'C',1],['asam',t=>acidDrop(1),'R',1]],lb:[['rebahan','LANGSUNG REBAHAN HABIS MAKAN','y'],['asam','ASAM LAMBUNG BISA NAIK!','r']]}],
cta:{at:'Kamu biasa',l:'TIM MANDI DULU',ls:'SEBELUM',r:'TIM MAKAN DULU',rs:'SESUDAH',lp:t=>shower(t,0.45),rp:t=>plateDinner(0.45),aw:'sebelum',bw:'sesudah',vw:'atau',cw:'Jawab'}});
