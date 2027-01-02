import json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);g=b.new_page();g.on('pageerror',lambda e:print('ERR',e));g.goto('file://'+__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/'+(__import__('os').environ.get('PAGE') or 'cur1.html')+'')
    d=g.evaluate("({dur:DUR,x0:X0,x1:X1,hits:HITS.map(h=>[c2t(h[0]),h[4],h[3],h[0]]),c:Object.fromEntries([.4,.78,2.0,2.62,3.9,4.3,4.5,4.72,4.98,5.2,5.38,5.56,5.74,6.15,7.0,7.1,7.83,8.06,8.2,8.84,9.35,10.44,10.95,11.95,12.3,12.78,13.05,13.5].map(c=>[c,c2t(c)]))})")
    json.dump(d,open('info.json','w'));print(d)
