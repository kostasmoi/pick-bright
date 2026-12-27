import pickle,json,random
M=(0,1,2,3,5,6);full,gap,byc=pickle.load(open('sib.pkl','rb'));R=random.Random(9)
var=lambda c:c.zfill(13)[:7] if c.zfill(13)[0]=='2' else ''
T=[]
for n,x in full.items():
    if len(x)<2 or not x[0][1] or len(n.split())<2:continue
    x=R.sample(x,min(len(x),9));T.append([n,x[0][0],x[0][2],x[0][3],[[y[0],y[3],bool(var(y[0])) and var(y[0])==var(x[0][0])] for y in x[1:]]])
G=[]
for c,b,n,nm,br,cat,v,cn,img in gap:
    t=full.get(n)
    if t and b and len(n.split())>=2:G.append([n,c,nm,v,[[y[0],y[3],bool(var(c)) and var(y[0])==var(c)] for y in t]])
json.dump({'T':T,'G':G},open('sib.json','w'))
