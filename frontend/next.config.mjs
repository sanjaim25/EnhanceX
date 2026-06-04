const lifecycleEvent = process.env.npm_lifecycle_event;
const isDevRuntime = lifecycleEvent === "dev";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  distDir: isDevRuntime ? ".next-dev" : ".next",
  images: {
    unoptimized: true,
    remotePatterns: [{ protocol: "http", hostname: "localhost", port: "8000" }],
  },
};

export default nextConfig;
