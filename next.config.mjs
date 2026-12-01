/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // static export → plain files in ./out, served by Cloudflare (see wrangler.jsonc)
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
