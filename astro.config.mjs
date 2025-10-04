// @ts-check

import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  integrations: [
    starlight({
      title: "Kairo docs",
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/hudson155/kairo",
        },
      ],
      sidebar: [
        {
          label: "Guides",
          items: [
            // Each item here is one entry in the navigation menu.
            { label: "Getting started", slug: "guides/getting-started" },
            { label: "Contributing", slug: "guides/contributing" },
          ],
        },
        {
          label: "Reference",
          autogenerate: { directory: "reference" },
        },
      ],
      customCss: ["./src/styles/theme.css"],
    }),
  ],
});
