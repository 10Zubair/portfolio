import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray `package.json` and `pnpm-lock.yaml` sit in the home directory, so
  // Next infers `/Users/macbook` as the workspace root and Turbopack ends up
  // file-watching the whole home folder. Pinning the root keeps the watcher
  // inside this project.
  // Next transpiles this file to CommonJS, so `__dirname` is the correct
  // reference here — `import.meta` would throw.
  turbopack: { root: __dirname },
};

export default nextConfig;
