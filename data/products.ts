export interface Product {
  id: string;
  slug: string;
  name: string;

  category: string;
  type: string;

  image: string;

  shortDescription: string;
  composition: string;

  indications: string[];
  benefits: string[];

  featured: boolean;
  newArrival: boolean;
}

export const products: Product[] = [

  {
    id: "1",

    slug: "haglite-cream",

    name: "Haglite Cream",

    category: "skin-brightening",

    type: "cream",

    image: "/products/haglitecream.png",

    shortDescription:
      "Advanced skin brightening cream for pigmentation and uneven skin tone.",

    composition:
      "Hydroquinone, Tretinoin & Mometasone",

    indications: [
      "Melasma",
      "Hyperpigmentation",
      "Dark Spots",
      "Uneven Skin Tone",
    ],

    benefits: [
      "Brightens skin",
      "Reduces pigmentation",
      "Improves skin tone",
      "Fast visible results",
    ],

    featured: true,

    newArrival: false,
  },

  {
    id: "2",

    slug: "haglite-ultra-cream",

    name: "Haglite ultra cream",

    category: "skin-brightening",

    type: "cream",

    image: "/products/haglite-ultra-cream.png",

    shortDescription:
      "Professional depigmentation cream for stubborn pigmentation.",

    composition:
      "Hydroquinone, Tretinoin & Mometasone",

    indications: [
      "Melasma",
      "Pigmentation",
      "Dark Patches",
    ],

    benefits: [
      "Even complexion",
      "Removes pigmentation",
      "Dermatologist recommended",
    ],

    featured: true,

    newArrival: false,
  },

  {
    id: "3",

    slug: "hagmoist-lotion",

    name: "Hagmoist Lotion",

    category: "moisturizers",

    type: "lotion",

    image: "/products/hagmoist-lotion.png",

    shortDescription:
      "Daily moisturizing lotion for dry and sensitive skin.",

    composition:
      "Aloe Vera, Shea Butter & Vitamin E",

    indications: [
      "Dry Skin",
      "Sensitive Skin",
    ],

    benefits: [
      "Deep hydration",
      "Long lasting moisture",
      "Soft skin",
    ],

    featured: true,

    newArrival: false,
  },

  {
    id: "4",

    slug: "hagnous-hair-serum",

    name: "Hagnous Hair Serum",

    category: "hair-care",

    type: "serum",

    image: "/products/hagnous-hair-serum.png",

    shortDescription:
      "Professional hair serum for healthy and stronger hair.",

    composition:
      "Biotin, Keratin & Natural Oils",

    indications: [
      "Hair Fall",
      "Weak Hair",
      "Hair Damage",
    ],

    benefits: [
      "Controls hair fall",
      "Nourishes roots",
      "Healthy shine",
    ],

    featured: true,

    newArrival: true,
  },

  {
    id: "5",

    slug: "hagwash-shampoo",

    name: "Hagwash Shampoo",

    category: "hair-care",

    type: "shampoo",

    image: "/products/hagwash-shampoo.png",

    shortDescription:
      "Dermatologist recommended anti-dandruff shampoo.",

    composition:
      "Ketoconazole & Zinc",

    indications: [
      "Dandruff",
      "Scalp Infection",
    ],

    benefits: [
      "Healthy scalp",
      "Controls dandruff",
      "Reduces itching",
    ],

    featured: true,

    newArrival: false,
  },
    {
    id: "6",

    slug: "hagclin-gel",

    name: "Hagclin Gel",

    category: "acne-care",

    type: "gel",

    image: "/products/hagclingel.png",

    shortDescription:
      "Dermatological acne treatment gel for pimples and oily skin.",

    composition:
      "Clindamycin Phosphate",

    indications: [
      "Acne",
      "Pimples",
      "Oily Skin",
    ],

    benefits: [
      "Reduces acne",
      "Controls bacteria",
      "Prevents breakouts",
    ],

    featured: true,

    newArrival: false,
  },

  {
    id: "7",

    slug: "hagben-soap",

    name: "Hagben Soap",

    category: "soap",

    type: "soap",

    image: "/products/hagben-soap.png",

    shortDescription:
      "Daily cleansing soap for healthy and protected skin.",

    composition:
      "Dermatological Cleansing Base",

    indications: [
      "Daily Cleansing",
      "Sensitive Skin",
    ],

    benefits: [
      "Gentle cleansing",
      "Healthy skin",
      "Fresh feeling",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "8",

    slug: "hagsol-cream",

    name: "Hagsol Cream",

    category: "anti-fungal",

    type: "cream",

    image: "/products/hagsol-cream.png",

    shortDescription:
      "Effective antifungal cream for common fungal infections.",

    composition:
      "Sertaconazole",

    indications: [
      "Fungal Infection",
      "Itching",
      "Redness",
    ],

    benefits: [
      "Fast relief",
      "Controls infection",
      "Healthy skin",
    ],

    featured: false,

    newArrival: false,
  },


  {
    id: "9",

    slug: "glycopharm-12-Cream",

    name: "Glycopharm 12% Cream",

    category: "skin-brightening",

    type: "cream",

    image: "/products/glycopharm-12.png",

    shortDescription:
      "Professional glycolic formulation for skin renewal.",

    composition:
      "Glycolic Acid",

    indications: [
      "Pigmentation",
      "Acne Marks",
      "Rough Skin",
    ],

    benefits: [
      "Skin renewal",
      "Smooth texture",
      "Brighter complexion",
    ],

    featured: true,

    newArrival: false,
  },

  {
    id: "10",

    slug: "babycub-lotion",

    name: "Babycub Lotion",

    category: "baby-care",

    type: "lotion",

    image: "/products/babycub-lotion.png",

    shortDescription:
      "Gentle moisturizing lotion specially formulated for babies.",

    composition:
      "Vitamin E & Aloe Vera",

    indications: [
      "Baby Skin",
      "Dry Skin",
    ],

    benefits: [
      "Soft skin",
      "Daily hydration",
      "Gentle care",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "11",

    slug: "body-butter",

    name: "Body Butter",

    category: "moisturizers",

    type: "cream",

    image: "/products/body-butter.png",

    shortDescription:
      "Rich body butter for intense nourishment and hydration.",

    composition:
      "Shea Butter & Cocoa Butter",

    indications: [
      "Dry Skin",
      "Very Dry Skin",
    ],

    benefits: [
      "Deep nourishment",
      "Smooth skin",
      "Long-lasting moisture",
    ],

    featured: true,

    newArrival: true,
  },

  {
    id: "12",

    slug: "moistmax-lotion",

    name: "Moistmax Lotion",

    category: "moisturizers",

    type: "lotion",

    image: "/products/moistmax.png",

    shortDescription:
      "Daily moisturizer for soft and healthy skin.",

    composition:
      "Ceramides & Vitamin E",

    indications: [
      "Dry Skin",
      "Sensitive Skin",
    ],

    benefits: [
      "Repairs skin barrier",
      "Locks moisture",
      "Healthy glow",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "13",

    slug: "vinhair-tablets",

    name: "Vinhair tablet",

    category: "tablets",

    type: "tablet",

    image: "/products/vinhair.png",

    shortDescription:
      "Hair nutrition tablets for stronger and healthier hair.",

    composition:
      "Biotin, Zinc & Multivitamins",

    indications: [
      "Hair Fall",
      "Weak Hair",
    ],

    benefits: [
      "Hair growth support",
      "Healthy hair",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "14",

    slug: "minohag5%",

    name: "Minohag FP 5%",

    category: "hair-care",

    type: "solution",

    image: "/products/minohag-fp5.png",

    shortDescription:
      "Topical hair solution for hair regrowth support.",

    composition:
      "Minoxidil",

    indications: [
      "Hair Loss",
      "Hair Thinning",
    ],

    benefits: [
      "Supports regrowth",
      "Strengthens follicles",
    ],

    featured: true,

    newArrival: false,
  },
    {
    id: "15",

    slug: "tf-cap",

    name: "TF-CAP",

    category: "tablets",

    type: "capsule",

    image: "/products/tfcap.png",

    shortDescription:
      "Hair nutrition capsules for healthy hair growth.",

    composition: "",

    indications: [
      "Hair Fall",
      "Hair Nutrition",
    ],

    benefits: [
      "Healthy Hair",
      "Daily Nutrition",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "16",

    slug: "pitorid-soap",

    name: "Pitorid Soap",

    category: "soap",

    type: "soap",

    image: "/products/pitoridsoap.png",

    shortDescription:
      "Medicated cleansing soap for scalp and skin care.",

    composition: "",

    indications: [
      "Scalp Care",
      "Skin Cleansing",
    ],

    benefits: [
      "Healthy Skin",
      "Gentle Cleansing",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "17",

    slug: "hagmoist-baby-bar",

    name: "Hagmoist Baby Bar",

    category: "baby-care",

    type: "soap",

    image: "/products/hagmoist-baby-bar.png",

    shortDescription:
      "Gentle baby cleansing bar.",

    composition: "",

    indications: [
      "Baby Skin",
    ],

    benefits: [
      "Soft Skin",
      "Daily Care",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "18",

    slug: "hagzine-5mg",

    name: "Hagzine 5mg tablet",

    category: "tablets",

    type: "tablet",

    image: "/products/hagzine-5mg.png",

    shortDescription:
      "Levocetirizine tablets for effective relief from allergic conditions.",

    composition: "",

    indications: [
    "Allergic Rhinitis",
    "Skin Allergy",
    "Itching",
  ],

    benefits: [
    "Provides allergy relief",
    "Reduces itching",
    "Controls allergic symptoms",
    "Once daily therapy",
  ],

    featured: false,

    newArrival: false,
  },

  {
    id: "19",

    slug: "hagvit",

    name: "Hagvit tablet",

    category: "tablets",

    type: "tablet",

    image: "/products/hagvit.png",

    shortDescription:
      "Vitamin supplement for overall wellness.",

    composition: "",

    indications: [
      "Vitamin Deficiency",
    ],

    benefits: [
      "Daily Vitamins",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "20",

    slug: "meric-plus",

    name: "Meric Plus",

    category: "tablets",

    type: "capsule",

    image: "/products/mericplus.png",

    shortDescription:
      "Advanced nutritional support formulation.",

    composition: "",

    indications: [
      "General Wellness",
    ],

    benefits: [
      "Daily Support",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "21",

    slug: "mombio-cream",

    name: "Mombio Cream",

    category: "cream",

    type: "cream",

    image: "/products/mombio.png",

    shortDescription:
      "Dermatological topical cream.",

    composition: "",

    indications: [
      "Skin Disorders",
    ],

    benefits: [
      "Healthy Skin",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "22",

    slug: "halohag-cream",

    name: "Halohag Cream",

    category: "cream",

    type: "cream",

    image: "/products/halohag-cream.png",

    shortDescription:
      "Professional dermatology formulation.",

    composition: "",

    indications: [
      "Inflammatory Skin Conditions",
    ],

    benefits: [
      "Skin Relief",
    ],

    featured: false,

    newArrival: false,
  },

  {
    id: "23",

    slug: "hagluli-cream",

    name: "Hagluli Cream",

    category: "cream",

    type: "cream",

    image: "/products/hagluli.png",

    shortDescription:
      "Advanced dermatology cream.",

    composition: "",

    indications: [
      "Skin Care",
    ],

    benefits: [
      "Healthy Skin",
    ],

    featured: false,

    newArrival: false,
  },
  
  {
  id: "24",

  slug: "hagnous-foaming-face-wash",

  name: "Hagnous Foaming Face Wash",

  category: "face-care",

  type: "face wash",

  image: "/products/hagnous-foamingface-wash.png",

  shortDescription:
    "Salicylic acid based foaming face wash for acne-prone and oily skin.",

  composition:
    "Salicylic Acid 2%, Glycolic Acid 1%, Aloe Vera 5%",

  indications: [
    "Acne",
    "Blackheads",
    "Whiteheads",
    "Oily Skin",
  ],

  benefits: [
    "Controls excess oil",
    "Helps reduce acne",
    "Deep cleansing",
    "Daily face care",
  ],

  featured: false,

  newArrival: true,
},
{
  id: "25",

  slug: "hagnous-360-body-spray",

  name: "Hagnous 360 Body Spray",

  category: "body-care",

  type: "body spray",

  image: "/products/hagnous-360-body-spray.png",

  shortDescription:
    "360° body spray specially formulated for body acne with rapid absorption.",

  composition: "",

  indications: [
    "Body Acne",
    "Back Acne",
    "Chest Acne",
  ],

  benefits: [
    "360° spray application",
    "Rapid absorption",
    "Easy to apply",
    "Wide coverage",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "26",

  slug: "minohag-fp-10",

  name: "Minohag FP 10%",

  category: "hair-care",

  type: "solution",

  image: "/products/minohag-fp10.png",

  shortDescription:
    "Topical hair growth solution for androgenetic alopecia.",

  composition:
    "Minoxidil Topical Solution USP 10%",

  indications: [
    "Hair Loss",
    "Androgenetic Alopecia",
  ],

  benefits: [
    "Supports hair growth",
    "Strengthens hair roots",
    "Helps reduce hair fall",
    "Easy daily application",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "27",

  slug: "minohag-fp-12-5",

  name: "Minohag FP 12.5%",

  category: "hair-care",

  type: "solution",

  image: "/products/minohag-fp-12-5.png",

  shortDescription:
    "High-strength topical hair solution for advanced hair care.",

  composition:
    "Minoxidil Topical Solution USP 12.5%",

  indications: [
    "Hair Loss",
    "Pattern Baldness",
  ],

  benefits: [
    "Supports healthy hair growth",
    "Strengthens follicles",
    "Improves hair density",
    "Fast absorbing formula",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "28",

  slug: "vinhair-serum",

  name: "Vinhair Serum",

  category: "hair-care",

  type: "hair serum",

  image: "/products/vinhairserum.png",

  shortDescription:
    "Advanced hair serum that supports healthy hair growth and stronger hair.",

  composition: "",

  indications: [
    "Hair Loss",
    "Hair Thinning",
    "Weak Hair",
  ],

  benefits: [
    "Supports hair growth",
    "Strengthens hair",
    "Nourishes scalp",
    "Helps reduce hair fall",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "29",

  slug: "hagzine-10mg-tablet",

  name: "Hagzine 10 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/hagzine-10mg.png",

  shortDescription:
    "Levocetirizine tablets for effective relief from allergic conditions.",

  composition:
    "Levocetirizine Dihydrochloride 10 mg",

  indications: [
    "Allergic Rhinitis",
    "Skin Allergy",
    "Itching",
  ],

  benefits: [
    "Provides allergy relief",
    "Reduces itching",
    "Controls allergic symptoms",
    "Once daily therapy",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "30",

  slug: "hagzine-hs-10mg-tablet",

  name: "Hagzine-HS 10 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/hagzine-hs-10mg.png",

  shortDescription:
    "Sustained release Hydroxyzine tablets for allergic and dermatological conditions.",

  composition:
    "Hydroxyzine Hydrochloride 10 mg",

  indications: [
    "Skin Allergy",
    "Pruritus",
    "Itching",
  ],

  benefits: [
    "Long lasting relief",
    "Controls itching",
    "Supports allergy management",
    "Sustained release formula",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "31",

  slug: "hagzine-hs-25mg-tablet",

  name: "Hagzine-HS 25 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/hagzine-hs-25mg.png",

  shortDescription:
    "Hydroxyzine sustained release tablets for effective allergy management.",

  composition:
    "Hydroxyzine Hydrochloride 25 mg",

  indications: [
    "Allergy",
    "Itching",
    "Pruritus",
  ],

  benefits: [
    "Long lasting effect",
    "Relieves itching",
    "Supports allergy treatment",
    "Easy once daily dosing",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "32",

  slug: "pitorid-z-shampoo",

  name: "Pitorid Z Shampoo",

  category: "shampoo",

  type: "shampoo",

  image: "/products/pitorid-z.png",

  shortDescription:
    "Medicated shampoo formulated for scalp care and dandruff management.",

  composition:
    "Ketoconazole + Zinc Pyrithione (ZPTO)",

  indications: [
    "Dandruff",
    "Scalp Care",
    "Seborrheic Dermatitis",
  ],

  benefits: [
    "Controls dandruff",
    "Maintains scalp hygiene",
    "Helps reduce itching",
    "Supports healthy scalp",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "33",

  slug: "pitorid-dw-shampoo",

  name: "Pitorid DW Shampoo",

  category: "shampoo",

  type: "shampoo",

  image: "/products/pitorid-dw.png",

  shortDescription:
    "Daily use conditioning shampoo that gently cleanses and supports healthy hair.",

  composition:
    "",

  indications: [
    "Daily Hair Care",
    "Hair Cleansing",
    "Dry Hair",
  ],

  benefits: [
    "Promotes healthy hair",
    "Helps reduce brittleness",
    "Gentle cleansing",
    "Suitable for regular use",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "34",

  slug: "hagtral-100mg-tablet",

  name: "Hagtral 100 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/hagtral-100mg.png",

  shortDescription:
    "Itraconazole tablets for the management of fungal infections.",

  composition:
    "Itraconazole 100 mg",

  indications: [
    "Fungal Infection",
    "Dermatophytosis",
    "Candidiasis",
  ],

  benefits: [
    "Broad spectrum antifungal",
    "Helps control fungal infections",
    "Suitable for dermatological use",
    "Trusted oral therapy",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "35",

  slug: "hagtral-200mg-tablet",

  name: "Hagtral 200 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/hagtral-200mg.png",

  shortDescription:
    "High strength itraconazole tablets for fungal infection management.",

  composition:
    "Itraconazole 200 mg",

  indications: [
    "Severe Fungal Infection",
    "Dermatophytosis",
    "Candidiasis",
  ],

  benefits: [
    "Higher antifungal strength",
    "Broad spectrum protection",
    "Supports faster recovery",
    "Reliable oral treatment",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "36",

  slug: "hagfine-250mg-tablet",

  name: "Hagfine 250 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/hagfine-250mg.png",

  shortDescription:
    "Terbinafine tablets for effective treatment of fungal skin infections.",

  composition:
    "Terbinafine Hydrochloride 250 mg",

  indications: [
    "Ringworm",
    "Fungal Infection",
    "Onychomycosis",
  ],

  benefits: [
    "Helps eliminate fungal infection",
    "Effective oral antifungal",
    "Supports healthy skin",
    "Trusted dermatology treatment",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "37",

  slug: "glycopharm-6-cream",

  name: "Glycopharm 6% Cream",

  category: "cream",

  type: "cream",

  image: "/products/glycopharm-6.png",

  shortDescription:
    "Glycolic acid cream formulated to improve skin texture and promote healthy skin renewal.",

  composition:
    "Glycolic Acid 6%",

  indications: [
    "Acne Marks",
    "Hyperpigmentation",
    "Rough Skin",
  ],

  benefits: [
    "Promotes skin renewal",
    "Improves skin texture",
    "Supports brighter skin",
    "Gentle exfoliating action",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "38",

  slug: "haglite-soap",

  name: "Haglite Soap",

  category: "soap",

  type: "soap",

  image: "/products/haglite-soap.png",

  shortDescription:
    "Skin cleansing soap formulated for healthy, refreshed and radiant skin.",

  composition:
    "",

  indications: [
    "Daily Skin Cleansing",
    "Pigmented Skin",
    "Skin Care",
  ],

  benefits: [
    "Gently cleanses skin",
    "Maintains skin freshness",
    "Supports healthy skin",
    "Suitable for daily use",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "39",

  slug: "haglite-sr-500mg-tablet",

  name: "Haglite SR 500 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/haglite-sr-500mg.png",

  shortDescription:
    "Sustained release tablets formulated to support dermatological care.",

  composition: "",

  indications: [
    "Skin Care",
    "Dermatological Conditions",
  ],

  benefits: [
    "Sustained release formula",
    "Convenient dosing",
    "Supports skin health",
    "Reliable oral therapy",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "40",

  slug: "hagmoist-soap",

  name: "Hagmoist Soap",

  category: "soap",

  type: "soap",

  image: "/products/hagmoist-soap.png",

  shortDescription:
    "Moisturizing cleansing soap that helps keep skin soft, smooth and hydrated.",

  composition: "",

  indications: [
    "Dry Skin",
    "Sensitive Skin",
    "Daily Cleansing",
  ],

  benefits: [
    "Gently cleanses skin",
    "Helps retain moisture",
    "Supports soft skin",
    "Suitable for daily use",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "41",

  slug: "moistmax-soap",

  name: "Moistmax Soap",

  category: "soap",

  type: "soap",

  image: "/products/moistmax-soap.png",

  shortDescription:
    "Daily moisturizing soap designed to cleanse while maintaining the skin's natural moisture balance.",

  composition: "",

  indications: [
    "Dry Skin",
    "Daily Skin Care",
    "Sensitive Skin",
  ],

  benefits: [
    "Maintains skin hydration",
    "Gentle cleansing",
    "Leaves skin refreshed",
    "Suitable for everyday use",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "42",

  slug: "hagmoist-moisturizing-lotion-500ml",

  name: "Hagmoist Moisturizing Lotion 500 ml",

  category: "lotion",

  type: "lotion",

  image: "/products/hagmoist-moisturizinglotion.png",

  shortDescription:
    "Intensive moisturizing lotion that provides long-lasting hydration for dry and sensitive skin.",

  composition: "",

  indications: [
    "Dry Skin",
    "Rough Skin",
    "Daily Moisturization",
  ],

  benefits: [
    "Deep hydration",
    "Softens dry skin",
    "Long-lasting moisture",
    "Non-greasy formula",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "43",

  slug: "mombio-f-cream",

  name: "Mombio-F Cream",

  category: "cream",

  type: "cream",

  image: "/products/mombio-f.png",

  shortDescription:
    "Dermatology cream formulated to help manage inflammatory skin conditions.",

  composition: "",

  indications: [
    "Inflammatory Skin Conditions",
    "Dermatitis",
    "Skin Irritation",
  ],

  benefits: [
    "Helps soothe irritated skin",
    "Supports skin recovery",
    "Easy topical application",
    "Dermatology care",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "44",

  slug: "hagsol-s-cream",

  name: "Hagsol-S Cream",

  category: "cream",

  type: "cream",

  image: "/products/hagsol-s.png",

  shortDescription:
    "Dermatology cream formulated for the management of inflammatory skin conditions.",

  composition: "",

  indications: [
    "Dermatitis",
    "Skin Inflammation",
    "Skin Irritation",
  ],

  benefits: [
    "Helps soothe irritated skin",
    "Supports skin recovery",
    "Easy topical application",
    "Dermatology care",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "45",

  slug: "hagsol-f-cream",

  name: "Hagsol-F Cream",

  category: "cream",

  type: "cream",

  image: "/products/hagsol-f.png",

  shortDescription:
    "Advanced dermatology cream for effective topical skin care.",

  composition: "",

  indications: [
    "Fungal Skin Infection",
    "Inflammation",
    "Skin Irritation",
  ],

  benefits: [
    "Supports healthy skin",
    "Helps relieve discomfort",
    "Easy topical use",
    "Dermatologist focused formulation",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "46",

  slug: "halohag-f-cream",

  name: "Halohag-F Cream",

  category: "cream",

  type: "cream",

  image: "/products/halohag-f.png",

  shortDescription:
    "Topical dermatology cream designed to support the management of inflammatory skin disorders.",

  composition: "",

  indications: [
    "Dermatitis",
    "Inflammatory Skin Conditions",
    "Skin Irritation",
  ],

  benefits: [
    "Supports skin healing",
    "Helps reduce irritation",
    "Easy topical application",
    "Suitable for dermatology care",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "47",

  slug: "mombio-xl-cream",

  name: "Mombio-XL Cream",

  category: "cream",

  type: "cream",

  image: "/products/mombio-xl.png",

  shortDescription:
    "Advanced dermatology cream formulated for comprehensive skin care.",

  composition: "",

  indications: [
    "Skin Disorders",
    "Inflammation",
    "Dermatitis",
  ],

  benefits: [
    "Supports healthy skin",
    "Helps soothe irritation",
    "Easy topical use",
    "Dermatology formulation",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "48",

  slug: "cutimectin-tablet",

  name: "Cutimectin Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/cutimectin-tab.png",

  shortDescription:
    "Oral tablet formulated to support dermatological treatment protocols.",

  composition: "",

  indications: [
    "Skin Conditions",
    "Dermatology Care",
  ],

  benefits: [
    "Supports dermatological therapy",
    "Easy oral administration",
    "Reliable treatment support",
    "Quality pharmaceutical formulation",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "49",

  slug: "cutiped-8mg-tablet",

  name: "Cutiped 8 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/cutiped-8mg.png",

  shortDescription:
    "Oral tablet formulated to support dermatological treatment and patient care.",

  composition: "",

  indications: [
    "Dermatological Conditions",
    "Skin Care",
  ],

  benefits: [
    "Supports dermatological therapy",
    "Easy oral administration",
    "Reliable formulation",
    "Quality pharmaceutical product",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "50",

  slug: "cutiped-16mg-tablet",

  name: "Cutiped 16 mg Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/cutiped-16mg.png",

  shortDescription:
    "High-strength oral tablet developed for dermatological care.",

  composition: "",

  indications: [
    "Dermatological Conditions",
    "Skin Care",
  ],

  benefits: [
    "Supports treatment protocols",
    "Convenient oral dosing",
    "Trusted pharmaceutical quality",
    "Reliable patient care",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "51",

  slug: "mdew-moisturizing-lotion-150ml",

  name: "MDEW Moisturizing Lotion 150 ml",

  category: "lotion",

  type: "lotion",

  image: "/products/mdew-moisturizing-lotion.png",

  shortDescription:
    "Daily moisturizing lotion that helps restore skin hydration and softness.",

  composition: "",

  indications: [
    "Dry Skin",
    "Sensitive Skin",
    "Daily Moisturization",
  ],

  benefits: [
    "Provides long-lasting hydration",
    "Softens dry skin",
    "Non-greasy feel",
    "Suitable for everyday use",
  ],

  featured: true,

  newArrival: true,
},

{
  id: "52",

  slug: "haglow-tablet",

  name: "Haglow Tablet",

  category: "tablet",

  type: "tablet",

  image: "/products/haglow-tablet.png",

  shortDescription:
    "Oral tablet formulated to support healthy skin and overall dermatological wellness.",

  composition: "",

  indications: [
    "Skin Care",
    "Dermatological Support",
  ],

  benefits: [
    "Supports skin health",
    "Convenient oral dosage",
    "Quality pharmaceutical formulation",
    "Suitable for dermatology care",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "53",

  slug: "mdew-soap",

  name: "MDEW Soap",

  category: "soap",

  type: "soap",

  image: "/products/mdew-soap.png",

  shortDescription:
    "Gentle moisturizing soap formulated for daily cleansing and skin hydration.",

  composition: "",

  indications: [
    "Dry Skin",
    "Sensitive Skin",
    "Daily Cleansing",
  ],

  benefits: [
    "Gently cleanses skin",
    "Helps retain moisture",
    "Leaves skin soft and refreshed",
    "Suitable for daily use",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "54",

  slug: "hagsol-s-lotion",

  name: "Hagsol-S Lotion",

  category: "lotion",

  type: "lotion",

  image: "/products/hagsol-s-lotion.png",

  shortDescription:
    "Dermatology lotion formulated for topical skin care and the management of inflammatory skin conditions.",

  composition: "",

  indications: [
    "Skin Inflammation",
    "Dermatitis",
    "Skin Irritation",
  ],

  benefits: [
    "Helps soothe irritated skin",
    "Supports skin recovery",
    "Easy topical application",
    "Suitable for daily dermatological care",
  ],

  featured: false,

  newArrival: true,
},

{
  id: "55",

  slug: "hagtrin-medicated-soap",

  name: "Hagtrin Medicated Soap",

  category: "soap",

  type: "soap",

  image: "/products/hagtrin-medicated-soap.png",

  shortDescription:
    "Medicated cleansing soap formulated to help maintain healthy, clean and refreshed skin.",

  composition: "",

  indications: [
    "Daily Skin Cleansing",
    "Skin Hygiene",
    "Dermatological Care",
  ],

  benefits: [
    "Gently cleanses the skin",
    "Helps maintain skin hygiene",
    "Supports healthy skin",
    "Suitable for everyday use",
  ],

  featured: false,

  newArrival: true,
},

  
];