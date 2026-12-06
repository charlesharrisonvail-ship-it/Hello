"""Fill COUNT in a caption.md with the length of its short caption (the quoted block)."""
import re, sys
f=sys.argv[1]; s=open(f).read(); m=re.search(r'## Short.*?\n\n((?:>.*\n)+)',s)
t='\n'.join(l[2:] if l.startswith('> ') else l[1:] for l in m.group(1).rstrip('\n').split('\n'))
s=re.sub(r'\(under 400 characters: \w+\)',f'(under 400 characters: {len(t)})',s); open(f,'w').write(s); print(f,len(t))
