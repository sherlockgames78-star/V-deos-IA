import sys,base64,subprocess,os
from playwright.sync_api import sync_playwright
mode=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files'])
    g=b.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.goto('file://'+os.path.dirname(os.path.abspath(__file__))+'/'+(os.environ.get('PAGE') or 'index.html'))
    g.evaluate("document.fonts.load('700 60px Poppins').then(()=>{X.font='700 60px Poppins';X.fillText('a',0,0)})")
    shot=lambda t:base64.b64decode(g.evaluate("t=>{draw(t);return cv.toDataURL('image/jpeg',.93)}",t).split(',')[1])
    if mode=='s':
        for t in sys.argv[2:]: open(f'f_{float(t):05.2f}.jpg','wb').write(shot(float(t)))
    else:
        a,z,out=int(sys.argv[2]),int(sys.argv[3]),sys.argv[4]
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-threads','1','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','tmp_'+out],stdin=subprocess.PIPE)
        for i in range(a,z): f.stdin.write(shot(i/30))
        f.stdin.close(); assert f.wait()==0; os.rename('tmp_'+out,out)
