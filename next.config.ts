import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve /public images as they are: Vercel image optimisation is a paid allowance on the Hobby plan
    // and answers 402 once it is used up, which leaves every next/image blank.
    unoptimized: true,
    // Serve the large PNG artwork as AVIF/WebP (SEO audit, image section).
    formats: ["image/avif", "image/webp"],
  },
  // Baseline security headers. HSTS is already sent by Vercel.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          // Only the SuperMIA voice widget (an iframe from alpha.supermia.ai)
          // gets the microphone; `microphone=()` blocked it, so its voice call
          // failed with "Permission denied". `self` must be listed as well: a
          // page can only delegate a feature to an iframe that it holds itself.
          {
            key: "Permissions-Policy",
            value: 'camera=(), microphone=(self "https://alpha.supermia.ai"), geolocation=()',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Category pages were removed; posts live at /blog/<slug>. The old
      // category URLs were indexed, so send them to the blog hub permanently.
      {
        source: "/blog/category/:category*",
        destination: "/blog",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
