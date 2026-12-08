// NEWFX B21FX P40FX (Style A batch 40)
mkTrend({key:'GIGIT ES BATU?',keyWord:'gigit',hook:t=>iceCube(1.5),card:['SUKA GIGIT','ES BATU','BIKIN GIGI RETAK?'],thumb:['SUKA GIGIT','ES BATU','BIKIN GIGI RETAK?'],
sec:[{k:'fact',at:'Ternyata',it:[['Es',t=>iceCube(1.2),'L',1],['dingin',t=>snowflake(1),'R',1]],lb:[['Ternyata','TERNYATA BISA!','r'],['keras','KERAS & DINGIN','b']]},
 {k:'fact',at:'Saat digigit',it:[['email',t=>tooth(t,1.1,{}),'L',1],['retak',t=>bolt(t,1),'R',1]],lb:[['retak','EMAIL RETAK HALUS, TAMBALAN LEPAS','r'],['ngilu','GIGI NGILU','y']]},
 {k:'fact',at:'Retakan',it:[['melebar',t=>tooth(t,1.1,{}),'C',1]],lb:[['melebar','AWALNYA NGGAK TERASA, LAMA-LAMA MELEBAR','r']],src:'Sumber: American Dental Association'},
 {k:'check',at:'Biar aman',title:'Biar aman:',items:[['Isap sampai cair','isap'],['Jangan dikunyah','dikunyah'],['Ganti es serut','serut']]},
 {k:'plot',at:'Tapi plot',it:[['ngunyah',t=>iceCube(1),'L',1],['zat besi',t=>bloodDrop(1,'Fe'),'R',1]],lb:[['ngunyah','PENGEN NGUNYAH ES TERUS?','y'],['zat besi','TANDA KURANG ZAT BESI / ANEMIA!','r']]}],
cta:{at:'Kamu termasuk',l:'TIM NGUNYAH ES',ls:'NGUNYAH',r:'TIM DIISAP',rs:'ISAP',lp:t=>iceCube(0.7),rp:t=>glass('cold',t,0.5),aw:0.6,bw:1.4,vw:1.0,cw:'Jawab'}});
