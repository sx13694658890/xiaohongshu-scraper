import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  /** Ant Design 使用 package exports；显式转译可避免 Turbopack/解析找不到模块 */
  transpilePackages: [
    "antd",
    "@ant-design/icons",
    "@ant-design/nextjs-registry",
  ],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "www.xiaohongshu.com", pathname: "/**" },
      { protocol: "https", hostname: "*.xhscdn.com", pathname: "/**" },
    ],
  },
};

export default nextConfig;
