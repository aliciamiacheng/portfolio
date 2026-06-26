// All the text and image paths on the site live here.
// Edit anything between the quotes "like this" and save the file —
// the site will update automatically. Don't remove commas, colons, or quotes.
// Image paths point to files inside the public/images folder.

export const siteContent = {
  siteName: "Alicia Cheng",

  hero: {
    eyebrow: "Alicia's portfolio",
    headline: "Alicia Cheng",
    bio: "Raised in Hong Kong, currently based in Malaysia! Growth engineer behind Anygraph and I enjoy playing tennis, building innovative projects, growing by immersing myself in new environments!",
    portraitImage: "/images/placeholder-1.jpg",
    secondaryImage: "/images/placeholder-2.jpg",
    thumbnails: [
      { image: "/images/placeholder-2.jpg", caption: "Tennis" },
      { image: "/images/placeholder-3.jpg", caption: "Visuals" },
      { image: "/images/placeholder-4.jpg", caption: "Building" },
      { image: "/images/placeholder-5.jpg", caption: "Travel" },
    ],
  },

  work: {
    heading: "My work",
    projects: [
      {
        title: "Growth",
        description: "Brand and editorial site for an independent publication.",
        image: "/images/placeholder-2.jpg",
      },
      {
        title: "Engineering",
        description: "Design studio site for a small brand consultancy.",
        image: "/images/placeholder-3.jpg",
      },
      {
        title: "Research",
        description: "Future-living lab contact and exhibition microsite.",
        image: "/images/placeholder-4.jpg",
      },
    ],
  },

  research: {
    heading: "Research & writing",
    entries: [
      { number: "01", title: "Notes on quiet interfaces", meta: "Essay — 2026" },
      { number: "02", title: "Reading the grid: editorial layout on the web", meta: "Essay — 2025" },
      { number: "03", title: "A short survey of handmade type", meta: "Research — 2025" },
      { number: "04", title: "What collage teaches about hierarchy", meta: "Notes — 2024" },
    ],
  },

  creative: {
    heading: "Creative",
    images: [
      "/images/creative-1.jpg",
      "/images/creative-2.jpg",
      "/images/creative-3.jpg",
      "/images/creative-4.jpg",
      "/images/creative-5.jpg",
    ],
  },

  headlineBlock: {
    image: "/images/placeholder-3.jpg",
    headline: "Headline goes here",
    paragraph: "In the world of making things, it's the quirky paths and unusual detours that lead to the most memorable work — whatever it may be. I feel, in my bones, that I just want to know: do you see me? Does my story matter?",
  },

  footer: {
    contactDetails: [
      { label: "E-mail", value: "aliciamiachengo@gmail.com", href: "mailto:hello@example.com" },
      { label: "LinkedIn", value: "@aliciamiacheng", href: "#" },
      { label: "Address", value: "Princeton, NJ", href: "" },
    ],
    bio: "I'm a student and builder interested in the intersection of design, research, and technology. Outside of coursework, I work on small creative and technical projects.",
    closingLine: "This website is a limited display of my favourite work.",
    copyrightName: "Alicia Cheng",
  },
};
