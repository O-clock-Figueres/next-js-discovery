import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://www.sunny-delices.fr/**"),
      new URL("http://sunnybakery.fr/**"),
      new URL("https://img.freepik.com/photos-gratuite/**"),
    ],
  },
}

export default nextConfig
