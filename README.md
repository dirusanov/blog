# Blog

Блог https://d-rusanov.ru. Статьи лежат в `_posts/*.md`.

```
npm install --legacy-peer-deps --ignore-scripts
npm run build        # собирает обычные файлы в out/
scripts/deploy.sh    # выкладывает out/ на VPS
```

Отдельного процесса нет: файлы из `/var/www/d-rusanov-blog` отдаёт nginx (`location /` в `/etc/nginx/sites-available/d-rusanov.ru`).
На том же адресе живёт личная панель `/pult/`, поэтому чужие скрипты на страницы блога не добавлять: они получили бы к ней доступ.
Разрешена только Яндекс Метрика, остальное закрыто заголовком Content-Security-Policy.
