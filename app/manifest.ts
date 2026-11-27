import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BEEFit Workout Guide",
    short_name: "BEEFit",
    description: "873 exercise guides with sub-muscle filters, form images, muscles worked and clear movement instructions.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f1e8",
    theme_color: "#171916",
  };
}
