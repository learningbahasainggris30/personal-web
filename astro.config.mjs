import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import vercel from "@astrojs/vercel";

export default defineConfig({
  output: "server",
  adapter: vercel(),
  security: {
    allowedDomains: [
      {
        hostname: "harisbagoesst.my.id",
        protocol: "https",
      },
      {
        hostname: "www.harisbagoesst.my.id",
        protocol: "https",
      },
      {
        hostname: "**.vercel.app",
        protocol: "https",
      },
      {
        hostname: "localhost",
        protocol: "http",
      },
      {
        hostname: "127.0.0.1",
        protocol: "http",
      },
    ],
  },
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
});
