import pickle,json,random,re,unicodedata,collections
M=(0,1,2,3,5,6);full,gap,byc=pickle.load(open('sib.pkl','rb'));R=random.Random(9)
STOP=set('bio organic biologisch biologische frisch frische frischer vers verse fresh deutsche deutschland aus und the de le la les het een lose klasse i ii premium original natur naturel naturell'.split())
def norm(s):
    s=unicodedata.normalize('NFKD',s.lower());s=''.join(c for c in s if not unicodedata.combining(c)).replace('ß','ss')
    s=re.sub(r'\b\d+([.,]\d+)?\s*(x\s*\d+([.,]\d+)?\s*)?(g|gr|kg|ml|cl|l|liter|stuks|st|stk|stuck|pack|er|pcs|zakjes|cups|capsules|szt)\b\.?',' ',s)
    return re.findall(r'[^\W_]+',s)
def gkey(name,brand):
    b=set(norm(brand));t=[x for x in norm(name) if x not in b]
    if not t:t=[x for x in norm(name)]
    u=[x for x in t if x not in STOP] or t
    return ' '.join(sorted(set(u)))
D=collections.defaultdict(list)
for c,(n,b,v) in byc.items():
    k=gkey(n,b)
    if k and not k.isdigit():D[k].append((c,v,b.lower().split(',')[0].strip()))
T=[]
for k,x in D.items():
    # one vote per brand
    s={}
    for y in x:s.setdefault(y[2] or y[0],y)
    x=list(s.values())
    if len(x)<5:continue
    for i in R.sample(range(len(x)),min(len(x),4)):
        o=[y for j,y in enumerate(x) if j!=i];o=R.sample(o,min(len(o),40));T.append([k,x[i][1],[[y[0],y[1],False] for y in o]])
G=[]
for c,b,n,nm,br,cat,v,cn,img in gap:
    k=gkey(nm,br);s={}
    if k in D:
        for y in D[k]:s.setdefault(y[2] or y[0],y)
        if len(s)>=4:G.append([k,c,nm,br,v,[[y[0],y[1],False] for y in list(s.values())[:40]],img])
json.dump({'T':T,'G':G},open('gen.json','w'));print(len(T),len(G))
