import type { NextConfig } from "next";

const basePath = '/nextjs';

const nextConfig: NextConfig = {
  /* config options here */
  // 暂时关闭React Compiler，避免可能的兼容性问题
  reactCompiler: false,
  basePath,
  // Next.js 16中推荐使用相对路径的assetPrefix，避免跨域问题
  assetPrefix: '',
  // 添加空的turbopack配置，消除警告
  turbopack: {
    // root: path.resolve(__dirname, '.'),
  },
};

export default nextConfig;
