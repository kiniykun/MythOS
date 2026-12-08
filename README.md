# MythOS

A full desktop experience that lives in your browser. Grand Opening edition.

## YouTube audio and video (Cobalt)

The server has a `POST /api/cobalt` route. Send `{ "url": "<YouTube link>", "downloadMode": "audio" | "auto" }` and it returns `{ ok, url, filename }`, a direct stream/download link. It asks https://xenon.zone first and falls back to https://cjs.nz, so the browser never hits CORS or Google. The Music and YouTube apps use it when a YouTube link is pasted or played. Set `COBALT_API_KEY` if your cobalt server needs one. Needs Node 18 or newer.

## Features

- A polished first-run setup with light and dark looks and your own accent colour
- Sign in with Microsoft or keep a private local account, with your own name and picture
- A desktop with draggable icons, a taskbar, a Start menu and a quick settings panel
- Windows you can move, resize, snap and minimize, just like a real PC
- Files app with folders, drag and drop, and a working Recycle Bin you can restore from
- A Recycle Bin icon on the desktop that shows an empty bin, and turns into a full bin when there are deleted items to restore
- Live wallpapers, including the Bloom collection, and your own uploads
- Personalization: themes, accent colours, fonts, rounded corners and glass effects
- Drift browser with a clock new-tab page, your own background, and real Chrome extensions from the Chrome Web Store
- Built-in apps for everyday use, including messages to chat with friends
- MythOS Store for apps and games, including MythTV for movies and series
- An Xbox app with its own MythOS Store page, My games, controller support, and X-button support on PlayStation controllers
- Right-click the taskbar to turn on Auto-hide taskbar: it slides down and comes back when you touch the bottom of the screen
- Microsoft accounts use their own Xbox gamertag, picture and gamerscore in the Xbox app
- Right-click menus everywhere, and your settings are saved for next time

More coming soon.

© kiniykun. All rights reserved.
