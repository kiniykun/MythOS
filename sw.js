/* Service worker for the Drift browser (Scramjet). Only touches requests under /~/sj/. */
importScripts("/controller/controller.sw.js");
addEventListener("fetch", (e) => {
	if ($scramjetController.shouldRoute(e)) e.respondWith($scramjetController.route(e));
});
