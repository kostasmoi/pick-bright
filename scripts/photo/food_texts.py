"""Keeps the text of every photo of the products with gaps, when it looks like a nutrition table or an ingredient list."""
import json,sys,gzip,re,fetch,threading,queue,multiprocessing as mp,time
W=re.compile(rb'kcal|k[Jj]\b|\\u03b5\\u03c1\\u03b3|[Bb]rennwert|[Ee]nerg|ENERG',re.S)
def proc(J,n,T):
    q=queue.Queue();[q.put(j) for j in J];lk=threading.Lock();f=gzip.open(f'rawn/{n}.gz','wt',compresslevel=3);st=[0,0,0]
    def run():
        k=fetch.conn()
        while True:
            try:j=q.get_nowait()
            except queue.Empty:return
            for id in j['ids']:
                d=None
                for pa in fetch.paths(j['c']):
                    for t in range(4):
                        try:
                            k.request('GET',f'/data/{pa}/{id}.json.gz');r=k.getresponse();b=r.read()
                            if r.status==200:d=b
                            elif r.status>=500:raise OSError(r.status)
                            break
                        except Exception:time.sleep(.5*(t+1));k=fetch.conn()
                    if d:break
                st[0]+=1
                if not d:continue
                st[1]+=1
                try:d=gzip.decompress(d)
                except Exception:continue
                if not W.search(d):continue
                try:a=json.loads(d)['responses'][0].get('textAnnotations') or []
                except Exception:continue
                if not a:continue
                w=[a[0]['description']]+[[x['description']]+[v for p in x['boundingPoly']['vertices'] for v in(p.get('x',0),p.get('y',0))] for x in a[1:] if len(x.get('boundingPoly',{}).get('vertices',[]))==4]
                with lk:f.write(json.dumps([j['c'],id,w],ensure_ascii=False,separators=(',',':'))+'\n');st[2]+=1
            
    ts=[threading.Thread(target=run) for _ in range(T)];[t.start() for t in ts]
    while any(t.is_alive() for t in ts):time.sleep(20);print(n,st,q.qsize(),flush=True)
    f.close();print('end',n,st,flush=True)
if __name__=='__main__':
    J=[json.loads(l) for l in open('n.jobs')];n=3
    J.sort(key=lambda j:0) ;ps=[mp.Process(target=proc,args=(J[i::n],i,32)) for i in range(n)];[p.start() for p in ps];[p.join() for p in ps];print('ALL DONE')
