// Centralised store details used across About, Contact, and Footer sections.

export const STORE = {
  name: "Manoj Medical & General Store",
  tagline: "Medicines • Personal Care • Baby Care",
  shortDescription:
    "Your trusted neighbourhood pharmacy — quality medicines, personal care essentials, and baby care products for your family.",
  about: [
    "Manoj Medical & General Store has been serving our local community with genuine medicines, personal care products, and household essentials for years. We believe everyone deserves access to affordable, quality healthcare products without compromise.",
    "From everyday medicines and baby care to personal care and household items, we stock a wide range of products from brands you know and trust. Our team is always ready to help you find what you need.",
    "We source only genuine, sealed products and maintain proper storage for all medicines. Visit us in person or browse our catalog online — we're here for you seven days a week.",
  ],
  contact: {
    address: "Mubarikpur Road, Naugaon, Alwar, Rajasthan — 301025",
    phones: [
      { tel: "+919828811985", display: "+91 98288 11985" },
      { tel: "+916376062852", display: "+91 63760 62852" },
    ],
    email: "arshmittal91@gmail.com",
    hours: "Mon – Sun: 8:00 AM – 10:00 PM",
    mapQuery: "Mubarikpur Road Naugaon Alwar Rajasthan",
  },
  features: [
    {
      title: "Licensed pharmacy",
      subtitle: "Govt. certified",
      icon: "shield" as const,
    },
    {
      title: "Same-day delivery",
      subtitle: "Within city limits",
      icon: "truck" as const,
    },
    {
      title: "Open 7 days",
      subtitle: "8 AM – 10 PM",
      icon: "clock" as const,
    },
  ],
};
