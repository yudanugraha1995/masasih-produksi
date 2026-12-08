// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'SUNSCREEN DI RUMAH?',keyWord:'sunscreen',keySize:78,hook:t=>lotion(1.2),card:['DI DALAM RUMAH','NGGAK PERLU','SUNSCREEN?'],thumb:['DI DALAM RUMAH','NGGAK PERLU','SUNSCREEN?'],
sec:[{k:'fact',at:'Faktanya',it:[['matahari',t=>sun(t,1),'C',1]],lb:[['dua','ADA 2 SINAR: UVA & UVB','y']]},
 {k:'fact',at:'UVB',it:[['UVB',t=>windowPane(t,0.9),'C',1],['tertahan',t=>shield(0.9),'R',1]],lb:[['UVB','UVB TERTAHAN KACA JENDELA','g']]},
 {k:'fact',at:'Tapi UVA',it:[['menembus',t=>windowPane(t,0.8),'L',1],['mobil',t=>car(t,0.6),'R',1],['keriput',t=>faceSkin(t,0.6,{spots:4}),'C',1]],lb:[['menembus','UVA TEMBUS KACA!','r'],['keriput','KULIT CEPAT KERIPUT & FLEK','r']],src:'Sumber: Gordon & Brieva, NEJM (2012)'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Dekat jendela? Pakai','jendela'],['Lama di mobil? Pakai','mobil']]},
 {k:'plot',at:'Tapi plot',it:[['truk',t=>truck(t,0.9),'C',1],['sebelah',t=>faceSkin(t,0.6,{spots:5,sad:true}),'R',1]],lb:[['truk','SOPIR TRUK MENUA SEBELAH!','r'],['UVA bertahun','KENA UVA BERTAHUN-TAHUN','y']]}],
cta:{at:'Kamu pakai',l:'TIM RAJIN SUNSCREEN',ls:'RAJIN',r:'TIM SKIP',rs:'SKIP',lp:t=>lotion(0.6),rp:t=>sun(t,0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
