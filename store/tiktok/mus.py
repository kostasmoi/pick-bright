import numpy as np,wave
S=48000;D=16.5;n=int(S*D);o=np.zeros((n,2));rg=np.random.default_rng(3)
def put(t,x,g=1,p=0):
    i=int(t*S);x=x[:max(0,n-i)];o[i:i+len(x),0]+=x*g*(1-max(p,0));o[i:i+len(x),1]+=x*g*(1+min(p,0))
T=lambda d:np.arange(int(d*S))/S
hz=lambda m:440*2**((m-69)/12)
def kick():t=T(.3);return np.sin(2*np.pi*(48*t+28*(1-np.exp(-t*32))/8*4))*np.exp(-t*11)
def hat(d=.05):t=T(d);x=rg.normal(size=len(t));return np.diff(x,prepend=0)*np.exp(-t*70)
def clap():t=T(.2);x=np.diff(rg.normal(size=len(t)),prepend=0);return x*(np.exp(-t*26)+.6*np.exp(-np.abs(t-.014)*300))
def pluck(m,d=.5):
    t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(6+4*k))/k for k in(1,2,3,4))*np.minimum(1,t/.004)
def bass(m,d=.24):t=T(d);f=hz(m);return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)))*np.minimum(1,t/.005)*np.minimum(1,(d-t)/.03)
def beep(f,d=.13):t=T(d);return np.sin(2*np.pi*f*t)*np.minimum(1,t/.003)*np.minimum(1,(d-t)/.02)
def whoosh(d=.5):
    t=T(d);x=np.convolve(rg.normal(size=len(t)),np.ones(14)/14,'same');return x*np.sin(np.pi*t/d)**3
ch=[(57,60,64,69),(53,57,60,65),(48,55,60,64),(55,59,62,67)];ro=[45,41,36,43]
for b in range(28):
    t=b*.5;c=(b//4)%4
    if b>=4: put(t,kick(),.75)
    if b>=4 and b%2: put(t,clap(),.13)
    for h in(0,.25):put(t+h,hat(),.07 if h else .04,.3)
    if b>=4:
        for h in(0,.25,.375)if b%2 else(0,.25):put(t+h,bass(ro[c]),.24)
    for k,h in enumerate((0,.125,.25,.375)):
        if (b*4+k)%8 in(0,3,6,7) or b>=14:put(t+h,pluck(ch[c][(b+k)%4]+12),.12,(-.4,.4)[k%2])
for t,i in((0,0),(.5,1),(.75,2)):put(t,kick(),.8);put(t,pluck(ch[0][i]+12),.25)
for t in(1.75,6.95,9.9,12.8):put(t,whoosh(),.55)
put(4,beep(1900),.28)
for a,z in((4.3,41),(10.5,88)):
    last=-1
    for i in range(1000):
        v=int(z*(1-(1-i/1000)**4)/4)
        if v!=last:put(a+i/1000,beep(700+v*40,.03),.07);last=v
    for k,m in enumerate((76,81)if z<50 else(81,85,88)):put(a+1+k*.07,pluck(m,.8),.3)
for m in(57,64,69,73,76):put(14,pluck(m,2.4),.22)
put(14,kick(),.8)
w=np.ones(n);w[-int(.5*S):]=np.linspace(1,0,int(.5*S));o*=w[:,None];o=np.tanh(o*1.1);o*=.89/np.abs(o).max()
f=wave.open('m.wav','wb');f.setnchannels(2);f.setsampwidth(2);f.setframerate(S);f.writeframes((o*32767).astype('<i2').tobytes())
