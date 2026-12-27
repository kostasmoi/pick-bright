"""Reads a nutrition table from the words and positions that Google Cloud Vision found on a photo. Returns only tables that prove themselves."""
import re,math,unicodedata,statistics as st
EX=str.maketrans({'ł':'l','ß':'ss','ς':'σ','ı':'i','ø':'o','œ':'oe','æ':'ae','µ':'μ'})
def fold(s):return ''.join(c for c in unicodedata.normalize('NFD',s.lower()) if not unicodedata.combining(c)).translate(EX)
L=[('sat',r'κορεσμεν|verzadigd|verzad|saturee?s|gesattig|gesatt|gesaltig|esattigte|gesaettig|saturate|nasycon|saturati|saturados|наситени|mattede|mattat|tyydytt|nasycen|nasyten|telitett|zasicen|nasicen'),
('sug',r'σακχαρα|ζαχαρα|suikers?|sucres|zucker|sugars?(?![a-zа-я])|cukry|zaharuri|azucares|acucares|zuccheri|захари|sukkerarter|sockerarter|cukor|seceri|sladkor|sokereita'),
('carb',r'υδατανθρακ|koolhydra|glucides|kohlenhydrat|kohlehydrat|carbohydrat|carbs?(?![a-zа-я])|weglowodan|glucide|hidratos|carboidrat|въглехидрат|kulhydrat|kolhydrat|sacharid|szenhidrat|ugljikohidr|ogljikov'),
('fib',r'ινες|εδωδιμ|vezel|ballaststoff|fibre|fiber|blonnik|fibra|влакнини|kostfib|vlaknina|vlakna|rostok'),
('prot',r'πρωτειν|eiwit|proteine|eiweiss|eiweis|eiweib|protein|bialk|белтъц|bilkov|feherj|beljakov|bjelancevin'),
('salt',r'αλατι|(?<![a-zа-я])zout(?![a-zа-я])|(?<![a-zа-я])sel(?![a-zа-я])|(?<![a-zа-я])salz(?![a-zа-я])|(?<![a-zа-я])salt(?![a-zа-я])|(?<![a-zа-я])sol(?![a-zа-я])|(?<![a-zа-я])sare(?![a-zа-я])|(?<![a-zа-я])sal(?![a-zа-я])|(?<![a-zа-я])sale(?![a-zа-я])|(?<![a-zа-я])сол(?![a-zа-я])|(?<![a-zа-я])sul(?![a-zа-я])|(?<![a-zа-я])suola(?![a-zа-я])'),
('fat',r'λιπαρα|vetten|(?<![a-zа-я])vet(?![a-zа-я])|matieres?\s?grasses?|materes\s?grasses|totaalvet|gesamtfett|graisses|lipides|(?<![a-zа-я])fett(?![a-zа-я])|(?<![a-zа-я])fat(?![a-zа-я])|tluszcz|grasimi|grasas|grassi|lipidos|мазнини|(?<![a-zа-я])fedt(?![a-zа-я])|(?<![a-zа-я])tuky?(?![a-zа-я])|(?<![a-zа-я])zsir(?![a-zа-я])|(?<![a-zа-я])masti(?![a-zа-я])|mascob')]
L=[(k,re.compile(r)) for k,r in L]
EN=re.compile(r'energ|brennwert|ενεργ|kcal|\bkj\b|valoare energ|wartosc energ')
STOP=re.compile(r'einfach|mehrfach|mono|poly|enkelvoudig|meervoudig|jednonienas|wielonienas|μονοακορ|πολυακορ|polyol|mehrwertig|starch|starke|zetmeel|amidon|ακορεστ|onverzadigd|ungesattig|unsaturat|insature|nienasycon|trans\b|lactose|laktose|sodium|natrium')
NUM=re.compile(r'(?<![\d.,])(\d{1,4}(?:[.,]\d{1,3})?)(?![\d])\s*(kcal|kj|mg|g|γρ|γ|%|9(?!\d))?')
PREP=re.compile(r'zubereitet|zubereitung:|apres prepa|prepared|bereid product|na bereiding|toebereid|preparado|przygotow')
LAST=[None];LASTV=[None]
def WHY(x):LAST[0]=x;return None
def rows(ann):
    W=[]
    for a in ann[1:]:
        v=a.get('boundingPoly',{}).get('vertices',[])
        if len(v)<4:continue
        p=[(q.get('x',0),q.get('y',0)) for q in v];W.append((a.get('description',''),p))
    if len(W)<12:return []
    an=[math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]) for t,p in W if len(t)>2]
    if not an:return []
    c0=st.median([math.cos(x) for x in an]);s0=st.median([math.sin(x) for x in an]);th=math.atan2(s0,c0);c,s=math.cos(-th),math.sin(-th)
    B=[]
    for t,p in W:
        q=[(x*c-y*s,x*s+y*c) for x,y in p];xs=[a for a,_ in q];ys=[b for _,b in q]
        B.append((sum(ys)/4,min(xs),max(xs),max(ys)-min(ys),t))
    h=st.median([b[3] for b in B]) or 1
    # chain words left to right: a word joins the row whose last word is on its height
    B.sort(key=lambda b:b[1]);R=[]
    for b in B:
        best=None
        for r in R:
            l=r[-1];dy=abs(l[0]-b[0]);H=min(l[3],b[3])
            if dy<0.45*max(H,h*0.6) and (best is None or dy<best[0]):best=(dy,r)
        if best:best[1].append(b)
        else:R.append([b])
    R.sort(key=lambda r:sum(b[0] for b in r)/len(r))
    return R
def text(r):
    out='';pos=[]
    pr=None
    for b in r:
        if pr is not None and (b[1]-pr[2])>0.25*max(b[3],pr[3]):out+=' ';pos.append((b[1],b[2]))
        t=fold(b[4]);t='0g' if t in('og','0q','oq','<og') else t;out+=t;pos+=[(b[1],b[2])]*len(t);pr=b
    return out,pos
FIXN=[(re.compile(r'(\d)\s*([.,])\s*(\d)'),None)]
def nums(t,pos,start):
    o=[];unit=False
    for m in re.finditer(r'(?<![\d.,])(<|≤)?\s*(\d{1,4}(?:\s?[.,]\s?\d{1,3})?)(?!\d)\s*(kcal|kj|mg|μg|g(?![a-z])|q(?![a-z])|γρ|γ(?![α-ω])|%|gr(?![a-z]))?',t[start:]):
        if not o and re.search(r'(?<![a-z])\(?g\)?[\s.:]*$',t[start:start+m.start(2)].replace('<','')):unit=True
        a=re.sub(r'\s','',m[2]).replace(',','.')
        s=start+m.start(2);e=start+m.end(2)-1
        if s>=len(pos) or e>=len(pos):continue
        u=m[3] or ''
        if not u and not unit and re.fullmatch(r'\d+9|\d+\.\d+9',a):a=a[:-1];u='9'
        elif not u and unit:u='g'
        o.append((float(a),u,(pos[s][0]+pos[e][1])/2,'.' in a,bool(m[1])))
    return o
def read(ann):
    R=[text(r) for r in rows(ann)]
    if not R:return None
    head=[]
    for t,p in R:
        for m in re.finditer(r'(?<!\d)100\s*(g|ml|γρ|мл|г)',t):head.append((p[m.start()][0]+p[m.end()-1][1])/2 if m.end()-1<len(p) else p[m.start()][0])
    v={};kj=None;pend=None;orph=None;inline=False;lost=set();at={};loose=0
    # the table starts at its energy row; sugar or salt in an ingredient list above it is not a table row
    top=next((i for i,(t,_) in enumerate(R) if re.search(r'\d\s*k[j)\]!]|\d\s*kcal|kj\D{0,12}\d',t)),None)
    if top is None:return None
    for i,(t,p) in enumerate(R):
        if i<top-2:continue
        if EN.search(t):
            f=[(float(re.sub(r'\s','',m[1]).replace(',','.')),m.start(1)) for m in re.finditer(r'(?<![\d.,])(\d{1,4}(?:[.,]\d)?)\s*\)?\s*kca[l!i1]',t)]
            g=[(float(re.sub(r'^(\d+)\.(\d{3})$',r'\1\2',re.sub(r'\s','',m[1])).replace(',','.')),m.start(1)) for m in re.finditer(r'(?<![\d.,])(\d{1,2}[.]\d{3}(?!\d)|\d{2,4}(?:[.,]\d)?)\s*k[jl)\]]',t)]
            if f and 'kcal' not in v:v['kcal']=[x for x,_ in f]
            if g and kj is None:kj=[x for x,_ in g]
            if not f and 'kcal' not in v or not g and kj is None:
                z=[x for x,u,_,_,_ in nums(t,p,0) if x!=100 and u!='%' and u!='9']
                for x in z:
                    for y in z:
                        if y>30 and abs(x/y-4.184)<.12:
                            v.setdefault('kcal',[y]);kj=kj or [x]
        if STOP.search(t) and not re.search(r'satur|satt',t):
            # its number may sit on the next row: let it be swallowed
            pend=('x',i);orph=None;continue
        hits=[]
        for k,re_ in L:
            for m in re_.finditer(t):  # every place: two languages can stand side by side
                if k=='sat' and re.search(r'(?<!v)on$' if m[0].startswith('verz') else r'(un|in|nie|ακ|mono|poly)$',t[max(0,m.start()-4):m.start()]):continue
                hits.append((m.start(),m.end(),k))
        if not hits:
            # the label stood on the row above and only its number wrapped to this one
            if pend and i-pend[1]<=1:
                N=[n for n in nums(t,p,0) if n[1] not in('%','kcal','kj')]
                if N and any(n[1] or n[3] for n in N) and pend[0] not in v and not EN.search(t) and re.fullmatch(r'[^\d]{0,28}(<|≤)?\s*\d.*',t):v[pend[0]]=N;at[pend[0]]=(i,0);pend=None
                elif not re.search(r'\d',t):pend=(pend[0],i)
            elif i>top and not EN.search(t) and re.fullmatch(r'\W*(<|≤)?\s*\d.*',t):
                N=[n for n in nums(t,p,0) if n[1] not in('%','kcal','kj')]
                if orph:loose+=1
                orph=(N,i) if N and any(n[1] or n[3] for n in N) else None
            continue
        pend=None
        if orph and orph[1]<i-1:loose+=1;orph=None
        if any(k=='sat' for *_,k in hits):hits=[h for h in hits if h[2] in('sat',)] if not re.search(r'\d\D+(κορεσ|satur|gesatt|verzad|nasyc)',t) else hits
        hits.sort()
        # a new nutrient starts only after numbers of the former one
        groups=[]
        for h in hits:
            if groups and not re.search(r'\d',t[groups[-1][1]:h[0]]):
                if groups[-1][2]!=h[2] and h[2] not in('sat','sug'):groups[-1]=(groups[-1][0],h[1],'x');continue
                groups[-1]=h;continue
            groups.append(h)
        if len(groups)>1:inline=True
        for j,(a,b,k) in enumerate(groups):
            if k in v:continue
            en=groups[j+1][0] if j+1<len(groups) else len(t)
            z=STOP.search(t,b)
            if z and z.start()<en and re.search(r'\d',t[b:z.start()]):en=z.start()
            N=[n for n in nums(t[:en],p,b) if n[1] not in('%','kcal','kj','μg') and (n[1]!='mg' or k=='salt')]
            if not N and orph and orph[1]==i-1 and len(groups)==1:N=orph[0];orph=None
            if not N:
                if j==len(groups)-1:pend=(k,i)
                continue
            U=[n for n in N if n[1] or n[3]]
            if U and U[0] is not N[0]:lost.add(k)  # an unreadable number stands before the first good one
            v[k]=U or N;at[k]=(i,a)
    LASTV[0]=(v,lost,at)
    mis=['energy']*('kcal' not in v and not kj)+[k for k in('fat','sat','carb','sug','prot','salt') if k not in v]
    if mis:return WHY('missing '+(' '.join(mis) if len(mis)<3 else 'many'))
    # One column for all rows. It has to stand under a "100 g" head; when a second column could be meant instead, refuse.
    if not head:return WHY('no 100 g head')
    # Labels follow one of two printed orders. Anything else mixes in an ingredient list or a neighbouring column.
    seq=lambda ks:all(at[a]<at[b] for a,b in zip(ks,ks[1:]))
    if not(seq(('fat','sat','carb','sug','prot','salt')) or seq(('prot','carb','sug','fat','sat','salt')) or seq(('prot','carb','fat','salt')) and at['sug']>at['carb'] and at['sat']>at['fat']):return WHY('order')
    if loose or orph and at['fat'][0]<orph[1]<=at['salt'][0]+1:return WHY('loose numbers')
    if inline:
        # running text: the last size named before the energy must be 100 g
        m=re.findall(r'(?<![\d.,])(\d+(?:[.,]\d+)?)\s*(?:g|ml)(?![a-z])',' '.join(t for t,_ in R[max(0,top-3):top])+' '+re.split(r'\d\s*k[j)\]]|\d\s*kcal',R[top][0])[0])
        if not m or m[-1]!='100':return WHY('inline size')
        if at['salt'][0]-at['fat'][0]>9:return WHY('inline spread')
    if any(PREP.search(t) for t,_ in R):return WHY('as prepared')
    def pick(N,x):return min(N,key=lambda n:abs(n[2]-x))
    KEY=('fat','sat','carb','sug','fib','prot','salt')
    def check(o,dec):
        if None in(o['fat'],o['carb'],o['prot']):return None
        if o['sat']>o['fat']+.05 or o['sug']>o['carb']+.05 or o['fat']+o['carb']+o['prot']+o['salt']+(o['fib'] or 0)>101:return None
        if o['salt'] and not dec['salt']:return None
        # a big whole number under a parent printed with decimals has lost its point
        for a,b in(('sat','fat'),('sug','carb')):
            if o[a]>=10 and not dec[a] and dec[b]:return None
        e=9*o['fat']+4*o['carb']+4*o['prot']+2*(o['fib'] or 0)
        for kc in v.get('kcal',[]):
            if kj and any(abs(j-kc*4.184)<=max(9,.03*j) for j in kj) and abs(e-kc)<=max(5,.06*kc):return kc
        if not kj or 'kcal' not in v:
            for kc in v.get('kcal') or [round(j/4.184) for j in kj or []]:
                if abs(e-kc)<=max(3,.035*kc):return kc
        return None
    good=[];ratio=False
    first={k:v[k][0] for k in v if k!='kcal'}
    xs=sorted({n[2] for n in v['fat']})
    for x in xs:
        o={};dec={};un={}
        if inline and x!=min(xs):continue
        for k in KEY:
            if k not in v:o[k]=None;continue
            if inline:n=v[k][0]
            else:
                n=pick(v[k],x+(first[k][2]-first['fat'][2]) if len(v[k])==len(v['fat']) else x)
                # fewer numbers than columns: this one has to stand in the chosen column
                if len(v[k])<len(xs) and min(xs,key=lambda q:abs(q-n[2]))!=x:un[k]=False;continue
            o[k]=n[0]/1000 if n[1]=='mg' else n[0];dec[k]=n[3];un[k]=(bool(n[1]) or n[3]) and k not in lost
        if not all(un.values()) or any(k not in o for k in KEY):continue
        kc=check(o,dec)
        if kc is not None and not any(g[0]==kc for g in good):good.append((kc,o,x))
    if not good:return WHY('numbers do not add up')
    if len(good)>1 or len(xs)>1:
        # The 100 g column is printed first unless the head says a portion comes before it.
        hr=[t for t,_ in R[max(0,top-7):top+3] if re.search(r'(?<!\d)100\s*(g|ml|γρ|мл|г)',t)]
        before=[re.split(r'(?<!\d)100\s*(?:g|ml|γρ|мл|г)',t)[0] for t in hr]
        P=re.compile(r'port|\d\s*(g|ml)(?![a-z])|serving|stuck|riegel|scheibe|glas|μεριδα|merid|biscuit|tranche|plak')
        if hr and not any(P.search(b) for b in before):
            g=min(good,key=lambda g:g[2])
            if g[2]-xs[0]>2:return WHY('column unclear')
        else:
            # A portion comes first: the ratio between the columns has to be a portion size printed on the pack.
            T=' '.join(t for t,_ in R);sz={float(x.replace(',','.')) for x in re.findall(r'(?<![\d.,])(\d{1,3}(?:[.,]\d)?)\s*(?:g|ml)(?![a-z])',' '.join(t for t,_ in R[max(0,top-8):top+3]))}-{100.0}
            ok=[g for g in good if any(o is not g and any(abs(o[0]/g[0]*100-z)<=.06*z for z in sz) for o in good if g[0]>0)]
            if len(ok)!=1:return WHY('column unclear')
            g=ok[0];ratio=True
    else:g=good[0]
    kc,o,_=g
    if len(v.get('kcal',[]))>1 and kc!=v['kcal'][0] and not ratio:return WHY('column unclear')
    if kc>930:return None
    return [kc,o['fat'],o['sat'],o['sug'],o['fib'],o['prot'],o['salt']]

def assist(typed):
    """After read() refused: fills the gaps of a half-typed product when at least three typed values stand in one column of the photo.
    typed: kcal,fat,sat,sug,fib,prot,salt with None for the gaps."""
    if not LASTV[0]:return None
    v,lost,at=LASTV[0];N=('kcal','fat','sat','sug','fib','prot','salt');T=dict(zip(N,typed));hit=[]
    for k in N[1:]:
        if T[k] is None or k not in v:continue
        m=[n for n in v[k] if abs(n[0]-T[k])<=.011+.004*T[k] and (n[1] or n[3])]
        if m:hit.append((k,m[0],v[k].index(m[0]),len(v[k])))
        elif T[k]>.5:return None   # a value that contradicts: another recipe or another table
    if len(hit)<3 or len({n[0] for _,n,_,_ in hit if n[0]>0})<2:return None
    if len({i for _,_,i,_ in hit})!=1:return None
    ix=hit[0][2];cn=max(c for *_,c in hit);o=dict(T)
    xs=sorted(n[2] for _,n,_,_ in hit);w=xs[-1]-xs[0]
    for k in N:
        if T[k] is not None or k=='fib':continue
        if k=='kcal' or k not in v or k in lost or len(v[k])<=ix or cn>1 and len(v[k])!=cn:return None
        # the row above it must have its own number, or this one may have slipped down
        if {'salt':'prot','sat':'fat','sug':'carb','prot':'carb','fat':'sat'}[k] not in v:return None
        n=v[k][ix]
        if n[4] and n[0]>1 or not(n[1] or n[3]):return None
        if k=='salt' and n[0] and not n[3]:return None
        o[k]=n[0]/1000 if n[1]=='mg' else n[0]
        # its row has to be in its printed place between the rows that are certain
        if k in at:
            R=['fat','sat','sug','fib','prot','salt'];p=R.index(k)
            for q,*_ in hit:
                if q in at and (R.index(q)<p)!=(at[q]<at[k]):return None
    if o['fat'] is None or o['sat']>o['fat']+.05:return None
    return [o[k] for k in N]
