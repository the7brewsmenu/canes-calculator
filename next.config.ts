import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Old bookmarks should lead to the current source, not a stale snapshot.
    return [
      ...["%27", "'"].flatMap((apostrophe) =>
        ["Nutrition%20Facts", "Allergen%20Menu"].map((document) => ({
          source: "/Raising%20Cane" + apostrophe + "s%20" + document + ".pdf",
          destination: "https://www.raisingcanes.com/allergens/",
          permanent: false,
        })),
      ),
      {
        source: "/raising-canes-menu-pdf.pdf",
        destination: "https://www.raisingcanes.com/menu/",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
