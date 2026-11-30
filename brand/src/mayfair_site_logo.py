# Builds logo-uk.png (white on transparent) from brand/NeMayfair-2026.png: keeps the coloured Big Ben and crown,
# replaces the waving flag (whose white merged with the background) with a clean flat Union Jack on a clean pole.
# Run from the repo root: python3 brand/src/mayfair_site_logo.py
from PIL import Image, ImageDraw
import numpy as np
from scipy import ndimage
a=np.asarray(Image.open('brand/NeMayfair-2026.png').convert('RGB')).astype(np.float32)
H,W,_=a.shape
mx=a.max(2);mn=a.min(2);lum=a.mean(2)
col=(mx-mn)>45
white=(lum>200)&~col
lab,n=ndimage.label(white)
border=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
bg=np.isin(lab,list(border))
out=np.zeros((H,W,4),np.float32)
out[...,:3]=255;out[...,3]=np.clip((255-lum-28)*255/200,0,255)
out[col,:3]=a[col];out[col,3]=255
by,bx=np.where(col[300:,250:400]);by=by+300;bx=bx+250
sub=(slice(by.min(),by.max()+1),slice(bx.min(),bx.max()+1));m=white[sub]&~bg[sub]
o=out[sub];o[m]=[255,255,255,255]
out[138:190,434:490]=0
out[138:220,414:429]=0
out[138:201,429:434]=0
im=Image.fromarray(np.clip(out,0,255).astype(np.uint8),'RGBA')
S=8;pole=Image.new('RGBA',(W*S,H*S),(0,0,0,0));ImageDraw.Draw(pole).line([(432.7*S,145*S),(420.6*S,222*S)],fill=(255,255,255,255),width=int(1.9*S))
im.alpha_composite(pole.resize((W,H),Image.LANCZOS))
S=16; fw,fh=48,24; fx,fy=433,146
uj=Image.new('RGBA',(60*S,30*S),(1,33,105,255));d=ImageDraw.Draw(uj)
def L(x0,y0,x1,y1,w,c): d.line([(x0*S,y0*S),(x1*S,y1*S)],fill=c,width=int(w*S))
WHT=(255,255,255,255);RED=(200,16,46,255)
L(0,0,60,30,6,WHT);L(0,30,60,0,6,WHT);L(0,0,60,30,2,RED);L(0,30,60,0,2,RED)
d.rectangle((25*S,0,35*S,30*S),fill=WHT);d.rectangle((0,10*S,60*S,20*S),fill=WHT)
d.rectangle((27*S,0,33*S,30*S),fill=RED);d.rectangle((0,12*S,60*S,18*S),fill=RED)
im.alpha_composite(uj.resize((fw,fh),Image.LANCZOS),(fx,fy))
bb=im.getbbox()
im=im.crop((max(0,bb[0]-4),max(0,bb[1]-4),min(W,bb[2]+4),min(H,bb[3]+4)))
im=im.resize((im.width*2,im.height*2),Image.LANCZOS)
im.save('logo-uk.png',optimize=True)
prev=Image.new('RGBA',(im.width+40,im.height+40),(14,15,18,255));prev.alpha_composite(im,(20,20));prev.convert('RGB').save('/tmp/uk-logo-preview.png')
prev.crop((700,0,1000,260)).resize((600,520),Image.LANCZOS).convert('RGB').save('/tmp/uk-flag-zoom.png')
