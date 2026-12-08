# Putting the MythOS server online

The whole project (the OS, the Microsoft sign-in check, chat servers and the usage info collector) runs from one small Node server. No packages to install.

## Easiest: run it on your PC
Windows: double-click `start-server.bat`. Mac/Linux: `./start-server.sh`. Open http://localhost:8080/

## Hosted (so it works on any device and in about:blank)
1. Put this folder on GitHub (keep the repo **private**).
2. Make a free account on Render, press New > Blueprint and pick the repo. It reads `render.yaml` and gives you a web address like `https://mythos.onrender.com`.
3. Open that address. MythOS, Microsoft sign-in and the chat servers all work from it.
4. In Azure (entra.microsoft.com > App registrations), add that same address (with a trailing /) as a **Single-page application** redirect URI, and put the Application (client) ID in `windope-config.js` as `WINDOPE_MS_CLIENT_ID`.
5. Look at your collected info at `https://YOUR-ADDRESS/insights/` using the ADMIN_KEY shown in Render > Environment.

Already hosting the OS somewhere else (zip-to-site)? Open `windope-config.js` and set `window.WINDOPE_SERVER` to your server address. Also add that site's address as a redirect URI in your Azure app registration.

Free hosts may sleep when idle (first load is slow) and some wipe files on restart, so the Render disk in `render.yaml` keeps accounts and info.

## Updating from a zip (unpack workflow)
`.github/workflows/unpack.yml` unpacks a new `MythOS.zip` into your GitHub repo for you, so you never have to upload files one by one (handy on a phone).
1. In your repo, use Add file > Upload files and upload the new `MythOS.zip` to the top level (not inside a folder).
2. The **Unpack MythOS** workflow runs by itself, copies everything into the repo and commits it. Render then redeploys.
3. To run it by hand: Actions tab > Unpack MythOS > Run workflow. You can choose whether to delete old files that are no longer in the zip and whether to delete the zip afterwards.
The workflow stops with an error if the zip is missing or has no `index.html`.

## Turning info collection off
- On the OS: Settings > System > Privacy > switch off "Send usage info". (MythOS also asks once on first start.)
- On the server: set the environment variable `COLLECT_USAGE=0` and it stores nothing, even if the OS sends it.

## On a phone (no computer)
The server needs a place to run. Easiest from a phone:
1. Open **replit.com** in your browser and sign in. Create a new **Node.js** app.
2. In the Files panel choose Upload and pick `MythOS.zip` (get it from this chat first).
3. Open the **Shell** tab and run:
   `unzip -o MythOS.zip && cd MythOS && HOST=0.0.0.0 ADMIN_KEY=pick-a-password node server/server.js`
4. Replit shows a web address for the running app. Open it: that is MythOS with working Microsoft sign-in, Messages and the insights page at `/insights/`.
5. To keep it running when the app is closed, use Replit's Deploy option (may be paid). Free runs stop when you leave.
Menus change over time, so follow Replit's current screens if they look different.

Free alternative later from a computer: GitHub (private repo) + Render using `render.yaml`, as above.

## Xbox profile (gamertag, picture, gamerscore)
People who signed in to MythOS with a Microsoft account get a one-tap "Use my Xbox profile" prompt the first time they open the Xbox app. It asks Microsoft for the `XboxLive.signin` permission and the MythOS server (`/api/xbox-profile`) turns that into the gamertag, picture and gamerscore. Nothing is stored on the server. Local accounts keep their own name.
- Your Azure app registration must allow personal Microsoft accounts (the default `common` setting in `windope-config.js` does).
- A Microsoft account with no Xbox profile gets a short message instead.

## Assistant (AI) key
The key is never in the OS files. It only lives on the server, as an environment variable (on Render: Environment tab).

Option A (simplest, uses OpenRouter directly, the same provider as your clean-api):
- `OPENROUTER_API_KEY` your OpenRouter key
- `AI_MODEL` optional, default `anthropic/claude-sonnet-4.6`

Option B (use your hosted clean-api as the middle step):
- `AI_BASE` your API address ending in `/v1`, like `https://my-api.onrender.com/v1`
- `AI_KEY` the `API_KEY` you set on that API
- `AI_MODEL` an OpenRouter model name, like `anthropic/claude-sonnet-4.6`

Also optional: `AI_RPM` requests per minute per person (default 20).
The Assistant app sends chats to `/ai` on the MythOS server, which adds the key and relays the answer.
- `AI_ORIGINS` optional, extra website addresses allowed to use the Assistant (comma separated). By default only your own MythOS address can.

Privacy: the server relays each chat and keeps nothing. It does not save messages or log what people write. Chat history stays in each person's own browser. The AI provider (OpenRouter and the model's company) does receive the messages to answer them, so check their data settings.

## Free hosting on Render (no paid disk)
`render.yaml` is set to the free plan and has no disk. Render's free plan erases the server's files whenever it sleeps or redeploys, so accounts and Messages history are saved to a free Upstash Redis database instead:
1. Make a free account at upstash.com and create a Redis database (free plan).
2. Copy its REST URL and REST token (REST API section).
3. On Render, add them as `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`.
On start the server restores everything from there, and every change is copied back a moment later. Without these two variables it still runs, but history is lost whenever Render restarts it.

Free Render sleeps after 15 minutes without visitors and takes about a minute to wake. To keep it awake, add a free monitor (for example UptimeRobot) that opens `https://YOUR-APP.onrender.com/api/health` every 5 minutes.

Usage info (`/insights`) is stored in a temporary file and resets on restart on the free plan.

## Releasing updates
- **New MythOS version:** raise `build` and `version` in `update.js`, `version.json` and the small script at the top of `index.html`. People who open the new copy see the "MythOS needs to be updated" screen once, then the OS reboots to the lock screen. Put the list of what's new in `CUR.notes` if you want it to differ from the default.
- **Store app changed (Xyth, MythGPT):** raise that app's number in `APP_VER` in `script.js`. Anyone who has it installed gets a notification and an Update button in the Store, with no uninstalling needed. Their games, chats and settings stay.

## Drift browser: Scramjet, WebSockets and the private-address guard
- Drift ships Scramjet core 2.1.0 (`@mercuryworkshop/scramjet` 2.1.0-2) with controller 0.1.0. The controller refuses to start unless the two versions match, so always update `scramjet/` and `controller/` together.
- Drift uses Scramjet in the browser (service worker `/sw.js`). The server only makes the network requests: `/sjt` for pages and files, `/sjws` for WebSockets, `/fav` for site icons. Drift only ever opens sites through Scramjet. If Scramjet can't start (server unreachable, blocked service worker, engine files missing) Drift shows a "Scramjet isn't running" page that says why, with a Try again button, instead of loading the site some other way.
- **Using your own clone (no windope.onrender.com needed).** Nothing in MythOS points at windope.onrender.com: Drift talks to the server in Settings > Accounts, else `WINDOPE_SERVER` in `windope-config.js`, else the address MythOS was loaded from.
  - *MythOS and the server on the same address* (the normal Render/Replit/`node server/server.js` setup): nothing to set. Deploy your own copy and open it.
  - *MythOS on one address, your server on another* (for example a static host or zip-to-site copy plus your own Render service): set `WINDOPE_SERVER` in `windope-config.js` to your server's address, and on the server set `SJ_ORIGINS` to the address MythOS is loaded from (comma separate several, no path), for example `SJ_ORIGINS=https://my-site.com,https://my-clone.pages.dev`. Only listed addresses can use your relay.
  - The site that shows MythOS must serve the whole folder from its root (`/scramjet`, `/controller`, `/sw.js`) over https (or localhost). A service worker can't run from a sub-folder like `user.github.io/repo/`, so use a custom domain or the root of a host.
  - If an old copy of MythOS saved your old server address in Settings > Accounts, clear that box or it will keep pointing there.
  - To get your own `*.onrender.com` name, change `name: windope` in `render.yaml` before you create the Blueprint.
- `/sjt`, `/sjws`, `/px`, `/fc` and `/fav` refuse private and local addresses (127.x, 10.x, 192.168.x, 169.254.x, localhost, `*.internal` and so on), including when they are written as IP numbers. Set `PX_ALLOW_PRIVATE=1` only for local testing.
- WebSockets need a host that passes HTTP upgrades through (Render, Replit and a plain Node run all do; some CDNs and free reverse proxies don't).

## Music: Deezer
- Music uses Deezer's free public API (no key) for artist photos, artist pages and missing cover art. Deezer sends no CORS headers, so the server relays it at `/dz` (only `api.deezer.com`, cached for an hour). Without the server, Music falls back to JSONP, so it still works on static hosting.
- Deezer only gives 30 second clips. Playing a song from an artist page finds the full song in the music service and keeps Deezer's cover and artist photo on it; if no full song is found it plays the 30 second clip.
