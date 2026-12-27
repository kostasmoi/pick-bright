"""How far do products of the same name and brand agree, and how many empty ones have such a twin?"""
import json,lzma,re,unicodedata,collections,random,pickle
M=(0,1,2,3,5,6)
PH={}
for l in lzma.open('photo-food.tsv.xz','rt'):
    r=l.rstrip('\n').split('\t');PH[r[0]]=[float(x) if x else None for x in r[1:8]]
def norm(s):
    s=unicodedata.normalize('NFKD',s.lower());s=''.join(c for c in s if not unicodedata.combining(c)).replace('ß','ss')
    s=re.sub(r'\b\d+([.,]\d+)?\s*(x\s*\d+([.,]\d+)?\s*)?(g|gr|kg|ml|cl|l|liter|stuks|st|stk|stuck|pack|er|pcs|zakjes|cups|capsules|szt)\b\.?',' ',s)
    return ' '.join(sorted(set(re.findall(r'[^\W_]+',s))))
full=collections.defaultdict(list);gap=[];byc={}
for l in open('food.tsv'):
    r=l.rstrip('\n').split('\t');c=r[0]
    if c=='code':continue
    v=PH.get(c) or [float(x) if x else None for x in r[8:15]]
    b=norm(r[2].split(',')[0]);n=norm(r[1]+' '+r[2].split(',')[0])
    if all(v[i] is not None for i in M):full[n].append((c,b,r[1],v));byc[c]=(r[1],r[2],v)
    else:gap.append((c,b,n,r[1],r[2],r[4],v,r[5],bool(r[15])))
pickle.dump((dict(full),gap,byc),open('sib.pkl','wb'))
print(len(byc),len(gap))
def agree(a,b):return all(abs(a[i]-b[i])<=max((15,1,.6,1,1,1,.15)[i],.1*max(a[i],b[i])) for i in M)
C=collections.Counter()
for n,x in full.items():
    if len(x)<2 or not x[0][1]:continue
    w=len(n.split());xs=random.Random(1).sample(x,min(len(x),6))
    a,o=xs[0],xs[1:];C[min(w,6),'pairs']+=1;C[min(w,6),'ok']+=agree(a[3],o[0][3])
    if len(o)>1 and all(agree(o[0][3],y[3]) for y in o[1:]):C[min(w,6),'2+ agree']+=1;C[min(w,6),'2+ ok']+=agree(a[3],o[0][3])
for w in range(1,7):print(w,{k[1]:v for k,v in C.items() if k[0]==w})
C=collections.Counter();ex=[]
for g in gap:
    t=full.get(g[2])
    if t and g[1]:
        C['twin']+=1
        if len(t)>1 and all(agree(t[0][3],y[3]) for y in t[1:]):C['twins agree']+=1;ex.append((g[0],g[3],g[4],t[0][2],len(t),t[0][3]))
        elif len(t)==1:C['one twin']+=1
    # digits lost or added at either end
    c=g[0].lstrip('0')
    if len(c)>=9:
        for e in range(10):
            if (c+str(e)).zfill(13) in byc or c+str(e) in byc:C['check digit lost']+=1;break
        if c[:-1].zfill(13) in byc:C['one digit too many']+=1
print(C);random.seed(3)
for e in random.sample(ex,14):print(e)
