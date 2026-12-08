// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'MINUM PAS MAKAN?',keyWord:'minum',hook:t=>glass('cold',t,1.2),card:['MINUM AIR','PAS MAKAN','BIKIN BUNCIT?'],thumb:['MINUM AIR','PAS MAKAN','BIKIN BUNCIT?'],
sec:[{k:'myth',at:'Katanya',bubble:'Air bikin asam lambung encer!'},
 {k:'fact',at:'Faktanya',it:[['lambung',t=>stomach(t,1,0.3),'C',1],['menyesuaikan',t=>checkAt(t,at('menyesuaikan'),0,0,1.2),'R',1]],lb:[['Faktanya','LAMBUNG BISA MENYESUAIKAN','g'],['nggak merusak','NGGAK MERUSAK PENCERNAAN','g']]},
 {k:'fact',at:'Air malah',it:[['melunakkan',t=>glass('cold',t,0.9),'L',1],['makanan',t=>plateDinner(0.8),'R',1]],lb:[['melunakkan','AIR BANTU LUNAKKAN MAKANAN','b']]},
 {k:'fact',at:'Perut terasa',it:[['begah',t=>stomach(t,1,0.6),'C',1],['cepat',t=>clockFace(t,0.8,12),'R',1]],lb:[['begah','BEGAH = MAKAN KECEPATAN / KEBANYAKAN','y']],src:'Sumber: Mayo Clinic; Dennis dkk., Obesity (2010)'},
 {k:'check',at:'Biar nyaman',title:'Biar nyaman:',items:[['Minum secukupnya','secukupnya'],['Kunyah pelan-pelan','kunyah']]},
 {k:'plot',at:'Tapi plot',it:[['segelas',t=>glass('cold',t,1),'L',1],['sedikit',t=>plateDinner(0.7),'R',1]],lb:[['segelas','SEGELAS AIR SEBELUM MAKAN','b'],['kenyang','= LEBIH CEPAT KENYANG!','g']]}],
cta:{at:'Kamu biasa',l:'TIM SEBELUM MAKAN',ls:'SEBELUM',r:'TIM SESUDAH MAKAN',rs:'SESUDAH',lp:t=>glass('cold',t,0.5),rp:t=>plateDinner(0.45),aw:'sebelum',bw:'sesudah',vw:'saat',cw:'Jawab'}});
