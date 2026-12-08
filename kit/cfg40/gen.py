import sys,importlib
sys.path.insert(0,'cfg40')
for mod in sys.argv[1:]:
    B=importlib.import_module(mod).B
    for i,v in B.items():
        open(f'body_{i}.js','w').write("// NEWFX B21FX P40FX (Style A batch 40)\nmkTrend({"+v+"});\n")
    print(mod,len(B))
