# Loop: tiap video batch 7 Des yang FINAL -> upload Cloudinary (signature pra-tanda) -> ganti slot Repliz (rp_replace.py), urut sesuai urutan selesai.
import json,subprocess,time,re,glob,sys,os
sig={s['upload_params']['public_id'].split('/')[1]:s for s in json.load(open(sys.argv[1]))}
logs=sys.argv[2:]
while True:
    st=json.load(open('rp40_state.json'))['done']
    fin=[];fail=[]
    for l in logs:
        for line in open(l):
            m=re.match(r'(FINAL|FAIL) (\S+)',line)
            if m: (fin if m.group(1)=='FINAL' else fail).append(m.group(2))
    todo=[i for i in fin if i not in st]
    for i in todo:
        s=sig.get(i)
        if not s: print('TANPA_SIGN',i,flush=True);continue
        if time.time()-s['upload_params']['timestamp']>3300: print('SIGN_KADALUARSA',i,flush=True);sys.exit(2)
        json.dump([s],open('_one.json','w'))
        print(subprocess.run(['python3','cldup.py','_one.json'],capture_output=True,text=True).stdout.strip()[:120],flush=True)
        print(subprocess.run(['python3','rp_replace.py',i],capture_output=True,text=True).stdout.strip(),flush=True)
    if len(fin)+len(fail)>=40 and not todo: print('SELESAI',len(fin),'fail',fail,flush=True);break
    time.sleep(30)
