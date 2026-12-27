"""Shrinks the raw dumps to the rows and columns build-data.mjs uses. Usage: pack-data.py food.tsv.gz beauty.jsonl.gz outdir"""
import gzip,json,re,sys,subprocess
food,beauty,out=sys.argv[1:4]
C='code product_name brands quantity categories_en countries_en ingredients_text additives_tags energy-kcal_100g fat_100g saturated-fat_100g sugars_100g fiber_100g proteins_100g salt_100g image_small_url last_modified_datetime'.split()
rows=[]
with gzip.open(food,'rt',encoding='utf-8',newline='\n') as f:
    H=next(f).rstrip('\n').split('\t');I=[H.index(c) for c in C]
    for l in f:
        r=l.rstrip('\n').split('\t');r=[r[i].strip() if i<len(r) else '' for i in I]
        if not r[1] or not all(r[i] for i in(8,9,10,11,13,14)):continue
        m=re.search(r'/(front_\w+\.\d+)\.\d+\.jpg',r[15]);r[15]='/'+m[1]+'.200.jpg' if m else '';r[16]=r[16][:4];r[6]=r[6][:1510];rows.append(r)
print(len(rows))
p=subprocess.Popen(['xz','-6','-T0','-c'],stdin=subprocess.PIPE,stdout=open(out+'/food.tsv.xz','wb'))
p.stdin.write(('\n'.join('\t'.join(r) for r in [C]+rows)+'\n').encode());p.stdin.close();assert p.wait()==0
keep=re.compile(r'^(code|brands|quantity|categories_tags|countries_tags|last_modified_t|product_name.*|ingredients_text.*)$')
q=subprocess.Popen(['xz','-9','-T0','-c'],stdin=subprocess.PIPE,stdout=open(out+'/beauty.jsonl.xz','wb'))
for l in gzip.open(beauty,'rt',encoding='utf-8'):
    d=json.loads(l);o={k:v for k,v in d.items() if keep.match(k)}
    im=d.get('images')
    if isinstance(im,dict):
        # Two layouts in the dump: {front_fr: {rev}} and the newer {selected: {front: {fr: {rev}}}}
        fr={k:v for k,v in im.items() if k.startswith('front_')}
        fr.update({'front_'+k:v for k,v in ((im.get('selected') or {}).get('front') or {}).items()})
        fr={k:v['rev'] for k,v in fr.items() if v and v.get('rev')}
        if fr:
            k='front_'+str(d.get('lang') or d.get('lc'));k=k if k in fr else next(iter(fr))
            o['images']={k:{'rev':fr[k]}}
    q.stdin.write((json.dumps(o,ensure_ascii=False,separators=(',',':'))+'\n').encode('utf-8','surrogatepass'))
q.stdin.close();assert q.wait()==0
