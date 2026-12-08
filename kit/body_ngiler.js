// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'NGILER PAS TIDUR?',keyWord:'ngiler',keySize:80,hook:t=>pillow(1.2,true),card:['NGILER','TANDA TIDUR','NYENYAK?'],thumb:['NGILER','TANDA TIDUR','NYENYAK?'],
sec:[{k:'fact',at:'Faktanya',it:[['mulut',t=>yawnFace(t,1),'C',1]],lb:[['Faktanya','MULUT TERBUKA SAAT TIDUR','b'],['miring','TIDUR MIRING / TENGKURAP','y']]},
 {k:'fact',at:'Ngiler memang',it:[['nyenyak',t=>bed(0,0,1),'C',1],['bukan',t=>xAt(t,at('bukan'),0,0,1.2),'R',1]],lb:[['bukan','BUKAN TANDA TIDUR BERKUALITAS','r']],src:'Sumber: Cleveland Clinic; Sleep Foundation'},
 {k:'check',at:'Biar nggak',title:'Biar nggak sering ngiler:',items:[['Tidur telentang','telentang'],['Hidung tetap lega','hidung']]},
 {k:'plot',at:'Tapi plot',it:[['hidung',t=>nose(t,1),'L',1],['debu',t=>dust(t,1),'R',1],['bantal',t=>pillow(0.8,true),'C',1]],lb:[['hidung','HIDUNG TERSUMBAT...','y'],['alergi','ALERGI DEBU DI BANTAL!','r']]}],
cta:{at:'Kamu pernah',l:'TIM BANTAL BASAH',ls:'BASAH',r:'TIM KERING',rs:'KERING',lp:t=>pillow(0.55,true),rp:t=>pillow(0.55),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
