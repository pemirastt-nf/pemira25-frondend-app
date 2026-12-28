import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/pemirasttnf-25",
  output: 'standalone',
  allowedDevOrigins: ["localhost:3000", "10.0.3.111:3000"],
  reactCompiler: true,
  async headers() {
    return [
      {
        source: "/:path*",
        basePath: false,
        has: [
          {
            type: "host",
            value: ".*\\.vercel\\.app",
          },
        ],
        missing: [
          {
            type: "header",
            key: "x-oktaa-proxy",
            value: "1",
          },
        ],
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/pemirasttnf-25/:path*",
        basePath: false,
        has: [{ type: "host", value: "pemira-sttnf.vercel.app" }],
        missing: [{ type: "header", key: "x-oktaa-proxy", value: "1" }],
        destination: "https://web.oktaa.my.id/pemirasttnf-25/:path*",
        permanent: false,
      },
      {
        source: "/:path*",
        basePath: false,
        has: [{ type: "host", value: "pemira-sttnf.vercel.app" }],
        missing: [{ type: "header", key: "x-oktaa-proxy", value: "1" }],
        destination: "https://web.oktaa.my.id/pemirasttnf-25",
        permanent: false,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**"
      }
    ]
  }
};

export default nextConfig;
