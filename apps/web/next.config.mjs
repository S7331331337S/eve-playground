/** @type {import('next').NextConfig} */
import { withEve } from "eve/next"

const nextConfig = {
  images: {
    unoptimized: true,
  },
}

export default withEve(nextConfig)
