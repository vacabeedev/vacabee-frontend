/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  swcMinify: true,
  async redirects(){
    return[{
      source:'/',
      destination: '/sign-in',
      permanent:true,
    }]
  }
}

module.exports = nextConfig
