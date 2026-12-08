// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'PELIHARA KUCING?',keyWord:'kucing',hook:t=>catBody(t,1),card:['PELIHARA','KUCING','BIKIN MANDUL?'],thumb:['PELIHARA','KUCING','BIKIN MANDUL?'],
sec:[{k:'myth',at:'Anggapan',bubble:'Jangan pelihara kucing, nanti mandul!'},
 {k:'fact',at:'Toxoplasma',it:[['parasit',t=>bacterium(1,'#C77DDB',0,'evil',t),'L',1],['kotoran',t=>litterBox(t,0.9),'R',1]],lb:[['parasit','PARASIT TOXOPLASMA DI KOTORAN','y']]},
 {k:'fact',at:'Faktanya',it:[['terbukti',t=>xAt(t,at('terbukti'),0,0,1.3),'C',1]],lb:[['Faktanya','NGGAK TERBUKTI BIKIN MANDUL','g']]},
 {k:'fact',at:'Yang perlu',it:[['hamil',t=>babyFace(t,0.9),'C',1]],lb:[['hamil','WASPADA: INFEKSI PERTAMA SAAT HAMIL','r'],['janin','BISA BAHAYAKAN JANIN','r']],src:'Sumber: CDC, Toxoplasmosis'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Pakai sarung tangan','sarung'],['Cuci tangan','cuci'],['Bumil minta tolong','hamil']]},
 {k:'plot',at:'Tapi plot',it:[['daging',t=>meat(1),'L',1],['sayur',t=>broccoli(0.9),'R',1]],lb:[['paling','PENULARAN PALING SERING...','y'],['daging','DAGING SETENGAH MATANG & SAYUR KOTOR!','r']]}],
cta:{at:'Kamu tim',l:'TIM KUCING',ls:'KUCING',r:'TIM BELUM PUNYA',rs:'BELUM',lp:t=>catFace(0.6),rp:t=>litterBox(t,0.45),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
