# Ganti post Masa Sih "Pernah Gak Sih" yang pending di Repliz dengan video batch 7 Des (user 8 Des: "replace semua").
# usage: python3 rp_replace.py <id> [<id> ...]   (video sudah ada di kit/cloudinary_urls.json)
# Tiap id -> slot terdekat (>= sekarang+8 mnt) yg masih berisi post lama, atau slot tambahan pola 07/09/11/12/13/15/17/19/20/21 WITA.
# Buat post baru dulu, baru hapus post lama. State: rp40_state.json.
import json,sys,subprocess,datetime as dt,os
ACC='6b13cad0bef4036675158ccb';API='https://api.repliz.com/public/schedule'
H=['-H','Authorization: Bearer proxy-injected','-H','Content-Type: application/json']
def call(m,url,body=None):
    a=['curl','-s','-m','60','-X',m,url,*H]+(['-d',json.dumps(body,ensure_ascii=False)] if body is not None else [])
    r=subprocess.run(a,capture_output=True,text=True).stdout
    try:return json.loads(r)
    except Exception:return {'raw':r}
WITA=dt.timezone(dt.timedelta(hours=8))
P=json.load(open('rp40_posts.json'));U=json.load(open('cloudinary_urls.json'))
S=json.load(open('rp40_state.json')) if os.path.exists('rp40_state.json') else {'done':{}, 'extra_used':[]}
def pending_old():
    L=[]
    for pg in (1,2,3):
        d=call('GET',f'{API}?page={pg}&limit=100');L+=d.get('docs',[])
        if not d.get('hasNextPage'):break
    return sorted([x for x in L if x['accountId']==ACC and x['status']=='pending' and x['title'].startswith('Pernah Gak Sih')],key=lambda x:x['scheduleAt'])
def extra_slots():
    out=[];day=dt.datetime(2026,12,12,tzinfo=WITA)
    while len(out)<60:
        for h in (7,9,11,12,13,15,17,19,20,21): out.append(day.replace(hour=h))
        day+=dt.timedelta(days=1)
    return out
now=dt.datetime.now(dt.timezone.utc)+dt.timedelta(minutes=8)
old=[x for x in pending_old() if dt.datetime.fromisoformat(x['scheduleAt'].replace('Z','+00:00'))>=now]
ex=[s for s in extra_slots() if s.isoformat() not in S['extra_used']]
for i in sys.argv[1:]:
    if i in S['done']:print('sudah',i);continue
    url=U[i];thumb=url.replace('/video/upload/','/video/upload/so_0/').rsplit('.',1)[0]+'.jpg'
    if old: o=old.pop(0);when=o['scheduleAt']
    else: o=None;s=ex.pop(0);when=s.astimezone(dt.timezone.utc).strftime('%Y-%m-%dT%H:%M:%S.000Z');S['extra_used'].append(s.isoformat())
    body={'accountId':ACC,'type':'video','title':P[i]['title'],'description':P[i]['description'],'scheduleAt':when,
          'medias':[{'type':'video','url':url,'thumbnail':thumb,'alt':'','customThumbnail':True}],
          'additionalInfo':{'privacy':'public','isMadeForKids':False,'isAiGenerated':False,'isDraft':False}}
    r=call('POST',API,body);nid=r.get('_id') or r.get('id') or r.get('scheduleId')
    if not nid:print('GAGAL buat',i,str(r)[:300]);break
    d=call('DELETE',f"{API}/{o['_id']}") if o else {}
    t=dt.datetime.fromisoformat(when.replace('Z','+00:00')).astimezone(WITA).strftime('%d %b %H:%M WITA')
    S['done'][i]={'new':nid,'at':when,'replaced':o['_id'] if o else None,'old_title':o['title'] if o else None}
    json.dump(S,open('rp40_state.json','w'),ensure_ascii=False,indent=1)
    print(f'{i:14s} -> {t}  baru {nid}' + (f"  | hapus lama: {o['title'][:40]} ({'ok' if not d.get('code') or d.get('code')==200 else d})" if o else '  | slot tambahan'))
