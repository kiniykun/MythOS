# Re-run after editing Settings/Explorer/Music: python3 build-inline.py
# NOTE: Drift (Browser) is deliberately NOT inlined: its Scramjet engine needs a real http(s) page URL, not srcdoc.
# Embeds the apps so they work when index.html is opened straight from disk (file://)
import json
apps=['script/Apps/Settings/index.html','script/Apps/Explorer/index.html','script/Apps/Explorer/classic.html','script/Apps/Music/index.html','script/Apps/Store/index.html','script/Apps/YouTube/index.html','script/Apps/Customize/index.html','script/Apps/Messages/index.html']
open('inline-apps.js','w').write('window._INLINE_APPS='+json.dumps({a:open(a,encoding='utf8').read() for a in apps})+';')

# Store packages: the Xbox app's files live in the Store and are copied into the OS when it is installed
import base64,os,mimetypes
def pack(pid):
    d='script/Apps/Store/pkg/'+pid; files={}
    for f in sorted(os.listdir(d)):
        if f=='index.html': continue
        mt=mimetypes.guess_type(f)[0] or 'application/octet-stream'
        files[f]='data:'+mt+';base64,'+base64.b64encode(open(d+'/'+f,'rb').read()).decode()
    html=open(d+'/index.html',encoding='utf8').read()
    open('script/Apps/Store/pkg/'+pid+'.js','w').write('window._PKGS=window._PKGS||{};window._PKGS['+json.dumps(pid)+']='+json.dumps({'html':html,'files':files})+';')
pack('xbox')
pack('ai')
pack('mythtv')

# Launcher pages: index.html loads the page of the right build as a script, so it also works from file://
open('app.js','w',encoding='utf8').write('window.__H='+json.dumps(open('app.html',encoding='utf8').read())+';')
