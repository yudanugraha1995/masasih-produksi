// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'TIDUR MIRING KIRI?',keyWord:'miring',hook:t=>pillow(1.2),card:['TIDUR MIRING','KE KIRI','LEBIH SEHAT?'],thumb:['TIDUR MIRING','KE KIRI','LEBIH SEHAT?'],
sec:[{k:'fact',at:'Faktanya',it:[['asam',t=>stomach(t,1,0.5),'C',1],['malam',t=>moonIcon(1),'R',1]],lb:[['Faktanya','KURANGI GEJALA ASAM LAMBUNG','g'],['lambung jadi','LAMBUNG LEBIH RENDAH DARI KERONGKONGAN','b']]},
 {k:'fact',at:'Ibu hamil',it:[['Ibu',t=>mom({x:0,y:300,s:0.9}),'C',1],['aliran',t=>heart(1,t),'R',1]],lb:[['Ibu','IBU HAMIL DISARANKAN MIRING KIRI','b']]},
 {k:'fact',at:'Buat orang sehat',it:[['nyaman',t=>bed(0,0,0.9),'C',1]],lb:[['nyaman','YANG PENTING NYAMAN & NYENYAK','g']],src:'Sumber: Sleep Foundation; ACOG'},
 {k:'plot',at:'Tapi plot',it:[['telentang',t=>bed(0,0,0.9),'C',1],['ngorok',t=>zzz(0,0,t),'R',1]],lb:[['telentang','TIDUR TELENTANG...','y'],['ngorok','NGOROK MAKIN KERAS!','r']]}],
cta:{at:'Kamu tim',l:'TIM MIRING',ls:'MIRING',r:'TIM TELENTANG',rs:'TELENTANG',lp:t=>pillow(0.6),rp:t=>bed(0,0,0.4),aw:'miring',bw:'telentang',vw:'atau',cw:'Jawab'}});
