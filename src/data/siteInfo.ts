export const contactEmail = "clicksoftuser35@gmail.com";
export const infoPages = {
  "about-us": {
    title: "About Cane’s Calc",
    label: "About us",
    topic: "Our methodology",
    summary:
      "How we check menu data, calculate meal totals and handle corrections.",
    type: "AboutPage",
  },
  "contact-us": {
    title: "Contact Us",
    label: "Contact us",
    topic: "Website support",
    summary:
      "Report an incorrect value, ask a privacy question or flag a website issue.",
    type: "ContactPage",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    label: "Privacy policy",
    topic: "Your information",
    summary:
      "What appears in a meal link, what stays in your browser and how to reach us.",
    type: "WebPage",
  },
  disclaimer: {
    title: "Disclaimer",
    label: "Disclaimer",
    topic: "Using the results",
    summary:
      "What the calculator can tell you about nutrition, allergens and prices.",
    type: "WebPage",
  },
  "terms-and-conditions": {
    title: "Terms & Conditions",
    label: "Terms & conditions",
    topic: "Site guidelines",
    summary:
      "Rules for using the tools, sharing content and following external links.",
    type: "WebPage",
  },
} as const;
export type InfoPage = keyof typeof infoPages;
