"""fetch.py jobs.jsonl out.jsonl N : each job {c, ids:[...], want:'n'|'i'}; downloads the text of the photos in turn."""
import sys,json,gzip,threading,queue,http.client,ssl,os,time,urllib.parse,read_table as rd,multiprocessing as mp
H='openfoodfacts-images.s3.eu-west-3.amazonaws.com'
SAVE=bool(os.environ.get('SAVE'))
def path(c):
    c=c.lstrip('0').zfill(13) if len(c)>8 else c
    return c if len(c)<=8 else f'{c[:3]}/{c[3:6]}/{c[6:9]}/{c[9:]}'
def paths(c):
    r=c.lstrip('0');return [path(c)]+([r.zfill(8)] if len(r)<=8 else [])
def conn():
    px=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    x=ssl.create_default_context(cafile=os.environ.get('SSL_CERT_FILE'))
    if px:
        u=urllib.parse.urlparse(px);k=http.client.HTTPSConnection(u.hostname,u.port,context=x,timeout=25)
        h={}
        if u.username:
            import base64;h['Proxy-Authorization']='Basic '+base64.b64encode(f'{urllib.parse.unquote(u.username)}:{urllib.parse.unquote(u.password or "")}'.encode()).decode()
        k.set_tunnel(H,headers=h);return k
    return http.client.HTTPSConnection(H,context=x,timeout=25)
def proc(jobs,out,T,st):
    q=queue.Queue();[q.put(j) for j in jobs];lk=threading.Lock();f=open(out,'w')
    def run():
        k=conn()
        while True:
            try:j=q.get_nowait()
            except queue.Empty:return
            res={'c':j['c']};miss=0
            for id in j['ids']:
                d=None
                for pa in paths(j['c']):
                    for t in range(4):
                        try:
                            k.request('GET',f'/data/{pa}/{id}.json.gz');r=k.getresponse();b=r.read()
                            if r.status==200:d=b
                            elif r.status>=500:raise OSError(r.status)
                            break
                        except Exception:
                            time.sleep(.5*(t+1));k=conn()
                    if d:break
                if not d:miss+=1;continue
                try:a=json.loads(gzip.decompress(d))['responses'][0].get('textAnnotations') or []
                except Exception:continue
                res['ok']=1
                if SAVE:open(f'raw/{j["c"]}_{id}','wb').write(d)
                if j['want']=='i':
                    if a:res['t']=a[0]['description'];break
                else:
                    try:v=rd.read(a)
                    except Exception as e:res['e']=repr(e);v=None
                    if v:res['v']=v;res['id']=id;break
            with lk:f.write(json.dumps(res,ensure_ascii=False)+'\n')
    ts=[threading.Thread(target=run) for _ in range(T)];[t.start() for t in ts];[t.join() for t in ts];f.close()
if __name__=='__main__':
    J=[json.loads(l) for l in open(sys.argv[1])];n=int(sys.argv[3]);T=int(sys.argv[4]) if len(sys.argv)>4 else 16;t=time.time()
    ps=[mp.Process(target=proc,args=(J[i::n],f'{sys.argv[2]}.{i}',T,0)) for i in range(n)];[p.start() for p in ps];[p.join() for p in ps]
    with open(sys.argv[2],'w') as o:
        for i in range(n):o.write(open(f'{sys.argv[2]}.{i}').read())
    R=[json.loads(l) for l in open(sys.argv[2])];print('jobs',len(J),'photo text',sum('ok' in r for r in R),'tables',sum('v' in r for r in R),'texts',sum('t' in r for r in R),'errors',[r['e'] for r in R if 'e' in r][:3],round(time.time()-t),'s')
