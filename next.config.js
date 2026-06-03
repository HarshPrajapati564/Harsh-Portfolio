/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.microlink.io" },
      { protocol: "https", hostname: "edutorapp.com" },
      { protocol: "https", hostname: "www.edutorapp.com" },
      { protocol: "https", hostname: "printlabx.com" },
      { protocol: "https", hostname: "nfsenterprise.com" },
      { protocol: "https", hostname: "www.cscpalanpur.org" },
      { protocol: "https", hostname: "cscpalanpur.org" },
    ],
  },
};

module.exports = nextConfig;
