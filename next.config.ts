import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'test.pavlovdd.ru',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'test.pavlovdd.ru',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      // Добавляем поддержку других возможных доменов
      {
        protocol: 'https',
        hostname: '**',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true, // Для отладки
  },
};

export default nextConfig;