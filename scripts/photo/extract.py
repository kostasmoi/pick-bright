import json,subprocess,multiprocessing as mp,sys,os
CC=[b'"en:'+c+b'"' for c in [b'greece',b'netherlands',b'belgium',b'germany',b'poland',b'romania',b'united-kingdom']]
K=['energy-kcal','energy-kj','energy','fat','saturated-fat','sugars','fiber','proteins','salt','sodium','carbohydrates']
def one(l):
    try:d=json.loads(l)
    except Exception:return None
    if not set(d.get('countries_tags') or [])&{c[1:-1].decode() for c in CC}:return None
    o={'c':d.get('code')}
    n=d.get('nutrition') or {};a=n.get('aggregated_set') or {}
    if a:o['ag']={'per':a.get('per'),'prep':a.get('preparation'),'n':{k:[x.get('value',x.get('value_computed')),x.get('source'),x.get('modifier'),x.get('unit')] for k,x in (a.get('nutrients') or {}).items() if k in K and isinstance(x,dict)}}
    s=n.get('input_sets')
    if s:o['in']=[{**{k:v for k,v in x.items() if k!='nutrients' and not isinstance(v,(dict,list))},'n':{k:[y.get('value',y.get('value_computed')),y.get('unit')] for k,y in (x.get('nutrients') or {}).items() if k in K and isinstance(y,dict)}} for x in s if isinstance(x,dict)]
    m=d.get('nutriments') or {}
    if m:
        q={k:m[k] for k in m if any(k==x+y for x in K for y in ('_100g','_serving','_prepared_100g','_value','_unit','_modifier'))}
        if q:o['nm']=q;o['per']=d.get('nutrition_data_per');o['sq']=d.get('serving_quantity')
    if d.get('nutriments_estimated'):o['es']={k:v for k,v in d['nutriments_estimated'].items() if k in [x+'_100g' for x in K]}
    im=d.get('images') or {};g={}
    if 'selected' in im or 'uploaded' in im:
        for t,ls in (im.get('selected') or {}).items():
            if t in('nutrition','ingredients') and isinstance(ls,dict):
                for lg,x in ls.items():
                    if isinstance(x,dict) and x.get('imgid'):g[t+'_'+lg]=str(x['imgid'])
        up=list((im.get('uploaded') or {}))
    else:
        for k,x in im.items():
            if k.split('_')[0] in('nutrition','ingredients') and isinstance(x,dict) and x.get('imgid'):g[k]=str(x['imgid'])
        up=[k for k in im if k.isdigit()]
    o['im']=g;o['up']=up;o['l']=d.get('lc') or d.get('lang')
    t={k[17:]:v for k,v in d.items() if k.startswith('ingredients_text_') and len(k)==19 and isinstance(v,str) and v.strip()}
    if d.get('ingredients_text'):t['']=d['ingredients_text']
    if t and not d.get('ingredients_text'):o['t']=t
    o['ht']=bool(d.get('ingredients_text'))
    return json.dumps(o,ensure_ascii=False,separators=(',',':'))
def work(ls):return [x for x in map(one,ls) if x]
def gen(f):
    b=[]
    for l in f:
        if any(c in l for c in CC):
            b.append(l)
            if len(b)==200:yield b;b=[]
    yield b
if __name__=='__main__':
    P=subprocess.Popen('cat p?? | zcat',shell=True,stdout=subprocess.PIPE,bufsize=1<<22)
    n=0
    with mp.Pool(3) as p,open('ext.jsonl','w') as w:
        # bounded: a semaphore keeps the reader from running ahead of the parsers
        sem=mp.Semaphore(40)
        def g():
            for b in gen(P.stdout):sem.acquire();yield b
        for r in p.imap_unordered(work,g()):
            sem.release();n+=len(r);w.write(''.join(x+'\n' for x in r))
            if n%50000<200:print(n,flush=True)
    print('done',n,'zcat',P.wait())
