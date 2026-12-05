// All Shelfie Club content. Edit this file, then run `node src/build.js` to regenerate the HTML.

const site = {
  name: "Shelfie Club",
  domain: "shelfieclubs.store",
  url: "https://shelfieclubs.store",
  tagline: "Honest reviews of beauty, fragrance & home scents",
  description:
    "Shelfie Club reviews skincare, makeup, perfume, wax melts and candles in depth: real photos, videos, scores, pros and cons, and a clear answer to whether it is worth buying.",
  email: "hello@shelfieclub.store",
  author: "Shelfie Club",
};

const categories = [
  {
    slug: "beauty",
    name: "Skincare & Makeup",
    short: "Serums, moisturizers, sunscreen, lipstick",
    description:
      "Serums, moisturizers, sunscreens, lipsticks and more. Every product is used for at least two weeks before we score it.",
    cover: "cosmetics-pink.jpg",
    icon: "✨",
  },
  {
    slug: "fragrance",
    name: "Fragrance",
    short: "Men's, women's and unisex perfume",
    description:
      "Notes, longevity, projection, best occasions, and how the EDT, EDP and Parfum versions compare.",
    cover: "perfume-spray.jpg",
    icon: "🌸",
  },
  {
    slug: "home-scents",
    name: "Wax Melts & Candles",
    short: "Wax melts, scented candles, handmade wax",
    description:
      "Scent throw in a real room, how long each one lasts, cost per hour of fragrance, and how to use them properly.",
    cover: "candle-eucalyptus.jpg",
    icon: "🕯️",
  },
];

// rating: 0–5 (half points allowed). videos: YouTube video IDs. Images live in assets/img.
const reviews = [
  // ---------------- FRAGRANCE ----------------
  {
    slug: "bleu-de-chanel-edp",
    category: "fragrance",
    brand: "Chanel",
    name: "Bleu de Chanel Eau de Parfum",
    title: "Bleu de Chanel EDP Review: Is the “Safest” Men’s Fragrance Still Worth the Money?",
    excerpt:
      "Clean woody-citrus scent, 8–10 hours of longevity, works for the office and date night alike. Expensive, but hard to fault.",
    date: "2026-11-28",
    rating: 4.5,
    price: "$130 – $165 / 100 ml",
    hero: "bleu-de-chanel.jpg",
    gallery: ["bleu-de-chanel.jpg", "perfume-spray.jpg", "perfume-black-gold.jpg"],
    videos: ["HK6Zz_5_zPQ", "yaCjiHfgBvQ"],
    scores: { Scent: 4.5, Longevity: 4.5, Projection: 4, Value: 3.5, Bottle: 5 },
    specs: {
      "Scent family": "Woody aromatic – citrus",
      "Top notes": "Grapefruit, lemon, mint, pink pepper",
      "Heart notes": "Ginger, nutmeg, jasmine, Iso E Super",
      "Base notes": "Incense, cedar, sandalwood, patchouli",
      Concentration: "Eau de Parfum",
      Launched: "2014",
      "Best for": "Office, dates, evenings out",
    },
    pros: [
      "Clean, elegant scent that almost nobody dislikes",
      "8–10 hours on skin, all day on clothes",
      "Works in every season and from your 20s to your 50s",
      "Heavy black glass bottle with a satisfying magnetic cap",
    ],
    cons: [
      "Extremely popular, so you will smell it on colleagues",
      "Premium price, and the 50 ml is poor value",
      "Strong projection for the first two hours; two sprays is plenty",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "Bleu de Chanel launched as an EDT in 2010, followed by the EDP in 2014 and the Parfum in 2018. The EDP is the most balanced of the three: warmer than the EDT, but not as heavy on the woods as the Parfum. It is also the version I have gone through two 100 ml bottles of in three years, so this is a long-term review.",
          "A 100 ml bottle from an authorized retailer runs $130–$165 depending on sales. Grey-market bottles are roughly 20% cheaper, but Bleu is one of the most counterfeited fragrances on the market, so buy from a seller you trust.",
        ],
      },
      {
        h: "How it actually smells",
        p: [
          "The first ten minutes are fresh citrus with a hint of mint, very bright. After about thirty minutes the ginger and incense come forward and the scent turns warm and slightly spicy. From the second hour on you get a smooth cedar–sandalwood base, and that is the part people remember you by.",
          "Compared with the EDT, the EDP is less sharp, sweeter on the woods and lasts around two hours longer. Compared with the Parfum, the EDP is fresher and easier to wear during the day.",
        ],
      },
      {
        h: "Longevity and projection",
        p: [
          "Tested in hot, humid 32°C (90°F) weather: two sprays on the neck and one on the wrist at 7 am were still clearly detectable at 3 pm, with a soft woody trail on my shirt at 6 pm. Projection is strong for the first two hours (someone sitting a metre away will notice), then settles into a 30–50 cm bubble.",
          "In cool weather three sprays is right. In summer stick to two, because the incense can turn a little harsh with sweat.",
        ],
      },
    ],
    verdict:
      "If you only buy one men’s fragrance for every occasion, Bleu de Chanel EDP is still the lowest-risk answer. Points off for the price and for how many people wear it. If you want to stand out, look at Dior Sauvage Elixir or Versace Eros instead.",
    bestFor: "Office workers, fragrance beginners, gifts.",
  },
  {
    slug: "versace-eros-edt",
    category: "fragrance",
    brand: "Versace",
    name: "Versace Eros Eau de Toilette",
    title: "Versace Eros EDT Review: Sweet Mint and Vanilla, the Crowd-Pleaser That Costs Half as Much",
    excerpt:
      "A sweet, minty scent that gets compliments, projects hard and costs about half of Bleu. Better for nights out than for the office.",
    date: "2026-11-24",
    rating: 4,
    price: "$70 – $95 / 100 ml",
    hero: "versace-eros.jpg",
    gallery: ["versace-eros.jpg", "perfume-clear.jpg", "perfume-silver-cap.jpg"],
    videos: ["JIodraYbv-E", "gZBCj0Bk9Vw"],
    scores: { Scent: 4, Longevity: 4, Projection: 4.5, Value: 4.5, Bottle: 4 },
    specs: {
      "Scent family": "Oriental fougère",
      "Top notes": "Mint, green apple, lemon",
      "Heart notes": "Tonka bean, geranium, ambroxan",
      "Base notes": "Vanilla, cedar, oakmoss, vetiver",
      Concentration: "Eau de Toilette",
      Launched: "2012",
      "Best for": "Nights out, dates, clubs",
    },
    pros: [
      "Sweet, fresh and youthful; consistently well received",
      "One of the strongest projectors in its price range",
      "Affordable, and heavily discounted around Black Friday",
      "Turquoise Medusa bottle looks unmistakably Versace",
    ],
    cons: [
      "The vanilla gets cloying in the heat; too many sprays cause headaches",
      "Not suited to a closed office",
      "The mint opening fades fast; after an hour it is mostly vanilla and tonka",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "Eros is Versace’s best seller and, alongside Bleu de Chanel and Dior Sauvage, one of the three most bought men’s fragrances worldwide. The line includes the EDT (2012), EDP (2020) and Parfum (2021). This review covers the original EDT, a 100 ml bottle I have used for eight months.",
        ],
      },
      {
        h: "How it actually smells",
        p: [
          "On first spray you get icy mint and green apple, like a premium chewing gum. Twenty minutes later the tonka and vanilla arrive and the scent turns sweet and warm. That sweetness is why Eros has its reputation as a “compliment getter”: it is sweet, but the woods and oakmoss underneath keep it masculine.",
          "In an air-conditioned room Eros smells fantastic. Outdoors at 35°C (95°F) the vanilla becomes heavy, so keep it to one or two sprays.",
        ],
      },
      {
        h: "Longevity and projection",
        p: [
          "Six to seven hours on skin, until the next day on clothes. Projection is very strong for the first three hours: with three sprays, everyone in the lift knows you walked through. That is a plus on a night out and a minus at work.",
        ],
      },
    ],
    verdict:
      "Eros EDT is the best value you can get if you like sweet, fresh, youthful scents and spend your evenings out. If you need something for everyday office wear, choose Bleu de Chanel or the warmer, more discreet Eros EDP.",
    bestFor: "Men in their 20s and 30s, nights out, dates.",
  },
  {
    slug: "marc-jacobs-daisy-edt",
    category: "fragrance",
    brand: "Marc Jacobs",
    name: "Marc Jacobs Daisy Eau de Toilette",
    title: "Marc Jacobs Daisy Review: The Cute, Easy-Going Floral for School and Work",
    excerpt:
      "A fresh floral-fruity scent that is light and never overpowering. Longevity is only 4–5 hours, but it is effortless to wear and the bottle is gorgeous.",
    date: "2026-11-20",
    rating: 4,
    price: "$90 – $120 / 100 ml",
    hero: "marc-jacobs-daisy.jpg",
    gallery: ["marc-jacobs-daisy.jpg", "perfume-clear.jpg", "perfume-spray.jpg"],
    videos: ["LoDEqIT24lE", "iEVzezAgmH4"],
    scores: { Scent: 4, Longevity: 3, Projection: 3.5, Value: 4, Bottle: 5 },
    specs: {
      "Scent family": "Floral – fruity",
      "Top notes": "Wild strawberry, violet leaf, pink grapefruit",
      "Heart notes": "Gardenia, violet, jasmine",
      "Base notes": "White musk, vanilla, woods",
      Concentration: "Eau de Toilette",
      Launched: "2007",
      "Best for": "School, work, daytime",
    },
    pros: [
      "Clean, fresh and youthful; never bothers the people around you",
      "The daisy cap is one of the most recognisable bottle designs ever",
      "Reasonably priced for a designer women’s fragrance",
      "A huge line (Love, Dream, Wild) to explore afterwards",
    ],
    cons: [
      "Short longevity; you will need to reapply in the afternoon",
      "Fairly generic; not much personality",
      "The strawberry opening is a touch sweet if you prefer clean scents",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "Daisy launched in 2007 and still sits among the best-selling women’s fragrances in the world. The reason is simple: it smells pleasant, the bottle is beautiful and the price is fair. I finished a 50 ml bottle in five months, mostly as a morning spray before work.",
        ],
      },
      {
        h: "How it actually smells",
        p: [
          "It opens with wild strawberry and green violet leaf, cool rather than sugary. After fifteen minutes the violet and gardenia come through, soft and lightly powdery. The base is a clean white musk that smells like freshly laundered clothes. Overall it is the scent of a tidy, likeable girl who is not trying to turn heads.",
        ],
      },
      {
        h: "Longevity and projection",
        p: [
          "This is the biggest weakness: four to five hours on skin, with a soft projection of about 30 cm. One reapplication at 1 pm carried me into the evening. A 100 ml bottle therefore empties faster than EDPs at the same price. If you need all-day performance, Daisy Eau So Fresh or Daisy Love EDP last longer.",
        ],
      },
    ],
    verdict:
      "Daisy is the safe pick for someone new to perfume or as a gift. Accept the short longevity in exchange for a scent that is impossible to dislike and a bottle that looks lovely on a vanity.",
    bestFor: "Women 18–28, daytime wear, gifts.",
  },
  {
    slug: "valentino-uomo-born-in-roma",
    category: "fragrance",
    brand: "Valentino",
    name: "Valentino Uomo Born in Roma EDT",
    title: "Valentino Uomo Born in Roma Review: Modern Lavender-Vanilla and the Best Men’s Buy Around $100",
    excerpt:
      "A warm, sweet Italian scent with a fashion edge and a very cool studded bottle. Moderate projection means it works at the office, with seven hours of longevity.",
    date: "2026-11-15",
    rating: 4.5,
    price: "$100 – $125 / 100 ml",
    hero: "valentino-born-in-roma.jpg",
    gallery: ["valentino-born-in-roma.jpg", "perfume-black-gold.jpg", "perfume-silver-cap.jpg"],
    videos: ["uSHGqp-0f54", "9sfebb9Xg6Y"],
    scores: { Scent: 4.5, Longevity: 4, Projection: 4, Value: 4.5, Bottle: 4.5 },
    specs: {
      "Scent family": "Oriental fougère",
      "Top notes": "Ginger, sage, black pepper",
      "Heart notes": "Lavender, geranium, vetiver",
      "Base notes": "Vanilla, tonka bean, amber",
      Concentration: "Eau de Toilette",
      Launched: "2019",
      "Best for": "Office, evenings, cold weather",
    },
    pros: [
      "Warm yet clean; clearly different from Bleu and Eros",
      "Moderate projection, so three sprays at work bother nobody",
      "Good price for the quality, and frequently on sale",
      "Glass bottle with Valentino’s signature Rockstud detailing",
    ],
    cons: [
      "The vanilla reads a little sweet in hot weather; better in the cold",
      "Some people find the lavender heart slightly soapy",
      "Many flankers (Intense, Extradose, Ruby) make choosing confusing",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "Born in Roma is the line that put Valentino back on the men’s fragrance map in 2019. The original Uomo EDT is a lavender–vanilla scent with a spicy ginger opening that feels more modern than classic fougères. I have used a 100 ml bottle for six months, mostly in the evenings and in cooler weather.",
        ],
      },
      {
        h: "How it actually smells",
        p: [
          "It opens with a light kick of ginger and black pepper over green sage. After twenty minutes a clean lavender steps in, backed by a faint smoky vetiver. From the second hour the vanilla and tonka wrap everything up: warm, soft, lightly sweet but never cloying like Eros. It smells like a wool coat, coffee and a Saturday night.",
        ],
      },
      {
        h: "Longevity and projection",
        p: [
          "Six to seven hours on skin, one to two days on clothes. Projection is moderate: for the first two hours the person next to you notices, after that it stays close to the skin. Because it does not blast, it is comfortable to wear to the office, unlike Eros.",
        ],
      },
    ],
    verdict:
      "If you already own Bleu or Sauvage and want a warmer, more distinctive second bottle, Born in Roma is the fragrance I have recommended most this year. Good price, great scent, great bottle.",
    bestFor: "Men 22–35, cold weather, office and evenings.",
  },

  // ---------------- SKINCARE & MAKEUP ----------------
  {
    slug: "the-ordinary-niacinamide-10-zinc-1",
    category: "beauty",
    brand: "The Ordinary",
    name: "The Ordinary Niacinamide 10% + Zinc 1%",
    title: "The Ordinary Niacinamide 10% + Zinc 1% Review: Does the $6 Serum Really Control Oil and Fade Marks?",
    excerpt:
      "Eight weeks in: noticeably less shine after two weeks, slower progress on dark marks. The texture is a bit tacky, but the price is unbeatable.",
    date: "2026-11-26",
    rating: 4,
    price: "$6 – $7 / 30 ml",
    hero: "the-ordinary.jpg",
    gallery: ["the-ordinary.jpg", "serum-dropper.jpg", "serum-shelf.jpg"],
    videos: ["iHCLVi3pMP0", "apRFI8a7CMc"],
    scores: { Results: 4, Texture: 3, Ingredients: 4.5, Value: 5, Packaging: 3.5 },
    specs: {
      "Product type": "Serum",
      "Key ingredients": "Niacinamide 10%, Zinc PCA 1%",
      "Good for": "Oily, combination and mildly acne-prone skin",
      "Not for": "Very dry or very sensitive skin (high concentration)",
      Size: "30 ml (60 ml also available)",
      "When to use": "Morning and night, after toner, before moisturizer",
      "Test period": "8 weeks",
    },
    pros: [
      "Visibly less shine after two weeks; pores look smoother",
      "No fragrance, no alcohol, no added scent",
      "The cheapest high-strength niacinamide serum on the market",
      "Works morning and night and layers well under sunscreen",
    ],
    cons: [
      "Tacky texture that can pill when you layer several products",
      "10% is a high dose; sensitive skin may sting or flush for the first few days",
      "Fading dark marks is slow; expect six to eight weeks",
      "Glass dropper bottle breaks easily when travelling",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "This is The Ordinary’s best-selling product and the serum readers ask about most. Niacinamide (vitamin B3) helps regulate oil, strengthen the skin barrier and brighten dark marks; zinc PCA supports oil control and has a mild antibacterial effect. The 10% concentration is much higher than the usual 2–5%, which means faster results but also a higher chance of irritation.",
        ],
      },
      {
        h: "Eight weeks of use",
        p: [
          "My skin is combination leaning oily, with a T-zone that shines by midday. Weeks one and two: three to four drops morning and night, a slight sting for the first two days, then nothing. By the end of week two my nose was clearly less shiny and I was using half as many blotting sheets. Week four: fewer closed comedones on the chin, old acne marks slightly lighter. Week eight: marks faded by roughly 40–50% in photos taken under the same light, but not gone.",
          "Texture is the weak point: it is a slightly sticky gel that pills if you apply too much or put sunscreen on straight away. The fix is two to three drops, then a one-minute wait before the next step.",
        ],
      },
      {
        h: "Who should buy it, who should skip it",
        p: [
          "Buy it if you have oily or combination skin, mild breakouts and a budget under $10. Skip it if your skin is dry, flaking or on a high-strength tretinoin routine. If you are sensitive, start with a 5% niacinamide (Good Molecules, Paula’s Choice) before moving up to 10%.",
        ],
      },
    ],
    verdict:
      "The oil control alone earns five stars at this price; points off for the texture and the slow fading of marks. It belongs in the routine of anyone with oily skin, as long as you give it at least six weeks.",
    bestFor: "Oily and combination skin, students, skincare beginners.",
  },
  {
    slug: "lancome-labsolu-rouge",
    category: "beauty",
    brand: "Lancôme",
    name: "Lancôme L'Absolu Rouge Cream",
    title: "Lancôme L'Absolu Rouge Cream Review: Hydrating, True-to-Shade, but Worth $40?",
    excerpt:
      "A smooth cream formula that never dries the lips; shade 196 French Touch flatters warm skin tones. Four hours of wear and a touch-up after meals.",
    date: "2026-11-18",
    rating: 4,
    price: "$35 – $42 / 3.4 g",
    hero: "lancome-lipstick.jpg",
    gallery: ["lancome-lipstick.jpg", "lipstick-smears.jpg", "lipsticks-assorted.jpg"],
    videos: ["Iq6sdpmeqoA", "kMfeVFiuzx0"],
    scores: { Color: 4.5, Comfort: 5, "Wear time": 3, Value: 3.5, Packaging: 4.5 },
    specs: {
      "Product type": "Cream bullet lipstick",
      Finish: "Soft shine, hydrating",
      "Shades tested": "196 French Touch, 176 Ma Grenadille",
      "Wear time": "3–4 hours; does not survive a meal",
      Scent: "Light floral, fades within minutes",
      Weight: "3.4 g",
      "Test period": "6 weeks",
    },
    pros: [
      "Glides on smoothly and feels nourishing even on dry lips",
      "Wide shade range; the red-corals and dusty pinks suit warm undertones",
      "Elegant black-and-gold case with a firm magnetic cap",
      "Full color in one swipe, no layering needed",
    ],
    cons: [
      "Short wear time; needs a touch-up after eating or drinking",
      "The creamy formula bleeds outside the lip line without a liner",
      "Pricier than the brand’s matte formulas that last just as long",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "L'Absolu Rouge is Lancôme’s signature lipstick line, sold in three formulas: Cream (hydrating), Matte, and Drama Ink (a liquid matte). This review covers the Cream formula because it is the most comfortable for dry lips and cold weather. I wore two shades for six weeks, four or five days a week.",
        ],
      },
      {
        h: "Color and formula",
        p: [
          "196 French Touch is a coral-leaning red that looks lively without being loud and suits both fair and deeper skin. 176 Ma Grenadille is a dusty rose for everyday office wear. The bullet glides, one pass gives full color, and there is a balmy feel that keeps lips soft all day.",
          "One caveat: because it is a cream with a slight shine, it can migrate. Pairing it with a lip liner in a matching shade solved that for me.",
        ],
      },
      {
        h: "Wear time",
        p: [
          "Applied at 8 am, a 9 am coffee removed about 30% of the color from the centre of the lips while the edges held. After lunch it needed a full reapplication. That works out to three to four hours, normal for a hydrating cream lipstick but behind mattes and liquid lipsticks.",
        ],
      },
    ],
    verdict:
      "Buy it if you prioritise comfort and lips that never feel dry, and you do not mind touching up after meals. If you need all-day color, choose L'Absolu Rouge Drama Ink from the same brand or a Korean velvet tint at a third of the price.",
    bestFor: "Dry lips, office days, events, fans of luxury bullet lipsticks.",
  },
  {
    slug: "cerave-moisturizing-cream",
    category: "beauty",
    brand: "CeraVe",
    name: "CeraVe Moisturizing Cream",
    title: "CeraVe Moisturizing Cream Review: The Go-To Tub for Dry Skin, Face and Body",
    excerpt:
      "Ceramides plus hyaluronic acid, fragrance-free, alcohol-free. Hydrates well and repairs skin after actives, but feels heavy on oily skin.",
    date: "2026-11-10",
    rating: 4.5,
    price: "$16 – $20 / 16 oz (454 g)",
    hero: "cream-smear.jpg",
    gallery: ["cream-smear.jpg", "cream-jar-hand.jpg", "lotion-tube.jpg"],
    videos: ["Lo3eS0qmxvk", "hWNyM1Crogs"],
    scores: { Results: 4.5, Texture: 4, Ingredients: 5, Value: 5, Packaging: 3.5 },
    specs: {
      "Product type": "Face and body moisturizing cream",
      "Key ingredients": "Three essential ceramides, hyaluronic acid, MVE delivery technology",
      "Good for": "Dry, sensitive and recovering skin",
      "Not for": "Oily, acne-prone skin (can feel occlusive if applied thickly)",
      Size: "16 oz (also 1.89 oz and 19 oz)",
      Scent: "Fragrance-free",
      "Test period": "3 months",
    },
    pros: [
      "Hydration lasts 8–10 hours; no tightness in the morning",
      "No fragrance, alcohol or parabens; suits sensitive skin",
      "The big tub covers face and body, so it is extremely good value",
      "Excellent at calming flaking from retinol or BHA",
    ],
    cons: [
      "Thick texture; can feel occlusive on the face in summer if you are oily",
      "Dipping fingers into a tub is unhygienic; use a spatula",
      "Counterfeits and poor-quality copies are common on marketplaces",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "CeraVe Moisturizing Cream is the tub dermatologists recommend most for dry skin and a damaged skin barrier. Its MVE technology releases ceramides gradually over 24 hours. I used a 16 oz tub for three months, at night on my face and after showering on my body.",
        ],
      },
      {
        h: "In use",
        p: [
          "The cream is white, thick and unscented. It takes a minute or two to sink in, after which skin feels soft with a thin, non-greasy film. In the morning there is no tightness and no flaking around the nose as there used to be. During a week of tretinoin redness and peeling, three nights of a thick layer settled everything down.",
          "With combination skin I only apply it to the cheeks in summer and skip the T-zone. Oily, acne-prone skin should look at the lighter CeraVe PM Facial Moisturizing Lotion instead.",
        ],
      },
      {
        h: "Buying the real thing",
        p: [
          "Buy from pharmacies, drugstores or the brand’s official marketplace stores. A 16 oz tub priced far below $15 is almost certainly not genuine. Check that the seal is intact and the lid is the familiar blue.",
        ],
      },
    ],
    verdict:
      "The best-value moisturizer under $20 for dry and sensitive skin. Oily skin should go for the lotion version. This is a product I always keep a tub of at home.",
    bestFor: "Dry and sensitive skin, retinol or BHA users, body moisturizing.",
  },
  {
    slug: "anessa-perfect-uv-sunscreen-skincare-milk",
    category: "beauty",
    brand: "Anessa (Shiseido)",
    name: "Anessa Perfect UV Sunscreen Skincare Milk SPF50+ PA++++",
    title: "Anessa Perfect UV Skincare Milk Review: Sweat-Proof, Shine-Free, Worth Every Dollar?",
    excerpt:
      "Japan’s best-selling sunscreen. Strong filters, grips harder the more you sweat, and dries to a matte finish. A little drying on dry skin.",
    date: "2026-11-05",
    rating: 4.5,
    price: "$25 – $35 / 60 ml",
    hero: "lotion-hands.jpg",
    gallery: ["lotion-hands.jpg", "lotion-tube.jpg", "cosmetics-pink.jpg"],
    videos: ["kr12zDqenUE", "zMBfBCTYdWA"],
    scores: { Protection: 5, Texture: 4.5, Ingredients: 4, Value: 4, Packaging: 4 },
    specs: {
      "Product type": "Milk-type sunscreen",
      Rating: "SPF50+ PA++++",
      Filters: "Hybrid (mineral + chemical)",
      "Good for": "Oily, combination and normal skin; outdoor activity",
      "Not for": "Very dry skin or skin sensitive to alcohol",
      Size: "60 ml",
      Removal: "Needs an oil cleanser or a thorough double cleanse",
    },
    pros: [
      "Auto Repair technology: sweat, water and heat make the film more even",
      "Dries matte, no shine, and powder sits on it without caking",
      "No white cast or tone-up effect, even on deeper skin",
      "Pocket-sized 60 ml bottle is easy to carry",
    ],
    cons: [
      "Contains alcohol; dry skin feels tight unless well moisturized first",
      "Faint alcohol smell on application",
      "Pricey: 60 ml for face and arms lasts five to six weeks",
      "Must be removed thoroughly or pores feel congested",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "The gold Anessa has been Japan’s number-one sunscreen for years. The latest Skincare Milk version adds skincare ingredients and Auto Repair technology, which addresses the dryness complaints of earlier generations. I used a 60 ml bottle for six weeks, including two beach trips.",
        ],
      },
      {
        h: "In use",
        p: [
          "It is a thin, shakeable milk that spreads quickly and sets within thirty seconds. Two minutes later the skin feels dry to the touch, as if nothing is on it, and foundation goes on smoothly. Four hours at the beach with one reapplication: no burn at all, while a friend using a regular drugstore sunscreen came back with red shoulders.",
          "The drier areas of my cheeks felt tight by evening, which a hyaluronic acid serum and a light moisturizer beforehand fixed. Removal needs an oil or a strong micellar water because the film really holds on.",
        ],
      },
      {
        h: "Quick comparison",
        p: [
          "Versus Skin Aqua UV Moisture Gel (about $8): Anessa holds up far better when you sweat, but Skin Aqua is gentler on dry skin and a quarter of the price. Versus La Roche-Posay Anthelios UVMune 400: LRP is alcohol-free and kinder to sensitive skin, but its finish is slightly dewy.",
        ],
      },
    ],
    verdict:
      "The best sunscreen I have used for harsh sun, beach days and sport. If your skin is dry or reacts to alcohol, look at the Mild Milk (silver) version or La Roche-Posay instead.",
    bestFor: "Oily and combination skin, outdoor activity, beach days.",
  },

  // ---------------- WAX MELTS & CANDLES ----------------
  {
    slug: "yankee-candle-wax-melts-clean-cotton",
    category: "home-scents",
    brand: "Yankee Candle",
    name: "Yankee Candle Wax Melts – Clean Cotton",
    title: "Yankee Candle Clean Cotton Wax Melts Review: Fresh-Laundry Scent That Fills a 25 m² Room",
    excerpt:
      "One 22 g melt gives about eight hours of fragrance. The freshly washed laundry scent is easy to live with and perfect for bedrooms. You need a separate warmer.",
    date: "2026-11-30",
    rating: 4.5,
    price: "$2 – $3 per melt (22 g)",
    hero: "wax-block.jpg",
    gallery: ["wax-block.jpg", "wax-tray.jpg", "candle-marble.jpg"],
    videos: ["NzeMbP2sXSg", "FdqPpsS8oVU"],
    scores: { Scent: 4.5, "Scent throw": 4.5, "Burn time": 4, Value: 4, Packaging: 4 },
    specs: {
      "Product type": "Wax melt (tart)",
      Weight: "22 g per melt",
      "Fragrance time": "About 8 hours per melt",
      Scent: "Clean Cotton: fresh linen, white flowers, soft musk",
      "How to use": "Place in an electric wax warmer or a tea-light burner",
      "Best for": "Bedrooms and home offices of 15–25 m² (160–270 sq ft)",
      "Other scents tested": "Midsummer’s Night, Black Cherry, Vanilla Cupcake",
    },
    pros: [
      "Fresh linen scent is pleasant, not sugary, and suits everyone",
      "Fills a 25 m² room within fifteen minutes of switching the warmer on",
      "No smoke and no flame with an electric warmer; safer than candles",
      "Cheaper per hour of fragrance than the brand’s candles",
    ],
    cons: [
      "You need to buy a warmer ($10–$30)",
      "After six to eight hours the scent fades and swapping the old wax is fiddly",
      "Prices vary a lot between sellers; some melts on marketplaces are old stock",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "A wax melt is a wickless piece of scented wax that you place in a warmer so it melts and releases fragrance. Compared with candles there is no smoke, no soot, you can portion the dose and switching scents is easy. Yankee Candle is the best-known wax melt brand, with 22 g single melts. I tried six scents over two months; this review focuses on Clean Cotton, the one I keep repurchasing.",
        ],
      },
      {
        h: "Scent and throw",
        p: [
          "Clean Cotton smells like white laundry just off the line: light white flowers, a clean musk and a hint of citrus. In an 18 m² bedroom with a 25 W electric warmer, the scent fills the room within ten minutes at a pleasant strength that never gives me a headache. In a 30 m² living room it is noticeably lighter, so I use a melt and a half.",
          "The fragrance stays strong for the first five to six hours and is faint after eight. I usually get two evenings of four hours out of each melt.",
        ],
      },
      {
        h: "Tips",
        p: [
          "Use an electric warmer with a timer so you never forget to switch it off. To change the wax, run the warmer for a minute or two to loosen the base, or let it set hard and pop it out with a silicone liner. Never pour wax down the sink.",
        ],
      },
    ],
    verdict:
      "If you want a room that always smells clean without worrying about an open flame, Yankee Clean Cotton melts plus an electric warmer is the most worthwhile combo. Midsummer’s Night (for a more masculine scent) and Black Cherry (for sweet-scent lovers) are also worth a try.",
    bestFor: "Bedrooms, home offices, anyone who prefers clean over sweet scents.",
  },
  {
    slug: "bath-body-works-mahogany-teakwood-3-wick",
    category: "home-scents",
    brand: "Bath & Body Works",
    name: "Bath & Body Works Mahogany Teakwood 3-Wick Candle",
    title: "Bath & Body Works Mahogany Teakwood Review: The Luxury-Hotel Woody Scent",
    excerpt:
      "A 14.5 oz three-wick candle with 25–45 hours of burn time and a very masculine mahogany-teak scent. Strong throw, ideal for large living rooms.",
    date: "2026-11-22",
    rating: 4.5,
    price: "$27 full price (often $13 – $15 on sale) / 14.5 oz",
    hero: "candle-jar-match.jpg",
    gallery: ["candle-jar-match.jpg", "candle-dark.jpg", "candle-closeup.jpg"],
    videos: ["GfwdS0VxKT4", "iwEbvWni3Mw"],
    scores: { Scent: 5, "Scent throw": 5, "Burn time": 4, Value: 4, Packaging: 4.5 },
    specs: {
      "Product type": "Three-wick scented candle",
      Weight: "14.5 oz (411 g)",
      "Burn time": "25–45 hours (brand figure)",
      Scent: "Mahogany, teakwood, lavender, geranium",
      "Best for": "Living rooms and offices of 25–40 m² (270–430 sq ft)",
      Wax: "Blended wax (paraffin and vegetable)",
      Note: "Burn for 3–4 hours the first time so the wax pool reaches the edges",
    },
    pros: [
      "Warm, upscale woody scent often compared to hotel lobbies and Abercrombie stores",
      "Three wicks throw hard; a 35 m² room smells great within twenty minutes",
      "Regular 50% sales in the US make it a bargain",
      "Heavy glass jar and lid look good on a shelf",
    ],
    cons: [
      "Strong; a small bedroom can feel overwhelming",
      "Burning for under two hours at a time causes tunnelling and wasted wax",
      "Resellers overseas charge a lot more, and fakes exist",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "Mahogany Teakwood is the best-selling scent in Bath & Body Works history and the candle readers ask about most. It is mahogany and teak wood softened with a touch of lavender and geranium. I burned through a 14.5 oz jar in six weeks, two to three hours each evening in a 32 m² living room.",
        ],
      },
      {
        h: "Scent and throw",
        p: [
          "The cold throw is already strong when you lift the lid. Fifteen minutes after lighting, the living room smells like a warm wooden hotel lobby; after thirty minutes it reaches the hallway. It is a masculine scent, but every guest, men and women, has complimented it. In a 15 m² bedroom I burn it for an hour, blow it out, and the scent lasts until morning.",
        ],
      },
      {
        h: "Burn time and how to burn it",
        p: [
          "I got around 38 hours in total, within the brand’s 25–45 hour range. Burn it for four hours the first time so the wax melts to the edges and does not tunnel. Trim the wicks to about 5 mm before each burn to avoid black smoke. Do not burn for more than four hours at a stretch, because the jar gets hot and the scent turns harsh.",
        ],
      },
    ],
    verdict:
      "The woody candle most worth buying if you have a large living room and like warm, masculine scents. Wait for a sale; anything under $15 is a steal.",
    bestFor: "Living rooms, large offices, gifts for men.",
  },
  {
    slug: "diptyque-baies-candle",
    category: "home-scents",
    brand: "Diptyque",
    name: "Diptyque Baies Scented Candle 190 g",
    title: "Diptyque Baies Candle Review: Blackcurrant and Rose, the Priciest Candle That Still Earns It",
    excerpt:
      "A 190 g candle for about $75 with 60 hours of burn time and a refined fresh berry-and-rose scent. Moderate throw, exactly what a luxury candle should be.",
    date: "2026-11-12",
    rating: 4,
    price: "$74 – $80 / 190 g (6.5 oz)",
    hero: "candle-glass-table.jpg",
    gallery: ["candle-glass-table.jpg", "amber-jars.jpg", "candle-marble.jpg"],
    videos: ["Q8D9tLsLO4A", "4OqeuY28LVU"],
    scores: { Scent: 5, "Scent throw": 3.5, "Burn time": 4.5, Value: 3, Packaging: 5 },
    specs: {
      "Product type": "Single-wick scented candle",
      Weight: "190 g (70 g and 600 g also available)",
      "Burn time": "About 60 hours",
      Scent: "Blackcurrant leaves, berries, Bulgarian rose",
      "Best for": "Bedrooms and studies of 15–25 m² (160–270 sq ft)",
      Wax: "Blended wax, cotton wick",
      "Made in": "France",
    },
    pros: [
      "Refined, fresh but not sweet; unlike any mass-market candle",
      "Burns cleanly with almost no smoke or soot on the glass",
      "60 hours of burn time; two hours a night lasts a month",
      "The oval-label glass makes a lovely pen pot afterwards",
    ],
    cons: [
      "Around $75, which works out to more than a dollar per hour",
      "Moderate throw; rooms over 25 m² will find it faint",
      "Counterfeits are widespread and the boxes are copied convincingly",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "Baies (French for berries) has been Diptyque’s best seller since 1983 and regularly tops lists of the world’s best scented candles. I was given a 190 g jar and burned through it in five weeks in an 18 m² bedroom.",
        ],
      },
      {
        h: "Scent and throw",
        p: [
          "It smells of green, slightly tart blackcurrant with a soft rose behind it. Not sweet, not heavy, unmistakably French. After thirty minutes an 18 m² room smells gently fragrant without ever feeling stuffy; blow it out and the scent lingers until morning. That is the difference from Bath & Body Works: Diptyque throws more softly but more finely.",
        ],
      },
      {
        h: "Is it worth it?",
        p: [
          "It works out to roughly $1.25 per hour of burn, about three times Bath & Body Works. You are paying for the scent and the luxury feel, not for throw. Buy from Diptyque boutiques, the official website or major department stores; a Baies candle priced under $40 is almost certainly fake.",
        ],
      },
    ],
    verdict:
      "A worthy treat-yourself candle or high-end gift. If you care more about throw and price, Bath & Body Works or Yankee still make more sense for everyday burning.",
    bestFor: "Gifts, bedrooms, people who like refined, non-sweet scents.",
  },
  {
    slug: "handmade-essential-oil-wax-melts",
    category: "home-scents",
    brand: "Handmade",
    name: "Handmade Essential-Oil Wax Melts (bars and sachets)",
    title: "Handmade Essential-Oil Wax Melts Review: Can $3–$8 Melts Compete With Big Brands?",
    excerpt:
      "I tested wax melts from five small Etsy-style sellers: real essential-oil scents with a gentle throw, great for wardrobes and cars. Not enough for a large room.",
    date: "2026-11-08",
    rating: 3.5,
    price: "$3 – $8 per bar (40–60 g)",
    hero: "wax-pour.jpg",
    gallery: ["wax-pour.jpg", "wax-tray.jpg", "candle-eucalyptus.jpg"],
    videos: ["FPX4lOTbTVc", "tx9PhhMyB9I"],
    scores: { Scent: 3.5, "Scent throw": 3, "Burn time": 4, Value: 4.5, Packaging: 3.5 },
    specs: {
      "Product type": "Soy or beeswax melts with essential oils, as hanging sachets or snap bars",
      Weight: "40–60 g per bar",
      "Fragrance time": "2–4 weeks (hanging), 6–8 hours per melt (warmer)",
      "Popular scents": "Lavender, lemongrass, peppermint, cinnamon orange, rose",
      "Best for": "Wardrobes, cars, desks, bathrooms",
      "Where to buy": "Etsy, small-batch makers, craft markets",
      "Test period": "6 weeks, 5 different sellers",
    },
    pros: [
      "Inexpensive, with natural essential-oil scents that are soft and never harsh",
      "Hanging sachets need no warmer; handy for wardrobes and cars",
      "Dried-flower decoration looks pretty and makes a nice small gift",
      "You can order custom scents and strengths",
    ],
    cons: [
      "Weak throw; in rooms above 12 m² you barely notice them",
      "Quality varies hugely between sellers; cheap fragrance oils can cause headaches",
      "Dried flowers go mouldy in damp places",
      "Soft wax melts in a hot parked car",
    ],
    sections: [
      {
        h: "Overview",
        p: [
          "Handmade wax melts are a marketplace best seller at a third of the price of branded melts. I bought from five sellers rated 4.8 stars or higher, two scents each, and tested them in a wardrobe, a car and a 12 m² study over six weeks.",
        ],
      },
      {
        h: "Results",
        p: [
          "In the wardrobe, all five sellers performed well: clothes picked up a light lavender or lemongrass scent after two days and it held for three to four weeks. In the car, the scent was clear for the first two weeks and then faded; two of the five bars went soft when the car sat in the sun. In the 12 m² study, only two of the five were faintly noticeable and the rest were lost.",
          "The snap-bar versions used in a warmer threw better than the hanging sachets but still less than Yankee, and the scent was gone after four or five hours.",
        ],
      },
      {
        h: "How to pick a good seller",
        p: [
          "Favour sellers who state the wax type (soy, beeswax), the fragrance load (8–10% is good) and show real photos of their workshop. Avoid listings that promise a “Chanel or Dior-type” scent, which usually means cheap synthetic fragrance oil. Read reviews with photos taken two weeks in, not just on delivery day.",
        ],
      },
    ],
    verdict:
      "Worth buying for wardrobes, cars and small gifts. To scent a whole room you still need a branded wax melt or a candle with real throw. Choosing the right seller matters more than choosing the scent.",
    bestFor: "Wardrobes, cars, desks, small gifts.",
  },
];

module.exports = { site, categories, reviews };
