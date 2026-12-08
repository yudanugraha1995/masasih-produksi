// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'KEBANYAKAN PEPAYA?',keyWord:'pepaya',hook:t=>papaya(t,1),card:['KEBANYAKAN','MAKAN PEPAYA','KULIT KUNING?'],thumb:['KEBANYAKAN','MAKAN PEPAYA','KULIT KUNING?'],
sec:[{k:'fact',at:'Ternyata',it:[['Ternyata',t=>papaya(t,0.9),'C',1],['karotenemia',t=>hand(t,0.9,{}),'R',1]],lb:[['Ternyata','TERNYATA BISA!','r'],['karotenemia','NAMANYA KAROTENEMIA','y']]},
 {k:'fact',at:'Pepaya, wortel',it:[['wortel',t=>carrot(0.8),'L',1],['beta',t=>papaya(t,0.7),'R',1],['telapak',t=>hand(t,0.9,{}),'C',1]],lb:[['beta','BETA KAROTEN NUMPUK DI KULIT','y'],['telapak','TELAPAK TANGAN & KAKI','y']]},
 {k:'fact',at:'Kabar',it:[['Kabar',t=>checkAt(t,at('Kabar'),0,0,1.3),'C',1]],lb:[['Kabar','NGGAK BAHAYA, BISA HILANG SENDIRI','g']],src:'Sumber: DermNet, Carotenaemia'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Buah & sayur beragam','beragam'],['Variasikan warnanya','warnanya']]},
 {k:'plot',at:'Tapi plot',it:[['mata',t=>eyeBall(t,1.1),'C',1],['dokter',t=>hospital(t,0.5),'R',1]],lb:[['putih','KALAU PUTIH MATA YANG KUNING...','y'],['hati','TANDA MASALAH HATI, KE DOKTER!','r']]}],
cta:{at:'Kamu tim',l:'TIM PEPAYA',ls:'PEPAYA',r:'TIM MANGGA',rs:'MANGGA',lp:t=>papaya(t,0.45),rp:t=>ico('🥭',0.5),aw:'pepaya',bw:'mangga',vw:'atau',cw:'Jawab'}});
