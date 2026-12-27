import json,gzip,re,sys,time,threading,queue,multiprocessing as mp,fetch
def proc(J,n,T):
    q=queue.Queue();[q.put(j) for j in J];lk=threading.Lock();f=gzip.open(f'rawb/{n}.gz','wt',compresslevel=3);st=[0,0]
    def get(k,u):
        for t in range(4):
            try:
                k[0].request('GET',u);r=k[0].getresponse();b=r.read()
                if r.status>=500:raise OSError(r.status)
                return b if r.status==200 else None
            except Exception:time.sleep(.5*(t+1));k[0]=fetch.conn()
    def run():
        k=[fetch.conn()]
        while True:
            try:c,h=q.get_nowait()
            except queue.Empty:return
            st[0]+=1;b=get(k,f'/?list-type=2&prefix=data/{fetch.path(c)}/&max-keys=200')
            ks=sorted(set(re.findall(r'<Key>([^<]*/(\d+)\.json\.gz)</Key>',(b or b'').decode())),key=lambda x:-int(x[1]))[:10]
            for u,id in ks:
                d=get(k,'/'+u)
                if not d:continue
                try:a=json.loads(gzip.decompress(d))['responses'][0].get('textAnnotations') or []
                except Exception:continue
                if a and len(a[0]['description'])>60:
                    with lk:f.write(json.dumps([c,id,a[0]['description']],ensure_ascii=False)+'\n');st[1]+=1
    ts=[threading.Thread(target=run) for _ in range(T)];[t.start() for t in ts]
    while any(t.is_alive() for t in ts):time.sleep(20);print(n,st,q.qsize(),flush=True)
    f.close();print('end',n,st,flush=True)
if __name__=='__main__':
    import os;os.makedirs('rawb',exist_ok=True)
    J=json.load(open('bmiss.json'));J.sort(key=lambda x:not x[1]);ps=[mp.Process(target=proc,args=(J[i::2],i,32)) for i in range(2)];[p.start() for p in ps];[p.join() for p in ps];print('ALL DONE')
