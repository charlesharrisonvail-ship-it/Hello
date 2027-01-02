#!/bin/bash
# Data stage for a new reel: run in the work dir made by newreel.py. tag = $1
cd "$(dirname "$0")"; T=$1
python3 extract.py > extract.log 2>&1 &
(env -u AWS_ACCESS_KEY_ID -u AWS_SECRET_ACCESS_KEY -u AWS_SESSION_TOKEN -u AWS_PROFILE python3 roads.py > roads.log 2>&1) &
timeout 2400 python3 fetch_$T.py > fetch.log 2>&1
./getall.sh > getall.log 2>&1
python3 -c "
from PIL import Image; import numpy as np
for k,n in (('ddem',1230),('mdem',2001)):
    a=np.asarray(Image.open(f'dl/{k}.tif'),dtype='<f4'); assert a.shape==(n,n),a.shape; a.tofile(f'ski/{k}.f32'); print(k,a.min(),a.max())
" > dem.log 2>&1
wait
echo DATA_DONE >> dem.log
