import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  ssr: {
    resolve: {
      externalConditions: ["node", "module-sync"],
    },
  },
});
