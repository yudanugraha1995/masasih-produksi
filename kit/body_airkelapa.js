// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'AIR KELAPA?',keyWord:'kelapa',hook:t=>coconut(t,1),card:['KERACUNAN','MINUM AIR KELAPA','NETRALKAN RACUN?'],thumb:['AIR KELAPA','NETRALKAN','RACUN?'],
sec:[{k:'myth',at:'Katanya',bubble:'Keracunan? Minum air kelapa!'},
 {k:'fact',at:'Faktanya',it:[['kelapa',t=>coconut(t,0.9),'C',1],['menetralkan',t=>xAt(t,at('menetralkan'),0,0,1.3),'C',1]],lb:[['Faktanya','NGGAK BISA NETRALKAN RACUN','r']]},
 {k:'fact',at:'Air kelapa memang',it:[['elektrolit',t=>coconut(t,0.8),'L',1],['diare',t=>glass('cold',t,0.8),'R',1]],lb:[['elektrolit','ADA ELEKTROLIT & KALIUM','b'],['diare','BANTU GANTI CAIRAN SAAT DIARE','g']]},
 {k:'fact',at:'Tapi untuk',it:[['kimia',t=>poisonDrop(1),'L',1],['fasilitas',t=>hospital(t,0.7),'R',1]],lb:[['keracunan','KERACUNAN BERAT / BISA','r'],['fasilitas','SEGERA KE FASILITAS KESEHATAN!','r']],src:'Sumber: Kemenkes RI; National Kidney Foundation'},
 {k:'plot',at:'Tapi plot',it:[['ginjal',t=>kidney(1.2),'C',1]],lb:[['kaliumnya','KALIUMNYA TINGGI...','y'],['ginjal','PENYAKIT GINJAL HARUS HATI-HATI!','r']]}],
cta:{at:'Kamu suka',l:'TIM AIR KELAPA',ls:'SUKA',r:'TIM NGGAK SUKA',rs:'NGGAK',lp:t=>coconut(t,0.45),rp:t=>glass('cold',t,0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
