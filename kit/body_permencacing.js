// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'PERMEN = CACINGAN?',keyWord:'permen',keySize:80,hook:t=>candy(1.3),card:['KEBANYAKAN','MAKAN PERMEN','BIKIN CACINGAN?'],thumb:['KEBANYAKAN','MAKAN PERMEN','BIKIN CACINGAN?'],
sec:[{k:'fact',at:'Faktanya',it:[['telur',t=>worm(t,1),'C',1],['tangan',t=>hand(t,0.8,{}),'L',1],['air',t=>glass('cold',t,0.7),'R',1]],lb:[['Faktanya','DARI TELUR CACING TERTELAN','r'],['tangan','TANGAN KOTOR, KUKU PANJANG','y']]},
 {k:'fact',at:'Permen nggak',it:[['Permen',t=>candy(1),'L',1],['gigi',t=>tooth(t,1,{}),'R',1]],lb:[['Permen','PERMEN NGGAK ADA CACINGNYA','g'],['gigi','YANG ADA: GIGI BERLUBANG','r']],src:'Sumber: WHO, Soil-transmitted helminths'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Cuci tangan pakai sabun','cuci'],['Potong kuku','kuku'],['Minum obat cacing','obat']]},
 {k:'plot',at:'Tapi plot',it:[['kulit kaki',t=>foot(t,0.9),'C',1],['larva',t=>worm(t,0.8),'R',1]],lb:[['larva','LARVA CACING TAMBANG...','y'],['kulit kaki','MASUK LEWAT KULIT KAKI!','r']]}],
cta:{at:'Kamu dulu',l:'TIM DILARANG',ls:'DILARANG',r:'TIM BEBAS',rs:'BEBAS',lp:t=>candy(0.6),rp:t=>toothbrush(0.6),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
