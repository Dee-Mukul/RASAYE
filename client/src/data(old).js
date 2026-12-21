export const products = [
  {
    id: "aurel",
    name: "AUREL — The First Light",
    category: "For Him",
    description:
      "A luminous opening of citrus and spice settles into a confident, warm signature. Made for beginnings that deserve to be remembered.",
    price: 1499,
    compareAt: 1999,
    size: "100 ml",
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
    notes: {
      top: "Bergamot · Pink Pepper",
      heart: "Lavender · Geranium",
      base: "Cedarwood · Amber",
    },
  },
  {
    id: "noor",
    name: "NOOR — A Soft Reverie",
    category: "For Her",
    description:
      "A delicate floral embrace with a gentle sweetness, like golden sunlight resting on a quiet afternoon.",
    price: 1399,
    compareAt: 1799,
    size: "100 ml",
    badge: "NEW ARRIVAL",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=900&q=85",
    notes: {
      top: "Pear · Mandarin",
      heart: "Jasmine · Rose",
      base: "Vanilla · White Musk",
    },
  },
  {
    id: "oudh",
    name: "OUDH — The Untold Story",
    category: "Unisex",
    description:
      "Deep woods, precious resin and a trace of spice create a fragrance with a timeless, quietly magnetic character.",
    price: 1899,
    compareAt: 2399,
    size: "100 ml",
    badge: "SIGNATURE",
    image:
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=900&q=85",
    notes: {
      top: "Saffron · Cardamom",
      heart: "Oud · Rose",
      base: "Patchouli · Amber",
    },
  },
  {
    id: "mehr",
    name: "MEHR — Golden Hour",
    category: "For Her",
    description:
      "Bright petals meet creamy woods in an inviting scent that feels like a beautiful memory in the making.",
    price: 1299,
    compareAt: 1699,
    size: "100 ml",
    badge: "EVERYDAY LUXE",
    image:
      "https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&w=900&q=85",
    notes: {
      top: "Peach · Bergamot",
      heart: "Freesia · Ylang-Ylang",
      base: "Sandalwood · Musk",
    },
  },
  {
    id: "saaya",
    name: "SAAYA — Beyond the Hour",
    category: "Unisex",
    description:
      "A fresh aromatic beginning gives way to earthy vetiver and soft musk: effortless, modern and memorable.",
    price: 1599,
    compareAt: 1999,
    size: "100 ml",
    badge: "FAVOURITE",
    image:
      "https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=900&q=85",
    notes: {
      top: "Lemon · Marine Accord",
      heart: "Sage · Iris",
      base: "Vetiver · Musk",
    },
  },
  {
    id: "mizaan",
    name: "MIZAAN — The Quiet Ritual",
    category: "Attar",
    description:
      "An intimate interpretation of traditional perfumery, balancing warm woods with an enveloping amber finish.",
    price: 899,
    compareAt: 1199,
    size: "12 ml",
    badge: "HERITAGE",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=85",
    notes: { top: "Saffron", heart: "Rose · Oud", base: "Musk · Sandalwood" },
  },
];
export const formatPrice = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
