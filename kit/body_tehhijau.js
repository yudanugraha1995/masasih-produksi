// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'TEH HIJAU?',keyWord:'teh',hook:t=>glass('tea',t,1.2),card:['MINUM','TEH HIJAU','BIKIN KURUS?'],thumb:['MINUM','TEH HIJAU','BIKIN KURUS?'],
sec:[{k:'fact',at:'Faktanya',it:[['katekin',t=>teaLeaf(1.3),'L',1],['pembakaran',t=>flame(t,1),'R',1]],lb:[['Faktanya','KATEKIN & KAFEIN','g'],['pembakaran','SEDIKIT NAIKKAN PEMBAKARAN ENERGI','y']]},
 {k:'fact',at:'Tapi efeknya',it:[['kurus',t=>scaleWeight(t,1,'?'),'C',1],['olahraga',t=>runner(t,0.6),'R',1]],lb:[['kecil','EFEKNYA KECIL BANGET','r'],['olahraga','TETAP BUTUH POLA MAKAN & OLAHRAGA','b']]},
 {k:'fact',at:'Teh hijau tetap',it:[['pengganti',t=>glass('tea',t,0.9),'L',1],['manis',t=>sodaCan(t,0.8),'R',1]],lb:[['pengganti','BAGUS GANTI MINUMAN MANIS','g']],src:'Sumber: Jurgens dkk., Cochrane review (2012)'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Tanpa / sedikit gula','gula'],['Jangan kebanyakan','kebanyakan']]},
 {k:'plot',at:'Tapi plot',it:[['kemasan',t=>drinkBottle(t,0.8,'#3BB273','TEH HIJAU'),'L',1],['sendok',t=>sugarSpoon(1),'R',1]],lb:[['kemasan','TEH HIJAU KEMASAN...','y'],['sendok','GULA 2–3 SENDOK MAKAN PER BOTOL!','r']]}],
cta:{at:'Kamu tim',l:'TIM TEH HIJAU',ls:'HIJAU',r:'TIM TEH MANIS',rs:'MANIS',lp:t=>teaLeaf(0.7),rp:t=>iceTea(t,0.5),aw:'hijau',bw:'manis',vw:'atau',cw:'Jawab'}});
