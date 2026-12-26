#!/bin/bash
# Выложить собранный блог: сначала новые файлы, потом страницы, старые удаляются последними.
set -eu
cd "$(dirname "$0")/.."
[ -s out/index.html ] || { echo "Сначала npm run build"; exit 1; }
TO=vps:/var/www/d-rusanov-blog/
rsync -a --chmod=D755,F644 --exclude '*.html' out/ "$TO"
rsync -a --chmod=D755,F644 --delete-after out/ "$TO"
curl -fsS -o /dev/null https://d-rusanov.ru/ && echo "Выложено: https://d-rusanov.ru/"
