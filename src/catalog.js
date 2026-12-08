import packSnapshot from './pack-snapshot.json' with { type: 'json' };

// Local catalog. All product formats are available without an external service.

export const products = [
  {
    handle: 'cheddar-cheese',
    title: 'Cheddar Cheese',
    flavour: 'Cheddar Cheese',
    tagline: 'Savoury, aged-cheese punch on every puff.',
    note: 'A savoury, cheesy crunch.',
    description: 'Rich, slow-roasted makhana dusted with bold cheddar cheese seasoning. That unmistakable savoury sharpness hits first, followed by a clean, light finish that keeps you reaching in for another handful.',
    accent: '#e2ae35',
    image: '/images/chaska-tabletop-lifestyle.jpg',
    images: ['/images/chaska-tabletop-lifestyle.jpg', '/images/chaska-yellow-basket.jpg', '/images/chaska-hand-pour.jpg', '/images/chaska-mesh-bag-ingredients.jpg'],
    stock: 70,
    packOptions: packSnapshot['cheddar-cheese'],
    ingredients: ['Roasted Makhana (Lotus Seeds)', 'Refined Sunflower Oil', 'Cheddar Cheese Seasoning', 'Salt', 'Milk Solids', 'Citric Acid (E330)', 'Natural Cheese Flavour'],
    nutrition: [
      { label: 'Energy', value: '108 kcal' }, { label: 'Protein', value: '3.2 g' },
      { label: 'Total Fat', value: '3.8 g' }, { label: 'Carbohydrates', value: '16.4 g' },
      { label: 'Sugars', value: '0.6 g' },    { label: 'Dietary Fibre', value: '0.8 g' },
      { label: 'Sodium', value: '180 mg' },
    ],
    highlights: ['Light & air-roasted — not deep fried', 'Good source of protein & fibre', 'No artificial colours or preservatives'],
    faq: [
      ['Does it taste like real cheddar?', 'Yes — we use a natural cheddar cheese seasoning that gives it a sharp, tangy bite without being overpowering.'],
      ['Is it suitable for vegetarians?', 'Yes, Cheddar Cheese CHASKA is 100% vegetarian. It contains milk solids.'],
      ['How long does it stay crunchy after opening?', 'Best consumed within 2–3 days of opening. Store in an airtight container to keep the crunch going.'],
      ['What is the shelf life and availability?', 'Shelf life is 6 months from manufacture. Choose your pack size on the product page to check current availability.'],
    ],
    reviews: [
      { name: 'Priya M.', city: 'Mumbai', rating: 5, text: "Honestly the best makhana I've ever had. The cheese flavour is so real — not that fake powder taste. Finished the bag in one sitting." },
      { name: 'Arjun S.', city: 'Bengaluru', rating: 5, text: "Ordered the twin pack and immediately wished I'd gotten the trio. It's that good. Perfect desk snack." },
      { name: 'Neha R.', city: 'Delhi', rating: 4, text: 'Love the crunch and the flavour, but I wish the pack was bigger! Definitely my go-to snack now.' },
    ],
  },
  {
    handle: 'jalapeno-makhana',
    title: 'Jalapeño',
    flavour: 'Jalapeño',
    tagline: 'A slow burn that keeps you snacking.',
    note: 'A lively jalapeño kick.',
    description: "CHASKA's jalapeño makhana starts with that distinctive green pepper tang and builds to a warm, tingling heat. Light enough for a handful, bold enough to make the whole bag disappear.",
    accent: '#95b86b',
    image: '/images/jalapeno-original.jpg',
    images: ['/images/jalapeno-original.jpg', '/images/chaska-mesh-bag-ingredients.jpg', '/images/chaska-hand-pour.jpg', '/images/chaska-yellow-basket.jpg'],
    stock: 80,
    packOptions: packSnapshot['jalapeno-makhana'],
    ingredients: ['Roasted Makhana (Lotus Seeds)', 'Refined Sunflower Oil', 'Jalapeño Seasoning', 'Salt', 'Paprika Extract (Colour)', 'Citric Acid (E330)', 'Natural Green Chilli Flavour'],
    nutrition: [
      { label: 'Energy', value: '104 kcal' }, { label: 'Protein', value: '3.4 g' },
      { label: 'Total Fat', value: '3.2 g' }, { label: 'Carbohydrates', value: '15.8 g' },
      { label: 'Sugars', value: '0.3 g' },    { label: 'Dietary Fibre', value: '1.1 g' },
      { label: 'Sodium', value: '195 mg' },
    ],
    highlights: ['Air-roasted for a lighter crunch', 'Jalapeño flavour — not just plain spice', 'No MSG, no artificial colours'],
    faq: [
      ['How spicy is it?', "Medium-hot. It has the jalapeño tang with a warm lingering heat — not burn-your-mouth spicy, but definitely not mild."],
      ['Is this vegan?', 'Yes — Jalapeño CHASKA is vegan. No dairy or animal-derived ingredients.'],
      ['Can kids eat it?', 'Best for older kids and adults who enjoy a bit of heat. For younger children, the Cheddar Cheese or Mint Pudhina might be a gentler choice.'],
      ['Are all flavours currently available?', "Yes! All four flavours—Jalapeño, Cheddar Cheese, Chocolate, and Mint Pudhina—come in 50g pouches, 70g jars and 100g jars. Select a pack to check current availability."],
    ],
    reviews: [
      { name: 'Rahul D.', city: 'Hyderabad', rating: 5, text: "Finally a makhana that isn't shy about flavour! The jalapeño heat is perfect — not too much, just enough to keep going." },
      { name: 'Simran K.', city: 'Chandigarh', rating: 5, text: 'I bought this as a "healthy" snack and ended up eating the whole bag. No regrets. The heat is so satisfying.' },
      { name: 'Aarav T.', city: 'Pune', rating: 4, text: 'Great flavour and super light. Would love a spicier version too, but this hits the right spot for regular snacking.' },
    ],
  },
  {
    handle: 'chocolate',
    title: 'Chocolate',
    flavour: 'Chocolate',
    tagline: 'Sweet meets crunch in the best possible way.',
    note: 'A chocolate mood for snack time.',
    description: 'Dark cocoa meets light, crisp makhana in a combination that should not work — and somehow works perfectly. A snack for the late-night desk hour or the 4 PM slump that needs a little sweetness.',
    accent: '#a9223a',
    image: '/images/chaska-brand-poster.jpg',
    images: ['/images/chaska-brand-poster.jpg', '/images/chaska-tabletop-lifestyle.jpg', '/images/chaska-hand-pour.jpg', '/images/chaska-yellow-basket.jpg'],
    stock: 70,
    packOptions: packSnapshot['chocolate'],
    ingredients: ['Roasted Makhana (Lotus Seeds)', 'Refined Sunflower Oil', 'Cocoa Powder', 'Sugar', 'Salt', 'Natural Chocolate Flavour', 'Vanilla Extract'],
    nutrition: [
      { label: 'Energy', value: '118 kcal' }, { label: 'Protein', value: '2.9 g' },
      { label: 'Total Fat', value: '3.5 g' }, { label: 'Carbohydrates', value: '19.2 g' },
      { label: 'Sugars', value: '4.8 g' },    { label: 'Dietary Fibre', value: '1.0 g' },
      { label: 'Sodium', value: '85 mg' },
    ],
    highlights: ['Real cocoa powder — no artificial chocolate', 'Lighter than a chocolate bar, more satisfying', 'Great for sweet cravings without overdoing it'],
    faq: [
      ['Is it very sweet?', "Not at all — it's lightly sweet with a dominant cocoa note. Think dark chocolate territory rather than a candy-coated snack."],
      ['Is it vegan?', 'Yes — Chocolate CHASKA is vegan. No dairy used in this flavour.'],
      ['Can I use it in desserts?', 'Absolutely. It pairs great as a crunchy topping on ice cream, smoothie bowls or yoghurt parfaits.'],
      ['Is Chocolate CHASKA in stock?', 'Select a 50g pouch, 70g jar or 100g jar on this page to check current availability.'],
    ],
    reviews: [
      { name: 'Meera V.', city: 'Chennai', rating: 5, text: "I was skeptical — chocolate makhana? But this is genuinely good. It satisfies the sweet craving without making you feel guilty." },
      { name: 'Karan B.', city: 'Jaipur', rating: 5, text: 'My favourite out of all four. The cocoa flavour is real and not too sweet. My kids love it too.' },
      { name: 'Divya S.', city: 'Bengaluru', rating: 4, text: 'Really unique and tasty. Bought it for a movie night and everyone was surprised how good it was.' },
    ],
  },
  {
    handle: 'mint-pudhina',
    title: 'Mint Pudhina',
    flavour: 'Mint Pudhina',
    tagline: 'Crisp. Cool. Completely addictive.',
    note: 'Cool mint and a crisp finish.',
    description: 'A fresh jolt of mint meets the earthy, light crunch of roasted makhana. Clean on the palate, refreshing between meals and dangerously easy to eat by the handful.',
    accent: '#83a48a',
    image: '/images/chaska-masala-pouch-blue.jpg',
    images: ['/images/chaska-masala-pouch-blue.jpg', '/images/chaska-mesh-bag-ingredients.jpg', '/images/chaska-hand-pour.jpg', '/images/chaska-yellow-basket.jpg'],
    stock: 70,
    packOptions: packSnapshot['mint-pudhina'],
    ingredients: ['Roasted Makhana (Lotus Seeds)', 'Refined Sunflower Oil', 'Dried Mint Powder', 'Salt', 'Chaat Masala', 'Amchur (Dried Mango Powder)', 'Natural Mint Flavour'],
    nutrition: [
      { label: 'Energy', value: '101 kcal' }, { label: 'Protein', value: '3.3 g' },
      { label: 'Total Fat', value: '2.9 g' }, { label: 'Carbohydrates', value: '15.6 g' },
      { label: 'Sugars', value: '0.2 g' },    { label: 'Dietary Fibre', value: '1.2 g' },
      { label: 'Sodium', value: '210 mg' },
    ],
    highlights: ['Lowest calorie flavour in the CHASKA range', 'Real mint powder + chaat masala for depth', 'Vegan & free from artificial colours'],
    faq: [
      ['Is the mint flavour strong?', "It's refreshing and prominent but not medicinal. More like a fresh breath of spearmint than a toothpaste hit."],
      ['Is it spicy?', 'Mildly tangy thanks to the chaat masala and amchur — not spicy. Perfect for those who want flavour without heat.'],
      ['Is this vegan?', 'Yes — Mint Pudhina CHASKA is fully vegan with no dairy or animal products.'],
      ['Is Mint Pudhina in stock?', 'Select a 50g pouch, 70g jar or 100g jar on this page to check current availability.'],
    ],
    reviews: [
      { name: 'Ananya P.', city: 'Delhi', rating: 5, text: "The most refreshing snack I've had. That chaat masala tang with the mint is perfect. Great for post-lunch munchies." },
      { name: 'Vikram L.', city: 'Mumbai', rating: 5, text: 'Ordered along with jalapeño and this was the surprise winner for me. Very clean flavour, super light.' },
      { name: 'Riya J.', city: 'Ahmedabad', rating: 4, text: "Love the freshness of this one. The mint isn't overpowering and the crunch is fantastic." },
    ],
  },
  {
    handle: 'all-four-flavours-combo',
    title: 'All 4 Flavours Variety Box',
    flavour: 'All 4 Flavours Combo',
    category: 'combo',
    stamp: 'VARIETY BOX',
    tagline: 'Can’t pick just one? Taste all 4 cult flavours in one master box.',
    note: 'Cheddar + Jalapeño + Chocolate + Mint.',
    description: 'The definitive CHASKA tasting box. Why choose between savoury, fiery, sweet, and cooling when you can have the entire quartet? Includes full-size 70g packs of aged Cheddar Cheese, green Jalapeño, rich dark Chocolate, and refreshing Mint Pudhina — each slow-roasted, perfectly seasoned, and nitrogen-sealed for crisp, airy crunch in every handful.',
    accent: '#d97706',
    image: '/images/chaska-all-four-combo-box.jpg',
    images: [
      '/images/chaska-all-four-combo-box.jpg',
      '/images/chaska-yellow-basket.jpg',
      '/images/chaska-hand-pour.jpg',
      '/images/chaska-tabletop-lifestyle.jpg',
    ],
    stock: 500,
    packOptions: [
      { id: 'single', label: 'Quartet (4-Pack)',        size: '4 × 70g',  price: 699,  saving: 97,  badge: 'Popular',    stock: 500 },
      { id: 'twin',   label: 'Double Quartet (8-Pack)', size: '8 × 70g',  price: 1299, saving: 293, badge: 'Best Value', stock: 500 },
      { id: 'trio',   label: 'Family Mega (12-Pack)',   size: '12 × 70g', price: 1799, saving: 589, badge: 'Party Stash', stock: 500 },
    ],
    ingredients: [
      'Cheddar Cheese: Roasted Makhana, Refined Sunflower Oil, Cheddar Cheese Seasoning, Salt, Milk Solids, Citric Acid (E330), Natural Cheese Flavour',
      'Jalapeño: Roasted Makhana, Refined Sunflower Oil, Jalapeño Seasoning, Salt, Paprika Extract, Citric Acid (E330), Natural Green Chilli Flavour',
      'Dark Chocolate: Roasted Makhana, Refined Sunflower Oil, Cocoa Powder, Sugar, Salt, Natural Chocolate Flavour, Vanilla Extract',
      'Mint Pudhina: Roasted Makhana, Refined Sunflower Oil, Dried Mint Powder, Salt, Chaat Masala, Amchur (Dried Mango Powder), Natural Mint Flavour'
    ],
    nutrition: [
      { label: 'Energy (avg / 30g)', value: '108 kcal' },
      { label: 'Protein',            value: '3.2 g' },
      { label: 'Total Fat',          value: '3.3 g' },
      { label: 'Carbohydrates',      value: '16.7 g' },
      { label: 'Dietary Fibre',      value: '1.0 g' },
      { label: 'Total Net Weight',   value: '280g (4 × 70g)' },
      { label: 'Trans Fat / MSG',    value: '0 g (Zero)' }
    ],
    highlights: [
      'All 4 signature flavours: Cheddar Cheese, Jalapeño, Chocolate & Mint Pudhina',
      '4 full-size 70g pouches (280g total crunchy goodness)',
      'Slow air-roasted — zero deep frying, zero trans-fat, 100% vegetarian',
      'Eligible for 100% FREE express shipping across India'
    ],
    faq: [
      ['Which flavours come inside this combo box?', 'You receive 1 full-size 70g pack of each of our 4 signature flavours: Cheddar Cheese, Jalapeño, Chocolate, and Mint Pudhina (total 280g). In the Double Quartet you get 2 of each, and in the Family Mega you get 3 of each.'],
      ['Can I customize or swap out flavours?', 'This master combo box is curated to showcase the complete CHASKA flavour universe from savoury to sweet. If you want specific quantities of a single flavour, you can choose individual flavour Twin or Trio packs from our Collections.'],
      ['What is the shelf life of each pack in the box?', 'Each pouch has a 6-month shelf life from the date of manufacture. Every pack is individually nitrogen-sealed to lock in crunch and aroma until you crack it open.'],
      ['Is this combo box suitable for gifting?', 'Absolutely! It arrives beautifully packed in our signature CHASKA presentation box, making it an ideal gift for birthdays, festive hampers, movie nights, and housewarmings.']
    ],
    reviews: [
      { name: 'Sameer K.', city: 'Bengaluru', rating: 5, text: "Hands down the smartest way to try CHASKA. Everyone in our apartment had a different favourite — I loved Jalapeño, my partner couldn't stop eating the Chocolate, and our guests crushed the Cheddar Cheese." },
      { name: 'Tanvi G.', city: 'Mumbai', rating: 5, text: "Ordered the 4-pack combo on a friend's recommendation and it exceeded all expectations. Super crunchy, big flavour without being greasy, and the packaging looks top-notch." },
      { name: 'Rohan P.', city: 'Gurugram', rating: 5, text: "Great value bundle and free shipping! The Mint Pudhina is crazy addictive after lunch, and Cheddar is the ultimate 5 PM snack. Will definitely subscribe for the double quartet." }
    ]
  },
];

export const homeReviews = [
  {
    initials: 'PM',
    name: 'Priya M.',
    city: 'Mumbai',
    flavour: 'Cheddar Cheese',
    rating: 5,
    badge: 'Verified Buyer',
    text: "Honestly the best makhana I've ever had. The cheddar cheese flavour is so real — not that fake powder taste. Finished the entire 70g jar in one sitting!"
  },
  {
    initials: 'RD',
    name: 'Rahul D.',
    city: 'Hyderabad',
    flavour: 'Jalapeño',
    rating: 5,
    badge: 'Verified Buyer',
    text: "Finally a makhana that isn't shy about flavour! The jalapeño heat is punchy and perfectly balanced. Not too spicy, just enough to keep you reaching back in."
  },
  {
    initials: 'MV',
    name: 'Meera V.',
    city: 'Chennai',
    flavour: 'Chocolate',
    rating: 5,
    badge: 'Verified Buyer',
    text: "I was skeptical about chocolate makhana at first, but this is genuinely exceptional. Light, airy crunch with rich cocoa that kills sweet cravings guilt-free."
  },
  {
    initials: 'SK',
    name: 'Sameer K.',
    city: 'Bengaluru',
    flavour: 'All 4 Flavours Combo',
    rating: 5,
    badge: 'Verified Buyer',
    text: "Hands down the smartest way to try CHASKA. Every flavour has serious personality — partner loved Chocolate, I crushed Jalapeño, and guests took the Cheddar."
  },
  {
    initials: 'AP',
    name: 'Ananya P.',
    city: 'Delhi',
    flavour: 'Mint Pudhina',
    rating: 5,
    badge: 'Verified Buyer',
    text: "The most refreshing snack in my pantry. That cooling mint hit paired with tangy chaat masala is pure genius. Dangerously addictive 4 PM munchies!"
  },
  {
    initials: 'RP',
    name: 'Rohan P.',
    city: 'Gurugram',
    flavour: 'Variety Box',
    rating: 5,
    badge: 'Verified Buyer',
    text: "Makhana ko boring kisne bola? CHASKA completely flipped the script. The slow-roasted crunch stays crisp for days and the flavours are louder than chips."
  }
];

export const variantsFor = product => product.packOptions.map((pack, index) => ({
  ...pack,
  id: pack.variantId || `${product.handle}-${pack.id || index}`,
  title: pack.title || pack.label,
  availableForSale: true,
  stock: null
}));

export const comboOptions = [
  {count: 1, label: 'Single pack', extraDiscount: 0},
  {count: 3, label: 'Trio combo', extraDiscount: 5, badge: 'Recommended'},
  {count: 5, label: 'Five-pack', extraDiscount: 10, badge: 'Max savings'}
];

// Apply combo discounts to the local catalog price.
export function priceForQuantity(variant, quantity, eligibleQuantity = quantity) {
  const extra = variant.variantId ? (eligibleQuantity >= 5 ? 10 : eligibleQuantity >= 3 ? 5 : 0) : 0;
  const unitCents = Math.round(Math.round(variant.price * 100) * (100 - extra) / 100);
  return unitCents * quantity / 100;
}
