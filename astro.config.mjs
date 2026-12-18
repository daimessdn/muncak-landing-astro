import { defineConfig } from "astro/config";
import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  site: "https://daimessdn.github.io",
  base: "/muncak-landing-astro",
});
