// Remplace l'ancien service worker de ici.be/gedcom/ : efface ses copies hors ligne, se retire, et recharge les pages ouvertes,
// qui trouvent alors la redirection vers gen.ici.be. Les autres sites de ici.be ne sont pas touchés.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  const siens = ['lieux', 'evenements', 'epopee-sprites']
  for (const c of await caches.keys()) if (c.includes(self.registration.scope) || siens.includes(c)) await caches.delete(c)
  await self.clients.claim()
  const pages = await self.clients.matchAll({ type: 'window' })
  await self.registration.unregister()
  for (const p of pages) p.navigate(p.url).catch(() => {})
})()))
