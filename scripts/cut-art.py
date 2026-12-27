"""Turns an illustration on the light grey floor into a transparent one in exact brand colours. Usage: cut-art.py in out.webp height [x,y of see-through holes ...]"""
import sys
import numpy as np
from PIL import Image,ImageDraw
src,out,h,*holes=sys.argv[1:];a=np.asarray(Image.open(src).convert('RGB')).astype(int)
ref=np.array([(18,34,64),(255,205,25),(255,255,255),(230,235,241)]);pal=np.array([(20,33,61),(255,206,31),(255,255,255)])
k=((a[:,:,None]-ref)**2).sum(3).argmin(2)
m=Image.fromarray((k==3).astype('uint8')*255).convert('L');b=Image.new('L',(m.width+2,m.height+2),255);b.paste(m,(1,1));[ImageDraw.floodfill(b,(int(x)+1,int(y)+1),128) for x,y in [(-1,-1),*(p.split(',') for p in holes)]];out_=np.asarray(b)[1:-1,1:-1]==128
k[(k==3)&~out_]=2;al=np.where(out_,0,255);k[out_]=0
im=Image.fromarray(np.dstack([pal[k],al]).astype('uint8'),'RGBA')
im=im.crop(im.getchannel('A').getbbox());im.resize((round(im.width*int(h)/im.height),int(h)),Image.LANCZOS).save(out,lossless=True);print(out,im.size)
