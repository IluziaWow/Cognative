// Cognitive - service worker.
// - lets the game be installed as an app (Add to Home Screen)
// - shows the daily reminder notification (with vibration) and opens the game when it is tapped
// - already understands Web Push messages, for reminders when the app is closed (needs a small push server later)

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

// the game files are loaded from the network (the browser keeps its own cache); nothing is changed here
self.addEventListener('fetch', function () {});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) return list[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});

self.addEventListener('push', function (e) {
  var d = {};
  try { d = e.data ? e.data.json() : {}; } catch (x) { d = {}; }
  e.waitUntil(self.registration.showNotification(d.title || 'Time to train your brain', {
    body: d.body || 'Your daily workout is ready.',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    vibrate: [250, 120, 250, 120, 500],
    tag: 'cog-daily',
    renotify: true,
    data: { url: './' }
  }));
});
