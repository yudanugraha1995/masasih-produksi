# Siapkan data post Repliz utk 40 video batch 7 Des: judul (meta.json), deskripsi dari narasi, slot.
import json,re,sys,datetime as dt
sys.path.insert(0,'cfg40');from cfg import C
ids=[];T={}
for d in ['b1207','b1207b']:
    m=json.load(open(f'../naskah/{d}/meta.json'))
    for i,v in m.items(): ids.append(i);T[i]=(v['t'],re.sub(r'\[[^\]]*\]\s*','',open(f'../naskah/{d}/{i}.txt').read()).strip())
def desc(i):
    t,s=T[i];o=C[i]
    s=s.replace('Woyyy!! ','')
    hook=s.split('?')[0]+'? Masa sih?'
    body=s[s.find('?!')+2:].strip() if '?!' in s else s
    k=body.find('Tapi plot twist-nya!');main=body[:k].strip();rest=body[k+len('Tapi plot twist-nya!'):].strip()
    q=rest[:rest.find('Jawab')].strip()
    twist=q[:q.rfind('!')+1] if '!' in q else q
    ques=q[len(twist):].strip()
    tag=re.sub(r'[^A-Za-z]','',o['key'].title())[:20]
    return (f"{hook}\n\n{main}\n\n🤯 Plot twist: {twist}\n\n💬 {ques} Jawab di komentar ya!\n🔔 Subscribe biar nggak ketinggalan fakta Masa Sih berikutnya.\n\n📚 {o.get('src','')}\n\nVideo ini untuk edukasi, bukan pengganti saran dokter.\n\n#MasaSih #FaktaUnik #{tag} #Shorts")
if __name__=='__main__':
    out={i:{'title':T[i][0],'description':desc(i)} for i in ids}
    json.dump(out,open('rp40_posts.json','w'),ensure_ascii=False,indent=1)
    print(len(out));print(out['airpanas']['description'])
