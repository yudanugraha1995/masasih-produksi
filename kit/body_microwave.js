// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'MICROWAVE?',keyWord:'microwave',hook:t=>microwave(t,0.9),card:['MAKANAN','MICROWAVE','RADIOAKTIF?'],thumb:['MAKANAN','MICROWAVE','RADIOAKTIF?'],
sec:[{k:'fact',at:'Faktanya',it:[['gelombang',t=>microwave(t,0.85),'C',1],['molekul',t=>molecule(0.9),'R',1]],lb:[['Faktanya','GELOMBANG MIKRO GETARKAN MOLEKUL AIR','b']]},
 {k:'fact',at:'Gelombang ini',it:[['pengion',t=>xAt(t,at('pengion'),0,0,1.3),'C',1],['radioaktif',t=>shield(1),'R',1]],lb:[['pengion','BUKAN RADIASI PENGION','g'],['radioaktif','MAKANAN NGGAK JADI RADIOAKTIF','g']]},
 {k:'fact',at:'Begitu',it:[['mati',t=>microwave(t,0.8,false),'C',1]],lb:[['mati','MATI = GELOMBANG LANGSUNG HILANG','b']],src:'Sumber: WHO; U.S. FDA, Microwave ovens'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Aduk biar merata','aduk'],['Jangan nyala kosong','kosong']]},
 {k:'plot',at:'Tapi plot',it:[['wadahnya',t=>plasticBox(t,1),'C',1],['kimia',t=>poisonDrop(1),'R',1]],lb:[['wadahnya','YANG BERISIKO: WADAHNYA','y'],['kimia','PLASTIK SEMBARANGAN LEPAS ZAT KIMIA!','r']]}],
cta:{at:'Kamu tim',l:'TIM MICROWAVE',ls:'MICROWAVE',r:'TIM KOMPOR',rs:'KOMPOR',lp:t=>microwave(t,0.35),rp:t=>flame(t,0.7),aw:'microwave',bw:'kompor',vw:'atau',cw:'Jawab'}});
