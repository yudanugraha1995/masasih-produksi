// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'MAKAN KUACI?',keyWord:'kuaci',hook:t=>sunflowerSeeds(t,1.6),card:['MAKAN KUACI','BIKIN RADANG','TENGGOROKAN?'],thumb:['MAKAN KUACI','BIKIN RADANG','TENGGOROKAN?'],
sec:[{k:'fact',at:'Faktanya',it:[['virus',t=>virus(t,1.2),'C',1]],lb:[['Faktanya','RADANG PALING SERING DARI VIRUS','b']]},
 {k:'fact',at:'Tapi kuaci',it:[['asin',t=>saltShaker(0.8,'ASIN'),'L',1],['tajam',t=>sunflowerSeeds(t,1.1),'R',1],['tergores',t=>throatPain(t,0.9),'C',1]],lb:[['asin','ASIN, KERING, KULIT TAJAM','y'],['tergores','TENGGOROKAN GATAL / TERGORES','r']]},
 {k:'fact',at:'Biji bunga',it:[['vitamin',t=>sunflowerSeeds(t,1.2),'C',1]],lb:[['vitamin','ADA VITAMIN E & LEMAK BAIK','g']],src:'Sumber: NHS, Sore throat; USDA'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Secukupnya','secukupnya'],['Pilih rendah garam','rendah'],['Banyak minum air','minum']]},
 {k:'plot',at:'Tapi plot',it:[['gigi',t=>tooth(t,1.2,{}),'C',1],['retak',t=>bolt(t,1),'R',1]],lb:[['gigi','BUKA KULIT PAKAI GIGI...','y'],['retak','GIGI DEPAN TERKIKIS & RETAK!','r']]}],
cta:{at:'Kamu bisa',l:'TIM 1 BUNGKUS',ls:'1 BUNGKUS',r:'TIM SEKARUNG',rs:'SEKARUNG',lp:t=>sunflowerSeeds(t,0.6),rp:t=>sunflowerSeeds(t,0.9,12),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
