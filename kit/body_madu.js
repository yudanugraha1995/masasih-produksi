// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'MADU ASLI?',keyWord:'madu',hook:t=>honeyJar(t,1.1),card:['MADU ASLI','NGGAK BISA','BASI?'],thumb:['MADU ASLI','NGGAK BISA','BASI?'],
sec:[{k:'fact',at:'Ternyata',it:[['Madu',t=>honeyJar(t,1),'C',1],['bener',t=>checkAt(t,at('bener'),0,0,1.2),'C',1]],lb:[['Ternyata','TERNYATA BENER!','g']]},
 {k:'fact',at:'Madu murni',it:[['air',t=>honeyJar(t,0.9),'L',1],['kuman',t=>bacterium(1,'#7BC96F',0,'evil',t),'R',1]],lb:[['air','KADAR AIR RENDAH & ASAM','b'],['hidrogen','ENZIM HASILKAN HIDROGEN PEROKSIDA','y'],['kuman','KUMAN SUSAH HIDUP!','g']]},
 {k:'fact',at:'Arkeolog',it:[['makam',t=>honeyJar(t,0.9),'C',1],['ribuan',t=>bee(t,0.8),'R',1]],lb:[['ribuan','MADU RIBUAN TAHUN DI MAKAM MESIR','y']],src:'Sumber: Smithsonian Magazine; CDC'},
 {k:'check',at:'Biar awet',title:'Biar awet:',items:[['Wadah tertutup rapat','wadah'],['Jangan kemasukan air','air']]},
 {k:'plot',at:'Tapi plot',it:[['bayi',t=>babyFace(t,1),'L',1],['spora',t=>bacterium(1,'#C77DDB',0,'evil',t),'R',1]],lb:[['bayi','JANGAN UNTUK BAYI < 1 TAHUN','r'],['spora','SPORA BOTULISME BAYI!','r']]}],
cta:{at:'Kamu suka',l:'TIM TEH MADU',ls:'TEH',r:'TIM MADU LANGSUNG',rs:'LANGSUNG',lp:t=>glass('tea',t,0.5),rp:t=>honeyJar(t,0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
