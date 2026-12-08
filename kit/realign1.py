# Sinkron ulang 1 judul: transkrip Gemini klip pendek raw_<id>.mp3 -> anchor kalimat -> align (dari cut40.py) -> dyk_audio + mksubs.
# usage: python3 realign1.py <id> <naskah_dir> <gemini_clip.json>
import sys,json,re,numpy as np,librosa,subprocess
i,nd,gj=sys.argv[1:4];SR=16000;H=160
src=open('cut40.py').read();exec(src[src.index('def align'):src.index('e=librosa.feature.rms')])
y,_=librosa.load(f'raw_{i}.mp3',sr=SR,mono=True)
e=librosa.feature.rms(y=y,hop_length=H)[0];db=20*np.log10(e+1e-9);thr=np.percentile(db,15)+8
txt=re.sub(r'\[[^\]]*\]\s*','',open(f'{nd}/{i}.txt').read()).split()
norm=lambda z:re.sub(r'[^a-z]','',z.lower());nt=[norm(w) for w in txt]
G=json.load(open(gj));anch=[];ptr=1;pv=0
TT=[float(x['t']) for x in G];DUR_=len(y)/SR
def ser_mmss():
    out=[];pv=0
    for t in TT:
        if t>=100: z=(int(t)//100)*60+t%100
        else:
            m=int(t);f=round((t-m)*100);c=[m*60+f]+([m*60+f//10] if f%10==0 else [])
            ok=[q for q in c if q>=pv-0.3];z=min(ok) if ok else max(c)
        out.append(z);pv=z
    return out
cands={'s':TT,'x10':[t*10 for t in TT],'mmss':ser_mmss()}
def score(S):
    bad=sum(1 for p,q in zip(S,S[1:]) if q<p-0.3)
    return bad*10+abs(S[-1]-(DUR_-3.5))/3+(100 if S[-1]>DUR_+1 else 0)
mode=min(cands,key=lambda k:score(cands[k]));TS=cands[mode];BADTS=score(TS)>12 or TS[-1]<0.6*DUR_
if '-v' in sys.argv: print('mode',mode,[round(z,1) for z in TS])
for gi,x in enumerate(G):
    gt=TS[gi]
    if gi==0: continue
    if gt<pv: continue
    g=[norm(z).replace('enggak','nggak') for z in x['s'].split()[:4]]
    if not g or not g[0]: continue
    hit=None
    for need in (min(3,len(g)),min(2,len(g))):
        for k in range(ptr,min(len(nt)-1,ptr+45)):
            sc=sum(1 for q in range(min(4,len(g),len(nt)-k)) if nt[k+q][:4]==g[q][:4])
            if sc>=need: hit=k;break
        if hit is not None: break
    if hit is not None and (not anch or gt>=anch[-1][1]+0.4): anch.append((hit,gt));ptr=hit+1;pv=gt
anch=[] if BADTS else [(k,t) for k,t in anch if t<DUR_-0.8]
print("ANCH",[(txt[k],round(t,1)) for k,t in anch]) if "-v" in sys.argv else None
ws=align(db,thr,txt,anch)
json.dump({'words':ws},open(f'words_{i}.json','w'),ensure_ascii=False)
o=subprocess.check_output(['python3','dyk_audio.py',i,f'raw_{i}.mp3',f'words_{i}.json','0.3']).decode().strip()
subprocess.check_call(['python3','mksubs.py',f'timing_{i}.json',f'subs_{i}.json'],stdout=subprocess.DEVNULL)
print(i,len(anch),'anchor',o)
