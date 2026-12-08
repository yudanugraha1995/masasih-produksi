# Potong audio gabungan (20 narasi berurutan, tiap narasi mulai "Woyyy") per judul TANPA ElevenLabs.
# usage: python3 cut40.py <part.mp3> <gemini.json> <template.npy> <naskah_dir> [extra_start_detik ...]
# gemini.json = transkrip kalimat Gemini [{t,s}] (t detik atau MMSS kalau >=100). Urutan narasi = urutan meta.json.
# Output per id: raw_<id>.mp3, words_<id>.json (timing kata = teks naskah disebar proporsional ke frame bersuara), lalu dyk_audio + mksubs.
import sys,json,re,numpy as np,librosa,subprocess
part,gj,tp,nd=sys.argv[1:5];extra=[float(x) for x in sys.argv[5:]];SR=16000;H=160
J=json.load(open(gj))
conv=lambda v:(int(v)//100)*60+(v-int(v)//100*100) if v>=100 else v
GT=[];pv=0
for x in J:
    v=float(x['t']);c=[v,conv(v)];ok=[z for z in c if pv-0.5<=z<=pv+25];z=min(ok) if ok else min([z for z in c if z>=pv] or [pv]);GT.append((z,x['s']));pv=z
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

def align(seg_db,thr,txt,anch=None):
    """Kunci awal tiap kalimat ke onset bicara setelah jeda nyata, lalu sebar kata dalam kalimat ke frame bersuara."""
    v=seg_db>thr;n=len(v);fr=H/SR
    # onset kandidat: frame bersuara pertama setelah jeda >=0.16s
    on=[];k=0;PL={}
    first=int(np.argmax(v)) if v.any() else 0
    while k<n:
        if not v[k]:
            j=k
            while j<n and not v[j]: j+=1
            if (j-k)*fr>=0.16 and j<n: on.append(j);PL[j]=(j-k)*fr
            k=j
        else: k+=1
    # kalimat
    sent=[];cur=[]
    for w in txt:
        cur.append(w)
        if re.search(r'[.!?]["\']?$',w) or w.endswith('...'): sent.append(cur);cur=[]
    if cur: sent.append(cur)
    L=np.array([sum(len(re.sub(r'[^\w]','',w))+1.5 for w in s) for s in sent],float)
    vf=np.nonzero(v)[0];cv=np.cumsum(v)
    tot=cv[-1] if len(cv) else 1
    exp=np.concatenate([[0],np.cumsum(L)])/L.sum()*tot  # target posisi (dalam frame bersuara) tiap awal kalimat
    # DP: pilih onset utk kalimat 2..m, monoton, minimalkan selisih posisi bersuara
    m=len(sent);C=[c for c in on if c>first]
    cvC=[cv[c-1] for c in C]
    INF=1e18;dp=[[INF]*(len(C)+1) for _ in range(m)];bk=[[-1]*(len(C)+1) for _ in range(m)]
    dp[0][0]=0  # index 0 = 'first'
    pos=[first]+C;cvp=[0]+cvC
    for si in range(1,m):
        for j in range(1,len(pos)):
            best=INF;bi=-1
            for i in range(0,j):
                if dp[si-1][i]<INF:
                    c=dp[si-1][i]+(cvp[j]-exp[si])**2
                    if c<best:best=c;bi=i
            dp[si][j]=best;bk[si][j]=bi
    if m>1 and len(pos)>=m:
        j=min(range(1,len(pos)),key=lambda j:dp[m-1][j]+0);B=[j]
        for si in range(m-1,0,-1): j=bk[si][j];B.append(j)
        B=B[::-1];starts=[pos[b] for b in B]
    else: starts=[first]+[int(vf[min(len(vf)-1,int(e))]) for e in exp[1:m]]
    # anchor Gemini: (indeks kata, detik relatif) -> kunci ke onset terdekat dalam [T-0.2, T+1.3]
    if anch:
        bounds={0:first}
        for wi,T in anch:
            cand=[c for c in on if T-0.15<=c*fr<=T+1.15]
            bounds[wi]=max(cand,key=lambda c:PL.get(c,0)-0.25*abs(c*fr-(T+0.5))) if cand else int((T+0.45)/fr)
        si=0;idx=0;sst=[]
        for s_ in sent: sst.append(idx);idx+=len(s_)
        ks=sorted(bounds)
        # pecah ulang jadi frasa berdasarkan anchor
        flat=[w for s_ in sent for w in s_];sent=[];starts=[]
        for q,k0 in enumerate(ks):
            k1=ks[q+1] if q+1<len(ks) else len(flat)
            if k1<=k0: continue
            sent.append(flat[k0:k1]);starts.append(bounds[k0])
        for q in range(1,len(starts)): starts[q]=max(starts[q],starts[q-1]+1)
    ends=starts[1:]+[n]
    ws=[]
    for s_,a_,b_ in zip(sent,starts,ends):
        f=[x for x in range(a_,b_) if v[x]] or list(range(a_,max(a_+1,b_)))
        wl=np.array([len(re.sub(r'[^\w]','',w))+1.5 for w in s_],float);cum=np.concatenate([[0],np.cumsum(wl)])/wl.sum()
        for k2,w in enumerate(s_):
            st=f[min(len(f)-1,int(cum[k2]*(len(f)-1)))]*fr;en=f[min(len(f)-1,int(cum[k2+1]*(len(f)-1)))]*fr
            ws.append({'text':w,'start':round(st,3),'end':round(max(st+0.08,en-0.02),3),'type':'word'})
    return ws
e=librosa.feature.rms(y=y,hop_length=H)[0];db=20*np.log10(e+1e-9);thr=np.percentile(db,15)+8
for n,i in enumerate(ids):
    t0=max(0,st[n]-0.08);t1=st[n+1]-0.05 if n+1<len(st) else dur
    # potong ekor hening
    a,b=int(t0*SR/H),int(t1*SR/H);v=db[a:b]>thr
    lastv=a+np.nonzero(v)[0][-1] if v.any() else b;t1=min(t1,lastv*H/SR+0.35)
    subprocess.check_call(['ffmpeg','-y','-v','error','-ss',f'{t0:.3f}','-to',f'{t1:.3f}','-i',part,'-b:a','192k',f'raw_{i}.mp3'])
    txt=re.sub(r'\[[^\]]*\]\s*','',open(f'{nd}/{i}.txt').read()).split()
    norm=lambda z:re.sub(r'[^a-z]','',z.lower())
    nt=[norm(w) for w in txt];anch=[];ptr=1
    for (gt,gs) in GT:
        if not (t0+0.3<=gt<=t1-0.5): continue
        g3=[norm(z) for z in gs.split()[:3]]
        for k in range(ptr,len(nt)-2):
            if nt[k:k+2]==g3[:2] or (nt[k]==g3[0] and len(g3)>1 and nt[k+1][:3]==g3[1][:3]): anch.append((k,gt-t0));ptr=k+1;break
    ws=align(db[a:int(t1*SR/H)],thr,txt,anch)
    json.dump({'words':ws},open(f'words_{i}.json','w'),ensure_ascii=False)
    o=subprocess.check_output(['python3','dyk_audio.py',i,f'raw_{i}.mp3',f'words_{i}.json','0.3']).decode().strip()
    subprocess.check_call(['python3','mksubs.py',f'timing_{i}.json',f'subs_{i}.json'],stdout=subprocess.DEVNULL)
    print(f'{n+1:2d} {i:14s} {t0:7.2f}-{t1:7.2f}  {o}')
