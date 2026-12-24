import cv2,numpy as np
P={"photo.jpg":("photo-cut.png",[(400,178),(355,190),(310,215),(275,245),(258,285),(245,295),(238,340),(228,380),(230,440),(222,470),(195,478),(172,510),(165,550),(130,555),(110,580),(110,610),(60,622),(0,640),(0,712),(401,712)]),
"freeze.png":("freeze-cut.png",[(190,262),(130,270),(80,300),(50,335),(33,380),(28,400),(28,440),(35,490),(38,560),(30,605),(20,640),(12,670),(15,690),(0,700),(0,712),(401,712),(401,625),(385,580),(360,545),(335,520),(340,480),(348,430),(345,400),(335,390),(325,340),(290,300),(240,270)])}
out=[]
for f,(o,p) in P.items():
    im=cv2.imread("proj/public/"+f); h,w=im.shape[:2]
    pts=(np.array(p)*[w/400,h/711]).astype(np.int32)
    m0=np.zeros((h,w),np.uint8); cv2.fillPoly(m0,[pts],1)
    k=lambda n:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n))
    pad=cv2.copyMakeBorder(m0,60,60,60,60,cv2.BORDER_REPLICATE)
    inn=cv2.erode(pad,k(41))[60:-60,60:-60]; ou=cv2.dilate(pad,k(41))[60:-60,60:-60]
    m=np.where(inn==1,1,np.where(ou==0,0,np.where(m0==1,3,2))).astype(np.uint8)
    cv2.grabCut(im,m,None,np.zeros((1,65)),np.zeros((1,65)),6,cv2.GC_INIT_WITH_MASK)
    a=((m==1)|(m==3)).astype(np.uint8)
    a=cv2.morphologyEx(cv2.morphologyEx(a,cv2.MORPH_CLOSE,k(15)),cv2.MORPH_OPEN,k(15))
    n,l,s,_=cv2.connectedComponentsWithStats(a); a=(l==1+np.argmax(s[1:,4])).astype(np.float32)
    a=cv2.GaussianBlur(a,(0,0),2.2); a=np.clip((a-.45)/.5,0,1)
    cv2.imwrite("proj/public/"+o,np.dstack([im,(a*255).astype(np.uint8)]))
    c=im*a[...,None]+np.array([160,40,200])*(1-a[...,None]); out.append(cv2.resize(c.astype(np.uint8),(700,1244),interpolation=cv2.INTER_AREA))
cv2.imwrite("see.jpg",np.hstack(out))
