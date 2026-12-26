// Сайт собирается в обычные файлы (npm run build → out/), их отдаёт nginx: отдельный процесс не нужен.
module.exports = {
  // Готовые картинки отдаются как есть: сервера, который их пересжимает, нет.
  images: { loader: 'akamai', path: '/' },
  webpack: (config, { isServer }) => {
    if (isServer) {
      require('./scripts/generate-sitemap')
    }

    return config
  },
}
