"""Cuts a 4x3 icon sheet on white into transparent icons in the two brand colours. Usage: cut-icons.py sheet outdir name1 ... name12"""
import sys,os
import numpy as np
from PIL import Image
src,out,*names=sys.argv[1:];a=np.asarray(Image.open(src).convert('RGB')).astype(float)
ink=a.min(2)<200
def runs(v,gap):
    idx=np.flatnonzero(v);cut=np.flatnonzero(np.diff(idx)>gap);s=np.r_[idx[0],idx[cut+1]];e=np.r_[idx[cut],idx[-1]];return list(zip(s,e+1))
cells=[(y0,y1,x0,x1) for y0,y1 in runs(ink.sum(1)>2,40) for x0,x1 in runs(ink[y0:y1].sum(0)>1,20)]
assert len(cells)==len(names),cells
navy=(255-a[...,0])/np.maximum(255-a[...,2],1)>.6
C=np.where(navy[...,None],(20,33,61),(255,206,31));al=np.clip((250-a[...,2])/np.where(navy,250-61,250-35),0,1)
im=Image.fromarray(np.dstack([C,al*255]).astype('uint8'),'RGBA');side=max(max(y1-y0,x1-x0) for y0,y1,x0,x1 in cells)+6;os.makedirs(out,exist_ok=True)
for n,(y0,y1,x0,x1) in zip(names,cells):
    c=Image.new('RGBA',(side,side),(20,33,61,0));p=im.crop((x0-2,y0-2,x1+2,y1+2));c.paste(p,((side-p.width)//2,side-p.height));c.resize((192,192),Image.LANCZOS).save(f'{out}/{n}.webp',lossless=True)
