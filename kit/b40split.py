# usage: python3 b40split.py <part.mp3> <words.json(url atau file)> <out_list.txt>
# Potong 1 file audio gabungan (banyak judul Masa Sih) per judul: tiap judul dimulai kata "Woyyy".
# Cocokkan ke naskah/b1207 + naskah/b1207b (by teks), tulis raw_<id>.mp3 + words_<id>.json (waktu digeser ke 0),
# lalu dyk_audio.py <id> ... 0.3 + mksubs.py. Cetak ringkasan.
import json, sys, subprocess, re, glob, os
part, wsrc, outl = sys.argv[1:4]
d = json.loads(subprocess.check_output(['curl', '-sS', wsrc]).decode()) if wsrc.startswith('http') else json.load(open(wsrc))
W = d['words'] if isinstance(d, dict) else d
W = [w for w in W if w.get('type', 'word') == 'word']
norm = lambda s: re.sub(r'[^a-z]', '', re.sub(r'\[[^\]]*\]', '', s.lower()))
N = {}
for f in glob.glob('../naskah/b1207/*.txt') + glob.glob('../naskah/b1207b/*.txt'):
    i = os.path.basename(f)[:-4]
    if i.isupper() or i.startswith('SATU') or i.startswith('BAGIAN'): continue
    N[i] = norm(open(f).read())
starts = [k for k, w in enumerate(W) if norm(w['text']).startswith('woy')]
done = []
for n, k0 in enumerate(starts):
    k1 = starts[n + 1] if n + 1 < len(starts) else len(W)
    seg = W[k0:k1]
    txt = norm(' '.join(w['text'] for w in seg))
    # skor: kesamaan awal 160 huruf setelah 'woyyy'
    best = max(N, key=lambda i: sum(a == b for a, b in zip(N[i][5:165], txt[5:165])))
    sc = sum(a == b for a, b in zip(N[best][5:165], txt[5:165]))
    t0 = max(0, seg[0]['start'] - 0.05); t1 = seg[-1]['end'] + 0.35
    subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t0:.3f}', '-to', f'{t1:.3f}', '-i', part, '-b:a', '192k', f'raw_{best}.mp3'])
    ws = [{'text': w['text'], 'start': round(w['start'] - t0, 3), 'end': round(w['end'] - t0, 3), 'type': 'word'} for w in seg]
    json.dump({'words': ws}, open(f'words_{best}.json', 'w'), ensure_ascii=False)
    out = subprocess.check_output(['python3', 'dyk_audio.py', best, f'raw_{best}.mp3', f'words_{best}.json', '0.3']).decode().strip()
    subprocess.check_call(['python3', 'mksubs.py', f'timing_{best}.json', f'subs_{best}.json'], stdout=subprocess.DEVNULL)
    done.append(best)
    print(f'{best:16s} skor {sc:3d}/160  {t0:7.1f}-{t1:7.1f}  {out}')
open(outl, 'a').write(''.join(i + '\n' for i in done))
