// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'TELUR KAMPUNG?',keyWord:'telur',hook:t=>egg(1.2),card:['TELUR KAMPUNG','LEBIH BERGIZI','DARI TELUR BIASA?'],thumb:['TELUR KAMPUNG','LEBIH BERGIZI','DARI TELUR BIASA?'],
sec:[{k:'fact',at:'Faktanya',it:[['kampung',t=>egg(0.8),'L',1],['ras',t=>egg(1),'R',1]],lb:[['Faktanya','GIZI UTAMA HAMPIR SAMA','g'],['protein','PROTEIN, LEMAK, VITAMIN','b']]},
 {k:'fact',at:'Telur ayam kampung biasanya',it:[['kecil',t=>egg(0.7),'L',1],['butir',t=>egg(1.05),'R',1]],lb:[['kecil','LEBIH KECIL','y'],['butir','PER BUTIR GIZINYA BISA LEBIH SEDIKIT','y']]},
 {k:'fact',at:'Perbedaan',it:[['pakan',t=>chicken(t,1),'C',1]],lb:[['pakan','BEDA KECIL KARENA PAKAN AYAM','b']],src:'Sumber: TKPI Kemenkes RI; USDA'},
 {k:'check',at:'Biar hemat',title:'Biar hemat & sehat:',items:[['Pilih yang segar','segar'],['Cangkang bersih','cangkangnya'],['Masak matang','matang']]},
 {k:'plot',at:'Tapi plot',it:[['oranye',t=>friedEgg(1),'L',1],['jagung',t=>corn(t,1),'R',1]],lb:[['oranye','KUNING OREN PEKAT BUKAN TANDA BERGIZI','y'],['jagung','TAPI KARENA PAKAN: JAGUNG / PEWARNA!','r']]}],
cta:{at:'Kamu tim',l:'TIM KAMPUNG',ls:'KAMPUNG',r:'TIM BIASA',rs:'BIASA',lp:t=>chicken(t,0.45),rp:t=>egg(0.6),aw:'kampung',bw:'biasa',vw:'atau',cw:'Jawab'}});
