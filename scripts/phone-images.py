# Run after adding or changing pictures:  python scripts/phone-images.py "."
# Makes three lighter copies of every large picture, so a phone never loads the full file:
#   public/images/xs (480 px)   public/images/sm (800 px)   public/images/md (1280 px)
# and updates data/image-widths.json (full widths) and data/image-tones.json (colour shown while a picture loads)
# and data/image-sizes.json (width and height, so the page keeps its place while pictures load).
import os,sys,json
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
R=sys.argv[1] if len(sys.argv)>1 else '.'; I=R+'/public/images'
SIZES={'xs':(480,68),'sm':(800,72),'md':(1280,72)}
def go(f):
    p=f'{I}/{f}'; im=Image.open(p); w=im.width; rgb=im.convert('RGB')
    if w>1000:
        for d,(s,q) in SIZES.items():
            o=f'{I}/{d}/{f}'
            if s>=w: continue
            if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(p):
                os.makedirs(os.path.dirname(o),exist_ok=True); rgb.resize((s,round(im.height*s/w)),Image.LANCZOS).save(o,'WEBP',quality=q,method=5)
    c=rgb.resize((1,1),Image.BOX).getpixel((0,0))
    return f,w,'#%02x%02x%02x'%c,im.height
if __name__=='__main__':
    fs=[os.path.relpath(os.path.join(d,f),I).replace('\\','/') for d,_,x in os.walk(I) for f in x if f.endswith('.webp')]
    fs=sorted(f for f in fs if f.split('/')[0] not in SIZES and f!='og-image.webp')
    with ProcessPoolExecutor(6) as e: r=list(e.map(go,fs,chunksize=8))
    json.dump({f:w for f,w,*_ in r if w>1000},open(R+'/data/image-widths.json','w'),indent=0)
    json.dump({f:c for f,_,c,_ in r},open(R+'/data/image-tones.json','w'),indent=0)
    json.dump({f:[w,h] for f,w,_,h in r},open(R+'/data/image-sizes.json','w'),separators=(',',':'))
    keep={f for f,*_ in r}; gone=0
    for s in SIZES:
        for d,_,x in os.walk(f'{I}/{s}'):
            for f in x:
                if os.path.relpath(os.path.join(d,f),f'{I}/{s}').replace('\\','/') not in keep: os.remove(os.path.join(d,f)); gone+=1
    print(len(r),'pictures;',gone,'old small copies removed')
