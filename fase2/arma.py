#!/usr/bin/env python3
"""Une las partes de src/ en un único HTML con las tipografías dentro. Uso: python3 arma.py [salida]"""
import base64,glob,os,sys
D=os.path.dirname(os.path.abspath(__file__))
R=lambda p:open(os.path.join(D,p),encoding='utf8').read()
b64=lambda p:base64.b64encode(open(os.path.join(D,p),'rb').read()).decode()
js='\n'.join(R('src/'+os.path.basename(f)).rstrip() for f in sorted(glob.glob(os.path.join(D,'src','*.js'))))
h=R('src/pagina.html').replace('/*FUENTES*/',"@font-face{font-family:Molle;font-style:italic;src:url(data:font/woff2;base64,%s) format('woff2')}@font-face{font-family:Jost;font-weight:400 800;src:url(data:font/woff2;base64,%s) format('woff2')}"%(b64('fonts/Molle.woff2'),b64('fonts/Jost.woff2'))).replace('/*CODIGO*/',js)
o=sys.argv[1] if len(sys.argv)>1 else os.path.join(D,'carrerilla.html')
open(o,'w',encoding='utf8').write(h);print(o,len(h.encode())//1024,'KB')
