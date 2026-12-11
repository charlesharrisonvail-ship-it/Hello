import base64,sys
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../../assets/')
b=lambda p: base64.b64encode(open(p,'rb').read()).decode()
t=open('template.html').read()
app=open('app.js').read().replace('</script','<\\/script')
t=t.replace('__SG__',b(R+'fonts/space-grotesk-latin-wght-normal.woff2')).replace('__INTER__',b(R+'fonts/inter-latin-wght-normal.woff2')).replace('__LOGO__',b(R+'brand/official/hd-logo-horizontal-small.png'))
H=os.path.dirname(os.path.abspath(__file__))
for n in ['aerial','ridge','pinnacle','lodge','commons','stables','model']: t=t.replace('__P_'+n+'__',b(os.path.join(H,'photos',n+'-1200.webp')))
t=t.replace('__APP__',app)
open(sys.argv[1],'w').write(t)
