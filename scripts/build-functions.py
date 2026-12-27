"""What each cosmetic ingredient does, as one plain group per name. Usage: build-functions.py ingredients-cosing-obf.txt
Source: CosIng functions in the Open Beauty Facts taxonomy (ODbL)."""
import re,json,sys
G=[('uv','uv-filter'),('deo','antiperspirant'),('clean','surfactant cleansing foaming foam-boosting'),('pres','preservative'),('colour','cosmetic-colorant hair-dyeing'),('scalp','antidandruff antiseborrhoeic keratolytic'),('moist','humectant moisturising'),('anti','antioxidant'),('ph','buffering'),('chel','chelating'),('soft','emollient refatting smoothing'),('hair','hair-conditioning hair-fixing detangling hair-waving-or-straightening'),('emul','emulsifying emulsion-stabilising'),('scrub','abrasive'),('film','film-forming'),('thick','viscosity-controlling gel-forming binding bulking opacifying absorbent anticaking'),('soft','skin-conditioning skin-protecting soothing'),('scent','perfuming fragrance flavouring'),('solv','solvent hydrotrope propellant'),('pres','antimicrobial'),('uv','uv-absorber'),('hair','antistatic'),('scent','masking'),('deo','deodorant')]
# Names whose first listed use is not what they are mostly there for
FIX={'ALCOHOL DENAT.':'solv','ALCOHOL DENAT':'solv','ALCOHOL':'solv','CARBOMER':'thick','CETYL ALCOHOL':'soft','CETEARYL ALCOHOL':'soft','STEARYL ALCOHOL':'soft','STEARIC ACID':'soft','MENTHOL':'scent','PANTHENOL':'moist'}
def group(fs,name):
    if name in FIX: return FIX[name]
    if re.match(r'(PARFUM|FRAGRANCE|PERFUME|AROMA)\b',name): return 'scent'
    if re.match(r'(CI ?\d{5}|MICA\b)',name): return 'colour'
    if len(fs)<4 and 'perfuming' in fs and not {'surfactant','preservative','humectant'}&set(fs): return 'scent'
    return next((g for g,ks in G if set(ks.split())&set(fs)),None)
F={}
for b in open(sys.argv[1],encoding='utf-8').read().split('\n\n'):
    n=re.search(r'^en: *(.+)$',b,re.M);f=re.search(r'^inci_functions:en: *(.+)$',b,re.M)
    if n and f:
        for x in re.split(r'(?<!\\), ?(?!\d)',n[1]): F.setdefault(x.replace('\\','').strip().upper(),[y.strip().replace('en:','') for y in f[1].split(',')])
out={}
for v in json.load(open('src/rules/cosmetics.json'))['vocab']+list(json.load(open('src/rules/cosmetics.json'))['rules']):
    g=group(F.get(v,[]),v)
    if g: out[v]=g
json.dump(dict(sorted(out.items())),open('src/rules/functions.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(out),{k:out.get(k) for k in ['AQUA','GLYCERIN','PARFUM','SODIUM LAURETH SULFATE','LIMONENE','LINALOOL','CITRIC ACID','DIMETHICONE','PARAFFINUM LIQUIDUM','CI 19140','ALCOHOL DENAT.','CETYL ALCOHOL','SODIUM CHLORIDE','TOCOPHEROL','PHENOXYETHANOL','BENZYL SALICYLATE','MENTHOL','CARBOMER','PANTHENOL','NIACINAMIDE']})
