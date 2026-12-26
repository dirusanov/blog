// Прежний сайт сохранял страницы всего домена в браузере. Этот файл убирает тот кэш и отключает себя.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', event =>
  event.waitUntil(
    caches
      .keys()
      .then(keys => Promise.all(keys.map(key => caches.delete(key))))
      .then(() => self.registration.unregister())
  )
)
