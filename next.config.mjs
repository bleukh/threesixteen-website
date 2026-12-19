const development = process.env.NODE_ENV === 'development'

export default {
  devIndicators: false,
  ...(development
    ? { async redirects() {
        return [{ source: '/', destination: '/en', permanent: false }]
      } }
    : { output: 'export' }),
}
