import fs from 'node:fs';import {scoreFood} from '../../src/lib/score.js';import {classify} from '../../src/lib/classify.js';
const g=JSON.parse(fs.readFileSync('gen.json')),s=JSON.parse(fs.readFileSync('sib.json')),M=[0,1,2,3,5,6];
const A=[30,2,1,2.5,1,2.5,.12],near=(a,b,i)=>Math.abs(a-b)<=Math.max(A[i],.15*Math.max(a,b)),med=a=>{a.sort((x,y)=>x-y);return a[a.length>>1]};
const sc=(n,v)=>{const {type,cat}=classify({cats:[],name:n,qty:'',v});return scoreFood({type,cat,v,a:[],t:'',name:n}).score};
// too vague a name, a recipe that differs by maker, alcohol, baby food or a supplement
const NO=/\b(medium|smoothie|sport|mate|still|naturell|naturelle?|vert|sana|mix|ace|classic|original|juice drink|croissance|babies|baby food|bier|beer|pils|radler|wein|wine|whey|isolate|creatine|protein|alkoholfrei|weissbier|vodka|wodka|gin|rum|whisky|whiskey|pilsener|pilsner|lager|prosecco|sekt|champagner|tequila|likor|erythritol|imperials|johann|barista|eistee|ice tea|iced|shot|snack|juice|nektar|energy|zero|max|life|dream|topper|durstloscher|kinderpunsch|cola|oat|persil|clear|sandwich|malz|light|jogurt|pudding|bubble|soup|suppe|paella|stir|eintopf|salad|salat|pie|teig|croccantina|grille|espresso|latte|cappuccino|macchiato|coffee|milde orange|multivitamin|fruchtetee|lassi)\b/;
const OK=/^(juice (orange|apple|lemon|pineapple|lime)|(orange|apple|lemon|pineapple|lime) juice|baby potatoes|cola zero|sugar zero cola)$/;
const typ=(tw)=>{const v=[0,1,2,3,4,5,6].map(i=>{const x=tw.map(t=>t[1][i]).filter(x=>x!==null);return x.length?+med(x).toFixed(3):null});return{v,n:tw.length,sh:tw.filter(t=>M.every(i=>near(t[1][i],v[i],i))).length/tw.length}};
for(const q of [.7,.8,.85,.9]){let N=0,ok=0,big=0;for(const [k,v,tw] of g.T){if(tw.length<8||NO.test(k)&&!OK.test(k))continue;const p=typ(tw);if(p.sh<q)continue;const a=sc(k,p.v),b=sc(k,v);if(typeof a!='number'||typeof b!='number')continue;N++;const d=Math.abs(a-b);if(d<=6)ok++;if(d>15)big++}console.log('typical, share',q,N,(ok/N).toFixed(3),(big/N).toFixed(3))}
const B=[15,1,.6,1,1,1,.15],ag=(a,b,i)=>Math.abs(a-b)<=Math.max(B[i],.1*Math.max(a,b)),all=(a,b)=>M.every(i=>ag(a[i],b[i],i));
const out={};let tn=0;
for(const [n,c,nm,v,tw0] of s.G){const tw=tw0.filter(y=>v.every((x,i)=>x===null||i===4||ag(x,y[1][i],i)));let best=[];for(const x of tw){const z=tw.filter(y=>all(x[1],y[1]));if(z.length>best.length)best=z}if(best.length<2||best.length/tw.length<.75)continue;out[c]=[best[0][1],'w'];tn++}
let yn=0;const cache={};const names={};
for(const [k,c,nm,br,v,tw] of g.G){if(out[c]||tw.length<8||NO.test(k)&&!OK.test(k)||/^\d/.test(k)&&!/^(10|6) eier/.test(k)&&k.length<9)continue;const p=cache[k]??=typ(tw);if(p.sh<.85)continue;if(v.some((x,i)=>x!==null&&i!==4&&!near(x,p.v[i],i)))continue;out[c]=[p.v,'y'];yn++;names[k]=(names[k]||0)+1}
console.log('twins',tn,'typical',yn,Object.keys(names).length,'names');fs.writeFileSync('fin.json',JSON.stringify(out));
console.log(Object.entries(names).sort((a,b)=>b[1]-a[1]).slice(0,60).map(x=>x.join(' ')).join(' | '));const nn=Object.keys(names).sort(()=>Math.random()-.5).slice(0,220);console.log(nn.join(' | '));
fs.writeFileSync('same-food.tsv',Object.keys(out).sort().map(c=>[c,...out[c][0].map(x=>x===null?'':+(+x).toFixed(4)),out[c][1]].join('\t')).join('\n')+'\n');
