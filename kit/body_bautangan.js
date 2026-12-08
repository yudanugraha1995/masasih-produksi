// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'BAU TANGAN?',keyWord:'bau',hook:t=>babyFace(t,1.1),card:['BAYI SERING','DIGENDONG','JADI BAU TANGAN?'],thumb:['BAYI SERING','DIGENDONG','JADI BAU TANGAN?'],
sec:[{k:'fact',at:'Faktanya',it:[['bayi',t=>babyFace(t,0.9),'C',1]],lb:[['Faktanya','BAYI BARU LAHIR BELUM BISA DIMANJA','g']]},
 {k:'fact',at:'Menggendong',it:[['tangisan',t=>babyFace(t,0.8,{cry:true}),'L',1],['aman',t=>shield(0.8),'R',1]],lb:[['tangisan','RESPONS TANGISANNYA','b'],['aman','BIKIN MERASA AMAN & PERCAYA','g']]},
 {k:'fact',at:'Kontak',it:[['Kontak',t=>heart(1.1,t),'C',1],['detak',t=>heart(0.7,t),'R',1]],lb:[['Kontak','KONTAK KULIT BIKIN TENANG','b'],['detak','JANTUNG STABIL, MENYUSU LANCAR','g']],src:'Sumber: IDAI; WHO, Kangaroo mother care'},
 {k:'check',at:'Biar seimbang',title:'Biar seimbang:',items:[['Gendong saat butuh','gendong'],['Kasih waktu bergerak','bergerak']]},
 {k:'plot',at:'Tapi plot',it:[['orang tua',t=>mom({x:0,y:300,s:0.85}),'L',1],['oksitosin',t=>heart(1,t),'R',1]],lb:[['orang tua','ORANG TUA JUGA DAPAT MANFAAT','y'],['oksitosin','HORMON OKSITOSIN BIKIN BAHAGIA!','g']]}],
cta:{at:'Kamu dulu',l:'TIM BAU TANGAN',ls:'BAU TANGAN',r:'TIM MANDIRI',rs:'MANDIRI',lp:t=>babyFace(t,0.45),rp:t=>heart(0.6,t),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
