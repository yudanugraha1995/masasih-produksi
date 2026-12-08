# usage: python3 build.py <id>  -> scenes_<id>.js dari lib + body_<id>.js + timing_<id>.json
import json,sys,subprocess
i=sys.argv[1]
W=json.load(open(f'timing_{i}.json'))['words']
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'narasi_{i}.mp3']).decode())
out=f"const WORDS={json.dumps(W,ensure_ascii=False)};const DUR={dur:.3f};\n"
for f in ['lib_base.js','lib_extra.js','lib_templates.js']+(['lib_new.js'] if __import__('os').path.exists(f'body_{i}.js') and 'NEWFX' in open(f'body_{i}.js').read() else [])+(['lib_flags.js']+(['world_dyk.js','lib_globe.js'] if i.endswith('_dyk') else []) if i.endswith(('_dyk','_hc')) else [])+(['lib_b21.js'] if __import__('os').path.exists(f'body_{i}.js') and 'B21FX' in open(f'body_{i}.js').read() else [])+(['lib_props40.js'] if __import__('os').path.exists(f'body_{i}.js') and 'P40FX' in open(f'body_{i}.js').read() else [])+(['lib_classic.js'] if __import__('os').path.exists(f'body_{i}.js') and 'CLASSICFX' in open(f'body_{i}.js').read() else [])+(['lib_chain.js'] if __import__('os').path.exists(f'body_{i}.js') and 'CHAINFX' in open(f'body_{i}.js').read() else [])+(['lib_nozoom.js'] if not i.endswith(('_dyk','_hc')) and not ('ZOOMFX' in open(f'body_{i}.js').read()) else [])+[f'body_{i}.js']: out+=open(f).read()+"\n"
open(f'scenes_{i}.js','w').write(out);print('ok',i,dur)
