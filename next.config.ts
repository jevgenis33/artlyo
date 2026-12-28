import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { MEDIA_BUCKET, SUPABASE_URL } from "./src/lib/supabase/config";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      ...(SUPABASE_URL
        ? [new URL(`${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/**`)]
        : []),
    ],
  },
};

export default withNextIntl(nextConfig);
