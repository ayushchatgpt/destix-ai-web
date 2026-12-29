import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), geolocation=(), microphone=(self)",
          },
          {
            key: "Link",
            value: '<https://ayush.company/sitemap.xml>; rel="sitemap", <https://ayush.company/.well-known/ard.json>; rel="describedby"; type="application/json"',
          },
          {
            key: "Content-Security-Policy-Report-Only",
            value: "default-src 'self' https:; script-src 'self' 'unsafe-inline' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: https:; connect-src 'self' https: wss:; frame-ancestors 'self';",
          },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/plain; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400",
          },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [
          {
            key: "Content-Type",
            value: "application/xml; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.ayush.company",
          },
        ],
        destination: "https://ayush.company/:path*",
        permanent: true,
      },
      // Documentation alias for AI crawlers
      {
        source: "/docs",
        destination: "/compliance",
        permanent: true,
      },
      // Common short aliases to canonical city URLs
      {
        source: "/nyc",
        destination: "/new-york",
        permanent: true,
      },
      {
        source: "/la",
        destination: "/los-angeles",
        permanent: true,
      },
      {
        source: "/bangalore",
        destination: "/bengaluru",
        permanent: true,
      },
      {
        source: "/gurgaon",
        destination: "/gurugram",
        permanent: true,
      },
      // Consolidate all legacy long paths into clean canonical city URLs
      {
        source: "/ai-voice-agent-delhi-ncr",
        destination: "/delhi",
        permanent: true,
      },
      {
        source: "/city/ai-voice-agent-delhi",
        destination: "/delhi",
        permanent: true,
      },
      {
        source: "/ai-calling/delhi-ncr",
        destination: "/delhi",
        permanent: true,
      },
      {
        source: "/ai-agency-delhi",
        destination: "/delhi",
        permanent: true,
      },
      {
        source: "/locations/delhi-ncr/:path*",
        destination: "/delhi",
        permanent: true,
      },
      {
        source: "/locations/delhi",
        destination: "/delhi",
        permanent: true,
      },
      {
        source: "/locations/mumbai/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/mumbai",
        permanent: true,
      },
      {
        source: "/locations/mumbai",
        destination: "/mumbai",
        permanent: true,
      },
      {
        source: "/locations/bengaluru/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/bengaluru",
        permanent: true,
      },
      {
        source: "/locations/bengaluru",
        destination: "/bengaluru",
        permanent: true,
      },
      {
        source: "/locations/hyderabad/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/hyderabad",
        permanent: true,
      },
      {
        source: "/locations/hyderabad",
        destination: "/hyderabad",
        permanent: true,
      },
      {
        source: "/locations/pune/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/pune",
        permanent: true,
      },
      {
        source: "/locations/pune",
        destination: "/pune",
        permanent: true,
      },
      {
        source: "/locations/chennai/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/chennai",
        permanent: true,
      },
      {
        source: "/locations/chennai",
        destination: "/chennai",
        permanent: true,
      },
      {
        source: "/locations/gurugram/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/gurugram",
        permanent: true,
      },
      {
        source: "/locations/gurugram",
        destination: "/gurugram",
        permanent: true,
      },
      {
        source: "/locations/noida/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/noida",
        permanent: true,
      },
      {
        source: "/locations/noida",
        destination: "/noida",
        permanent: true,
      },
      {
        source: "/locations/dubai/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/dubai",
        permanent: true,
      },
      {
        source: "/locations/dubai",
        destination: "/dubai",
        permanent: true,
      },
      {
        source: "/locations/uk/london/:path*",
        destination: "/london",
        permanent: true,
      },
      {
        source: "/locations/london",
        destination: "/london",
        permanent: true,
      },
      {
        source: "/locations/uk/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/uk",
        permanent: true,
      },
      {
        source: "/locations/uk",
        destination: "/uk",
        permanent: true,
      },
      {
        source: "/locations/usa/new-york/:path*",
        destination: "/new-york",
        permanent: true,
      },
      {
        source: "/locations/new-york",
        destination: "/new-york",
        permanent: true,
      },
      {
        source: "/locations/usa/miami/:path*",
        destination: "/miami",
        permanent: true,
      },
      {
        source: "/locations/miami",
        destination: "/miami",
        permanent: true,
      },
      {
        source: "/locations/usa/los-angeles/:path*",
        destination: "/los-angeles",
        permanent: true,
      },
      {
        source: "/locations/usa/:path*",
        destination: "/us",
        permanent: true,
      },
      {
        source: "/locations/usa",
        destination: "/us",
        permanent: true,
      },
      {
        source: "/locations/europe/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/europe",
        permanent: true,
      },
      {
        source: "/locations/europe",
        destination: "/europe",
        permanent: true,
      },
      {
        source: "/locations/india/:sub((?!ai-automation$|ai-web-agency$).+)",
        destination: "/india",
        permanent: true,
      },
      {
        source: "/locations/india",
        destination: "/india",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
