export const dynamic = 'force-static'

export default function sitemap() {
  const languages = { en:'https://threesixteen.me/en', ar:'https://threesixteen.me/ar' }
  return Object.values(languages).map(url => ({url, alternates:{languages}}))
}
