# Re-run after editing ANY app:  python3 build-inline.py
# NOTE: Drift (Browser) is deliberately NOT inlined: its Scramjet engine needs a real http(s) page URL, not srcdoc.
#
# Two kinds of apps:
#  1. Built into the OS (inline-apps.js): Files, Settings, the Store, Customize. These update with MythOS (Settings > Software update).
#  2. Store apps (script/Apps/Store/pkg/<id>.js): Xyth, MythGPT, Minecraft, Roblox, MythTV, Music, YouTube, Messages.
#     Each gets a fingerprint ("rev") made from its files. Any change to an app changes its fingerprint, and the Store then shows
#     "Update" for it automatically. You no longer have to remember to bump a number.
import json, hashlib, base64, os, mimetypes

apps=['script/Apps/Settings/index.html','script/Apps/Explorer/index.html','script/Apps/Explorer/classic.html','script/Apps/Store/index.html','script/Apps/Customize/index.html']
open('inline-apps.js','w').write('window._INLINE_APPS='+json.dumps({a:open(a,encoding='utf8').read() for a in apps})+';')

REV={}
def pack(pid, html_path=None):
    d='script/Apps/Store/pkg/'+pid; files={}
    if os.path.isdir(d):
        for f in sorted(os.listdir(d)):
            if f=='index.html': continue
            mt=mimetypes.guess_type(f)[0] or 'application/octet-stream'
            files[f]='data:'+mt+';base64,'+base64.b64encode(open(d+'/'+f,'rb').read()).decode()
    html=open(html_path or d+'/index.html',encoding='utf8').read()
    rev=hashlib.sha1(json.dumps({'html':html,'files':files},sort_keys=True).encode()).hexdigest()[:8]
    REV[pid]=rev
    open('script/Apps/Store/pkg/'+pid+'.js','w').write('window._PKGS=window._PKGS||{};window._PKGS['+json.dumps(pid)+']='+json.dumps({'html':html,'files':files,'rev':rev})+';')

pack('xbox')
pack('ai')
pack('mythtv')
pack('roblox')
pack('carrot')
pack('music','script/Apps/Music/index.html')
pack('feedback','script/Apps/Feedback/index.html')
pack('youtube','script/Apps/YouTube/index.html')
pack('messages','script/Apps/Messages/index.html')

# the latest fingerprint of every Store app. app-rev.js loads with the OS; app-rev.json is fetched live by the Store's "Check for Updates"
open('app-rev.js','w').write('window.APP_REV='+json.dumps(REV,sort_keys=True)+';')
open('app-rev.json','w').write(json.dumps(REV,sort_keys=True))
print('built', len(apps), 'built-in apps and', len(REV), 'Store apps:', REV)
