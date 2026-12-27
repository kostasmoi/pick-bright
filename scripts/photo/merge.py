import json,collections,lzma
H=['energy-kcal','fat','saturated-fat','sugars','fiber','proteins','salt'];M=[0,1,2,3,5,6]
T={};
for l in open('food.tsv'):
    r=l.rstrip('\n').split('\t')
    if r[0]!='code' and any(r[8+i]=='' for i in M):T[r[0]]=r[8:15]
out={};C=collections.Counter()
# typed, but the export left the energy or salt column empty
for l in open('ext.jsonl'):
    try:d=json.loads(l)
    except:continue
    r=T.get(d['c'])
    if not r:continue
    a=(d.get('ag') or {});n={k:v[0] for k,v in (a.get('n') or {}).items()} if a.get('per') in('100g','100ml') and a.get('prep')=='as_sold' else {}
    n={**{k[:-5]:v for k,v in (d.get('nm') or {}).items() if k.endswith('_100g')},**n}
    v=[]
    for i,k in enumerate(H):
        x=r[i] if r[i]!='' else n.get(k)
        if x is None and k=='energy-kcal' and (n.get('energy-kj') or n.get('energy')):x=round(float(n.get('energy-kj') or n['energy'])/4.184)
        if x is None and k=='salt' and n.get('sodium') is not None:x=float(n['sodium'])*2.5
        v.append(x)
    if all(v[i] is not None for i in M):
        try:v=[None if x is None else round(float(x),3) for x in v]
        except Exception:continue
        out[d['c']]=(v,'t');C['typed']+=1
dis=collections.Counter()
for l in open('n.out'):
    c,x=json.loads(l)
    if c in out or c not in T:continue
    F=[y for y in x if len(y[1])==7];C['assisted only']+=not F;x=F or [[i,y[:7]] for i,y in x]
    r=T[c];x.sort(reverse=True);sc=[]
    for i,v in x:
        k=[(float(r[j]),v[j]) for j in M if r[j]!=''];ok=sum(abs(a-b)<=max(.6 if j else 8,.08*a) for j,(a,b) in enumerate(k));sc.append((ok-len(k),v,len(k)))
    b=max(sc,key=lambda s:s[0]);C['photo']+=1;
    if b[2]:dis[b[2]+b[0],b[2]]+=1
    if b[2]>=2 and (b[2]+b[0])*2<=b[2]:C['contradicts, left out']+=1;continue
    out[c]=(b[1],'p')
print(C,'typed values that agree (agree,of):',sorted(dis.items()))
with lzma.open('photo-food.tsv.xz','wt') as f:
    for c in sorted(out):v,s=out[c];f.write('\t'.join([c]+['' if x is None else f'{round(x,4):g}' for x in v]+[s])+'\n')
