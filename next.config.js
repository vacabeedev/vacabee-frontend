/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  experimental: {
    appDir: true,
  },
  async redirects(){
    return[{
      source:'/',
      destination: '/sign-in',
      permanent:true,
    },{
      source:'/.well-known/apple-developer-merchantid-domain-association',
      destination: 'https://api.vacabee.com/.well-known/apple-developer-merchantid-domain-association',
      basePath: false,
      permanent:true,
    }]
  }
}

module.exports = nextConfig
