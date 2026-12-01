/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  transpilePackages: ["gifenc"],
  experimental: {
    optimizePackageImports: ["@radix-ui/react-*", "lucide-react", "sonner"],
  },
  webpack(config) {
    // ONNX Runtime's .wasm files (up to 27 MB) exceed Pages' 25 MiB file limit.
    // They load from R2 instead (lib/remove-background.worker.ts), so don't write them into the build.
    config.module.rules.push({ test: /ort-wasm.*\.wasm$/, type: "asset/resource", generator: { emit: false } });
    return config;
  },
};

module.exports = nextConfig;
