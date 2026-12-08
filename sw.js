/* Service worker for the Drift browser (Scramjet). Only touches requests under /~/sj/. */
importScripts("/controller/controller.sw.js");
/* Super Mario Galaxy needs threads (crossOriginIsolated). Its frame is given Document-Isolation-Policy so it can have them while the rest of MythOS stays as it is. */
function isoGame(u){try{u=decodeURIComponent(u)}catch(e){}return /githack\.com/i.test(u)}
addEventListener("fetch", (e) => {
	if ($scramjetController.shouldRoute(e)) {
		const p = $scramjetController.route(e);
		if ((e.request.destination === "iframe" || e.request.destination === "document") && isoGame(e.request.url)) {
			e.respondWith(p.then((r) => { const h = new Headers(r.headers); h.set("Document-Isolation-Policy", "isolate-and-credentialless"); h.set("Cross-Origin-Resource-Policy", "cross-origin"); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); }));
		} else e.respondWith(p);
	}
});
