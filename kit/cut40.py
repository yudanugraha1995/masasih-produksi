# Potong audio gabungan (20 narasi berurutan, tiap narasi mulai "Woyyy") per judul TANPA ElevenLabs.
# usage: python3 cut40.py <part.mp3> <gemini.json> <template.npy> <naskah_dir> [extra_start_detik ...]
# gemini.json = transkrip kalimat Gemini [{t,s}] (t detik atau MMSS kalau >=100). Urutan narasi = urutan meta.json.
# Output per id: raw_<id>.mp3, words_<id>.json (timing kata = teks naskah disebar proporsional ke frame bersuara), lalu dyk_audio + mksubs.
import sys,json,re,numpy as np,librosa,subprocess
part,gj,tp,nd=sys.argv[1:5];extra=[float(x) for x in sys.argv[5:]];SR=16000;H=160
J=json.load(open(gj))
conv=lambda v:(int(v)//100)*60+(v-int(v)//100*100) if v>=100 else v
W=[];prev=-30
for x in J:
    if 'woy' not in x['s'].lower(): continue
    v=float(x['t']);c=[v,conv(v)]
    ok=[z for z in c if prev+20<=z<=prev+95]
    z=min(ok) if ok else min([z for z in c if z>prev] or [v]);W.append(z);prev=z
W=sorted(W+extra)
ids=list(json.load(open(f'{nd}/meta.json')))
assert len(W)==len(ids),(len(W),len(ids))
y,_=librosa.load(part,sr=SR,mono=True);dur=len(y)/SR
M=librosa.feature.mfcc(y=y,sr=SR,n_mfcc=20,hop_length=H,n_fft=512)[1:];M=(M-M.mean(1,keepdims=True))/(M.std(1,keepdims=True)+1e-6)
Tm=np.load(tp);Lt=Tm.shape[1];Tn=(Tm-Tm.mean())/Tm.std()
def ts(fr):
    w=M[:,fr:fr+Lt];w=(w-w.mean())/(w.std()+1e-6);return float((w*Tn).sum()/Tn.size)
st=[]
for t in W:
    lo=max(0,int((t-4)*SR/H));hi=min(M.shape[1]-Lt,int((t+4)*SR/H));sc=[ts(f) for f in range(lo,hi)];st.append((lo+int(np.argmax(sc)))*H/SR)
e=librosa.feature.rms(y=y,hop_length=H)[0];db=20*np.log10(e+1e-9);thr=np.percentile(db,15)+8
for n,i in enumerate(ids):
    t0=max(0,st[n]-0.08);t1=st[n+1]-0.05 if n+1<len(st) else dur
    # potong ekor hening
    a,b=int(t0*SR/H),int(t1*SR/H);v=db[a:b]>thr
    lastv=a+np.nonzero(v)[0][-1] if v.any() else b;t1=min(t1,lastv*H/SR+0.35)
    subprocess.check_call(['ffmpeg','-y','-v','error','-ss',f'{t0:.3f}','-to',f'{t1:.3f}','-i',part,'-b:a','192k',f'raw_{i}.mp3'])
    txt=re.sub(r'\[[^\]]*\]\s*','',open(f'{nd}/{i}.txt').read()).split()
    # frame bersuara di segmen
    seg=db[a:int(t1*SR/H)]>thr;vf=np.nonzero(seg)[0]
    wl=np.array([len(re.sub(r'[^\w]','',w))+1.5 for w in txt],float);cum=np.concatenate([[0],np.cumsum(wl)])/wl.sum()
    def at(p):k=min(len(vf)-1,int(p*(len(vf)-1)));return vf[k]*H/SR
    ws=[]
    for k,w in enumerate(txt):
        s=at(cum[k]);en=max(s+0.08,at(cum[k+1])-0.02);ws.append({'text':w,'start':round(s,3),'end':round(en,3),'type':'word'})
    json.dump({'words':ws},open(f'words_{i}.json','w'),ensure_ascii=False)
    o=subprocess.check_output(['python3','dyk_audio.py',i,f'raw_{i}.mp3',f'words_{i}.json','0.3']).decode().strip()
    subprocess.check_call(['python3','mksubs.py',f'timing_{i}.json',f'subs_{i}.json'],stdout=subprocess.DEVNULL)
    print(f'{n+1:2d} {i:14s} {t0:7.2f}-{t1:7.2f}  {o}')
