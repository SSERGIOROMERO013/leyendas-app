#!/usr/bin/env python3
"""Arma index.html (app real) y demo.html (muestra sin Supabase) desde src/."""
import os
d=os.path.dirname(os.path.abspath(__file__));r=lambda f:open(os.path.join(d,f),encoding='utf-8').read()
shell,css,js=r('shell.html'),r('app.css'),r('world.js')+'\n'+r('app.js')
page=shell.replace('/*CSS*/',css.rstrip('\n'))
real='<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>\n<script>\n'+js+'</script>'
demo='<script>window.DEMO_SEED='+r('seed.json').replace('</','<\\/')+';</script>\n<script>\n'+r('demo.js')+'</script>\n<script>\n'+js+'</script>'
open(os.path.join(d,'..','index.html'),'w',encoding='utf-8').write(page.replace('<!--SCRIPTS-->',real))
open(os.path.join(d,'..','demo.html'),'w',encoding='utf-8').write(page.replace('<!--SCRIPTS-->',demo).replace('<title>Leyendas Ecom</title>','<title>Leyendas Ecom · Muestra</title>'))
print('ok')
