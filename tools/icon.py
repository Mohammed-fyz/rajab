# يولّد أيقونات التطبيق: نجمة ثمانية ذهبية + هلال على خلفية خضراء
import math, sys
from PIL import Image, ImageDraw
GREEN=(14,77,71); GOLD=(180,138,60); GOLD2=(231,211,164)
def star(d,cx,cy,R,r,fill):
    pts=[]
    for i in range(16):
        a=math.pi/8*i-math.pi/2; rr=R if i%2==0 else r
        pts.append((cx+rr*math.cos(a),cy+rr*math.sin(a)))
    d.polygon(pts,fill=fill)
def make(size,pad,round_bg,path):
    S=size*4; im=Image.new('RGBA',(S,S),(0,0,0,0)); d=ImageDraw.Draw(im)
    if round_bg: d.rounded_rectangle([0,0,S-1,S-1],radius=int(S*.22),fill=GREEN)
    else: d.rectangle([0,0,S,S],fill=GREEN)
    c=S/2; R=S*(0.5-pad)
    star(d,c,c,R,R*0.78,GOLD)
    d.ellipse([c-R*.66,c-R*.66,c+R*.66,c+R*.66],fill=GREEN)
    # هلال
    m=R*.48; d.ellipse([c-m,c-m,c+m,c+m],fill=GOLD2)
    o=m*.82; dx=m*.38; d.ellipse([c-o+dx,c-o-dx*.35,c+o+dx,c+o-dx*.35],fill=GREEN)
    im.resize((size,size),Image.LANCZOS).save(path)
out=sys.argv[1]
make(192,.08,False,out+'/icon-192.png')
make(512,.08,False,out+'/icon-512.png')
make(512,.2,False,out+'/icon-maskable.png')
make(1024,.2,False,out+'/icon-fg-1024.png')
