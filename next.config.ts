
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  experimental: {
    // This is necessary to allow the development server to accept requests from the
    // Firebase Studio environment.
    allowedDevOrigins: [
        'https://*.cloudworkstations.dev',
    ],
  },
  webpack: (config, { isServer }) => {
    // Add a rule to handle .node files
    config.module.rules.push({
      test: /\.node$/,
      use: 'raw-loader',
    });

    if (!isServer) {
        config.externals.push('canvas');
    }

    // Add watchOptions to webpack config to prevent server restart loops
    config.watchOptions = {
      poll: 1000,
      ignored: ['**/node_modules/**', '**/.next/**'],
    };

    // Return the modified config
    return config;
  },
};

export default nextConfig;
