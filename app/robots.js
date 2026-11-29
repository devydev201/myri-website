const baseUrl = 'https://myrimedicalbilling.com'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/__forms.html', '/staff'],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
