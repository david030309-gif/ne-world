"""Light-theme versions of the white logos (logo-*.webp -> logo-*-lt.webp).
Grey/white parts turn dark; coloured parts (flags, Burj Khalifa, the crown) keep their real colours.
A flag keeps its whole rectangle (white stripes too) and gets a thin grey edge so a white stripe stays visible on a light page.
Run after changing a logo:  python3 scripts/logo-light.py"""
import glob, numpy as np
from PIL import Image
from scipy import ndimage
NOGROW={'logo-ch.webp'}   # the Swiss flag sits on white letters: keep it as drawn
files=sorted(glob.glob('logo-*.webp'))+['brand/ne-globus-mark.webp']
for f in files:
  if f.endswith('-lt.webp'): continue
  im=np.asarray(Image.open(f).convert('RGBA')).astype(float)
  rgb,a=im[...,:3],im[...,3]
  mx,mn=rgb.max(2),rgb.min(2);sat=np.where(mx>0,(mx-mn)/np.maximum(mx,1),0)
  col=(sat>.28)&(a>40)&(mx>40)
  out=rgb.copy();out=255-out            # white -> black
  keep=np.zeros(a.shape,bool);edge=[]
  lab,n=ndimage.label(ndimage.binary_dilation(col,iterations=1))
  H,W=a.shape
  for i,sl in enumerate(ndimage.find_objects(lab),1):
    h,w=sl[0].stop-sl[0].start,sl[1].stop-sl[1].start
    comp=lab[sl]==i
    if comp.sum()<4: continue
    if f in NOGROW and h*w<0.06*H*W: keep[sl]|=ndimage.binary_fill_holes(comp)   # flag drawn over letters: only the flag itself
    elif h*w<0.06*H*W and w>=4 and h>=3 and comp.mean()>.35:   # a small rectangle: part of a flag
      y0,y1,x0,x1=sl[0].start,sl[0].stop,sl[1].start,sl[1].stop
      wt=lambda ys,xs:((a[ys,xs]>100)&(mn[ys,xs]>170)|col[ys,xs]).mean()>.7   # white stripe or more flag next to it
      grew=False
      for _ in range(min(h,w)*2 if f not in NOGROW else 0):   # grow over the white stripes of the flag (Monaco, France, Israel, UAE)
        g=False
        if y1<H and wt(slice(y1,y1+1),slice(x0,x1)):y1+=1;g=True
        if y0>0 and wt(slice(y0-1,y0),slice(x0,x1)):y0-=1;g=True
        if x1<W and wt(slice(y0,y1),slice(x1,x1+1)):x1+=1;g=True
        if x0>0 and wt(slice(y0,y1),slice(x0-1,x0)):x0-=1;g=True
        if not g:break
        grew=True
      edge.append((y0,y1,x0,x1,grew))
    else: keep|=(lab==i)&col
  # merge overlapping flag rectangles (France: blue and red parts)
  m=[]
  for r in sorted(edge):
    for k,q in enumerate(m):
      if r[0]<=q[1]+3 and q[0]<=r[1]+3 and r[2]<=q[3]+3 and q[2]<=r[3]+3:m[k]=(min(r[0],q[0]),max(r[1],q[1]),min(r[2],q[2]),max(r[3],q[3]),True);break   # parts of one flag with a white stripe between them
    else:m.append(r)
  edge=m
  for y0,y1,x0,x1,_ in edge:keep[y0:y1,x0:x1]=True
  out[keep]=rgb[keep]
  res=np.dstack([out,a])
  for e in edge:   # thin grey frame round a flag with white stripes
    if not e[4]:continue
    y0,y1,x0,x1=e[0],e[1]-1,e[2],e[3]-1
    for (ys,xs) in ((slice(y0,y0+1),slice(x0,x1+1)),(slice(y1,y1+1),slice(x0,x1+1)),(slice(y0,y1+1),slice(x0,x0+1)),(slice(y0,y1+1),slice(x1,x1+1))):
      reg=res[ys,xs];reg[...,:3]=reg[...,:3]*.6+np.array([150,150,150])*.4;reg[...,3]=np.maximum(reg[...,3],120)
  Image.fromarray(np.clip(res,0,255).astype(np.uint8)).save(f.replace('.webp','-lt.webp'),quality=92,method=6)
  print(f,len(edge),'flag(s)')
