import { HOMEPAGE, AUTHOR, TITLE, DESCRIPTION } from '@/lib/constants'

export default {
  title: TITLE,
  description: DESCRIPTION,
  canonical: HOMEPAGE,
  languageAlternates: [
    {
      hrefLang: 'ru',
      href: HOMEPAGE,
    },
  ],
  openGraph: {
    profile: {
      username: AUTHOR,
    },
    type: 'blog',
    locale: 'ru',
    url: HOMEPAGE,
    site_name: 'Rusanov Blog',
    images: [
      {
        url: 'https://d-rusanov.ru/icons/maskable_icon_x512.png',
        width: 512,
        height: 512,
        alt: "rusanov's Blog",
      },
    ],
  },
  twitter: {
    cardType: 'summary_large_image',
  },
}
