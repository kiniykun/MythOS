/* Set this to YOUR MythOS server address, e.g. 'https://my-mythos.onrender.com'. Leave empty to use the same address the OS is loaded from.
   Drift (Scramjet) sends its network requests to this server. If MythOS is hosted at a different address than the server, also put this site's address in SJ_ORIGINS on the server (see DEPLOY.md). */
window.WINDOPE_SERVER='';
/* Azure / Entra ID: paste the Application (client) ID of your app registration here (looks like 00000000-0000-0000-0000-000000000000). */
window.WINDOPE_MS_CLIENT_ID='1953b565-703a-4a65-89b8-368703592cba';
/* Which accounts may sign in: 'common' = work/school + personal (default). Use your Directory (tenant) ID if the app is "this organization only". */
window.WINDOPE_MS_TENANT='common';

/* Jamendo client ID for the Music app (a public ID, safe in the browser). People can still set their own in the Music app's Settings. */
window.JAMENDO_CLIENT_ID='9d329704';

/* Assistant: the AI key is NOT stored here. Set AI_KEY, AI_BASE and AI_MODEL as environment variables on the server (see DEPLOY.md). */
