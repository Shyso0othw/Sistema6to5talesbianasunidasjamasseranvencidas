self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(clients.claim())
})

self.addEventListener('push', (event) => {
  let data
  try {
    data = event.data ? event.data.json() : {}
  } catch {
    data = { title: 'Nueva notificación', body: '' }
  }
  const title = data.title || 'Sistema'
  const options = {
    body: data.body || '',
    icon: data.icon || '/Flor%20wachina%20en%20violeta.png',
    badge: data.badge || '/Flor%20wachina%20en%20violeta.png',
    tag: data.tag || 'sistema-dev',
    data: data.data || {},
    vibrate: [200, 100, 200],
    requireInteraction: true,
    silent: false,
  }
  event.waitUntil(self.registration.showNotification(title, options))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const urlToOpen = new URL('/', self.location.origin).href
  const promise = clients.matchAll({ type: 'window', includeUncontrolled: true })
    .then((windowClients) => {
      for (const client of windowClients) {
        if (client.url === urlToOpen && 'focus' in client) {
          return client.focus()
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(urlToOpen)
      }
    })
  event.waitUntil(promise)
})
