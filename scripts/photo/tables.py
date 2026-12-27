"""Tables from the stored photo texts. out.py <out.jsonl>"""
import gzip,json,basis,read_table as rd,sys,glob,collections,multiprocessing as mp
T={}
for l in open('food.tsv'):
    r=l.rstrip('\n').split('\t')
    if r[0]!='code':
        t=[float(x) if x else None for x in r[8:15]]
        if any(x is None for j,x in enumerate(t) if j!=4) and sum(x is not None for x in t[1:])>=3 and t[0] is not None:T[r[0]]=t
def f(l):
    try:c,i,w=json.loads(l)
    except Exception:return None
    if not basis.as_sold(w[0]):return c,i,None,'not per 100 g as sold'
    a=[{'description':w[0]}]+[{'description':x[0],'boundingPoly':{'vertices':[{'x':x[k],'y':x[k+1]} for k in(1,3,5,7)]}} for x in w[1:]]
    rd.LAST[0]=None;rd.LASTV[0]=None
    try:v=rd.read(a)
    except Exception as e:return c,i,None,'error '+repr(e)
    t=T.get(c)
    if v is None and t:
        try:v=rd.assist(t)
        except Exception as e:return c,i,None,'error '+repr(e)
        if v:return c,i,v+['a'],'assist'
    return c,i,v,rd.LAST[0] or '?'
def L():
    for g in sorted(glob.glob('rawn/*.gz')):
        try:
            for l in gzip.open(g,'rt'):yield l
        except EOFError:pass
if __name__=='__main__':
    C=collections.Counter();O={}
    with mp.Pool(4) as p:
        for r in p.imap_unordered(f,L(),chunksize=100):
            if not r:continue
            c,i,v,w=r;C['ASSIST' if v and len(v)>7 else 'READ' if v else w]+=1
            if v:O.setdefault(c,[]).append((int(i),v))
    with open(sys.argv[1],'w') as o:
        for c,x in O.items():o.write(json.dumps([c,x])+'\n')
    print(sum(C.values()),len(O),'products',C.most_common(12))
