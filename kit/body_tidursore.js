// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'TIDUR SORE?',keyWord:'tidur',hook:t=>sunset(t,1),card:['TIDUR SORE','BIKIN PUSING','& LINGLUNG?'],thumb:['TIDUR SORE','BIKIN PUSING','& LINGLUNG?'],
sec:[{k:'fact',at:'Ada benarnya',it:[['Tidur',t=>bed(0,0,1),'C',1],['dalam',t=>zzz(0,-200,t),'C',1]],lb:[['Ada','ADA BENARNYA!','y'],['dalam','KELAMAAN = MASUK TIDUR DALAM','b']]},
 {k:'fact',at:'Kalau bangun',it:[['pusing',t=>sweatFace(t,1),'L',1],['inertia',t=>brain(t,0.9),'R',1]],lb:[['pusing','BERAT, PUSING, LINGLUNG','r'],['inertia','NAMANYA SLEEP INERTIA','b']]},
 {k:'fact',at:'Malamnya',it:[['malam',t=>moonIcon(1),'C',1]],lb:[['susah','MALAMNYA SUSAH TIDUR','r']],src:'Sumber: Sleep Foundation; Mayo Clinic'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Tidur 20–30 menit','dua'],['Sebelum jam 3 sore','sebelum']]},
 {k:'plot',at:'Tapi plot',it:[['menit',t=>stopwatch(t,1),'L',1],['nyetir',t=>car(t,0.9),'R',1]],lb:[['menit','LINGLUNG BISA SAMPAI 30 MENIT','y'],['nyetir','JANGAN LANGSUNG NYETIR!','r']]}],
cta:{at:'Kamu sering',l:'TIM KETIDURAN',ls:'KETIDURAN',r:'TIM MELEK',rs:'MELEK',lp:t=>bed(0,0,0.4),rp:t=>sun(t,0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
