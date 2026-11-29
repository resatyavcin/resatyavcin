export const SITE = {
  name: "Reşat Yavçin",
  initials: "RY",
  tagline: {
    text: "Software Engineer at",
    link: {
      label: "@Hadi",
      href: "https://www.linkedin.com/company/hadikatilimbankasi",
    },
  },
  description: "Reşat Yavçin'nin kişisel sayfası.",
  // Add the public contact addresses here to enable the header buttons.
  email: "resatyavcin@icloud.com",
  linkedinUrl: "https://www.linkedin.com/in/resatyavcin",
  articles: {
    // Gist'teki articles.json dosyasının Raw bağlantısı.
    // Boşken src/data/articles.json kullanılır.
    gistRawUrl: "https://gist.githubusercontent.com/resatyavcin/90d2d7b371ae14975322dfeb727eaefc/raw/articles.json",
  },
} as const;
