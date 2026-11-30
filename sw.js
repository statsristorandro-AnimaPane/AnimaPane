// Renko Stats — service worker minimo: rende il sito installabile come app.
// Nessuna cache dei dati: le statistiche arrivano sempre aggiornate da Supabase.
const VERSION = "rs-1.5.0";
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // pagine e file del sito: sempre dalla rete; se offline, messaggio semplice
  e.respondWith(fetch(req).catch(() => new Response(
    "<!doctype html><meta charset=utf-8><meta name=viewport content='width=device-width'><body style='font-family:sans-serif;padding:30px;text-align:center'><h2>Sei offline</h2><p>Connettiti a Internet per vedere le statistiche.</p></body>",
    { headers: { "Content-Type": "text/html; charset=utf-8" } })));
});
