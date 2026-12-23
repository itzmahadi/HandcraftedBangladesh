export const artisans = [
  {
    id: "jamdani-weaver",
    name: "Ayesha Begum",
    category: "Textiles",
    location: "Rupganj, Narayanganj",
    description: "Illustrative profile celebrating the intricate tradition of handwoven Jamdani textiles.",
    image: "https://images.unsplash.com/photo-1604881988758-f76ad2f7ade1?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Close-up of richly patterned woven textile",
  },
  {
    id: "pottery-maker",
    name: "Abdul Karim",
    category: "Pottery",
    location: "Dhamrai, Dhaka",
    description: "Illustrative profile inspired by the everyday beauty of traditional clay pottery.",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Handmade ceramic pottery displayed on a work surface",
  },
  {
    id: "nakshi-kantha",
    name: "Rahima Khatun",
    category: "Embroidery",
    location: "Jashore, Khulna",
    description: "Illustrative profile inspired by the storytelling stitched into Nakshi Kantha.",
    image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Decorative handmade textile with detailed stitching",
  },
  {
    id: "bamboo-craft",
    name: "Mizanur Rahman",
    category: "Bamboo & Cane",
    location: "Sylhet",
    description: "Illustrative profile celebrating useful, carefully made bamboo and cane objects.",
    image: "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Handwoven natural-fibre basket and craftwork",
  },
];

export const categories = ["All", ...new Set(artisans.map((artisan) => artisan.category))];

export function filterArtisans(items, { query = "", category = "All" } = {}) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return items.filter((artisan) => {
    const matchesCategory = category === "All" || artisan.category === category;
    const searchableText = [
      artisan.name,
      artisan.category,
      artisan.location,
      artisan.description,
    ].join(" ").toLocaleLowerCase();

    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}
