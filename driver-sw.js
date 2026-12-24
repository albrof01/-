// عامل خدمة خاص بتطبيق الكابتن (للتثبيت والإشعارات)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(x => x.url.includes('driver.html'));
    return c ? c.focus() : self.clients.openWindow('driver.html');
  }));
});
