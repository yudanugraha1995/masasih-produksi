// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'TELUR MENTAH?',keyWord:'telur',hook:t=>egg(1.3),card:['MAKAN','TELUR MENTAH','BIKIN KUAT?'],thumb:['MAKAN','TELUR MENTAH','BIKIN KUAT?'],
sec:[{k:'fact',at:'Faktanya',it:[['matang',t=>friedEgg(1.1),'C',1]],lb:[['Faktanya','TELUR MATANG LEBIH MUDAH DISERAP','g']]},
 {k:'fact',at:'Penelitian',it:[['sembilan',t=>bigNum(t,at('sembilan'),'90%','matang',0,0),'L',1],['lima',t=>bigNum(t,at('lima'),'50%','mentah',0,0),'R',1]],lb:[['Penelitian','PENYERAPAN PROTEIN','b']]},
 {k:'fact',at:'Telur mentah juga',it:[['Salmonella',t=>bacterium(1.2,'#E5383B',0,'evil',t),'C',1],['diare',t=>toilet(0.6),'R',1]],lb:[['Salmonella','RISIKO BAKTERI SALMONELLA','r']],src:'Sumber: Evenepoel dkk., J Nutr (1998)'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Masak sampai matang','matang']]},
 {k:'plot',at:'Tapi plot',it:[['avidin',t=>egg(1),'L',1],['biotin',t=>hairs(t,0.9,0),'R',1]],lb:[['avidin','PUTIH TELUR MENTAH: AVIDIN','y'],['biotin','HAMBAT BIOTIN (KULIT & RAMBUT)!','r']]}],
cta:{at:'Kamu tim',l:'TIM SETENGAH MATANG',ls:'SETENGAH',r:'TIM MATANG',rs:'MATANG',lp:t=>egg(0.55),rp:t=>friedEgg(0.55),aw:'setengah',bw:'matang?',vw:'atau',cw:'Jawab'}});
