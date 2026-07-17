import { Product } from './types';

export const EXAMPLE_PRODUCTS: Product[] = [
  {
    id: 'choco-spread',
    brand: 'ChocoCream',
    name: 'Hazelnut Cocoa Spread',
    manufacturer: 'Confectionery Krafts Ltd.',
    category: 'Food',
    packageType: 'Glass Jar with Plastic Cap',
    overallTone: 'warm',
    imageUrl: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=400',
    ingredients: [
      {
        id: 'ing-sugar',
        name: 'Refined Sugar',
        purpose: 'Sweetener and Texture Bulking',
        plainExplanation: 'Standard white sugar processed from sugar cane or sugar beet. It gives the spread its sweet flavor and smooth, crystal-free feel.',
        scientificExplanation: 'Highly refined sucrose crystals. It provides quick-release carbohydrates and acts as a humectant, preserving freshness.',
        origin: 'natural',
        commonUses: ['Baking', 'Confectionery', 'Beverages', 'Preservatives'],
        healthConsiderations: 'High glycemic index. Excessive intake is linked to metabolic conditions, tooth decay, and insulin resistance.',
        potentialAllergies: [],
        environmentalImpact: 'Sugar cane farming requires high water usage and can lead to fertilizer runoffs that affect aquatic ecosystems.',
        interestingFact: 'Sugar represents over 50% of most traditional chocolate hazelnut spreads, making it the primary ingredient by weight.',
        materialRepresentation: {
          type: 'grain',
          color: 'bg-stone-100 border border-stone-200 shadow-sm',
          visualName: 'Sugar Crystals',
          count: 80
        }
      },
      {
        id: 'ing-palm-oil',
        name: 'Sustainably Sourced Palm Oil',
        purpose: 'Emulsifier and Smooth Spreadability',
        plainExplanation: 'A type of vegetable oil that stays semi-solid at room temperature, keeping the spread perfectly creamy without turning liquid or separated.',
        scientificExplanation: 'Edible plant oil derived from the mesocarp of the fruit of the oil palms (Elaeis guineensis). High in saturated fats.',
        origin: 'natural',
        commonUses: ['Margarine', 'Soaps', 'Biofuels', 'Baked goods'],
        healthConsiderations: 'Contains about 50% saturated fatty acids. Moderate intake is recommended for cardiovascular health.',
        potentialAllergies: [],
        environmentalImpact: 'Mass cultivation has historically caused tropical deforestation, though modern manufacturers increasingly opt for RSPO-certified sustainable sources.',
        interestingFact: 'Palm oil is naturally odorless and tasteless, which is why it can bind chocolate and hazelnut flavors without altering them.',
        materialRepresentation: {
          type: 'oil',
          color: 'bg-amber-100/70 border border-amber-300',
          visualName: 'Smooth Palm Lipids',
          count: 5
        }
      },
      {
        id: 'ing-hazelnuts',
        name: 'Whole Roasted Hazelnuts',
        purpose: 'Primary Flavoring and Nutrients',
        plainExplanation: 'Toasted hazelnuts ground down to a rich paste, providing the distinct nutty taste and a dose of natural healthy fats.',
        scientificExplanation: 'Corylus avellana seeds. Ground hazelnut meal contains rich monounsaturated fatty acids (oleic acid) and vitamin E.',
        origin: 'natural',
        commonUses: ['Pralines', 'Spreads', 'Nut butters', 'Liqueurs'],
        healthConsiderations: 'Excellent source of antioxidants, dietary fiber, and healthy monounsaturated fats.',
        potentialAllergies: ['Tree Nuts'],
        environmentalImpact: 'Hazelnut trees are relatively low-impact crops with high carbon sequestration rates, mostly grown in Mediterranean climates.',
        interestingFact: 'Hazelnuts are harvested by waiting for them to fall from the tree naturally rather than shaking the branches.',
        materialRepresentation: {
          type: 'solid-piece',
          color: 'bg-amber-800 border-2 border-amber-950 shadow-md',
          visualName: 'Whole Toasted Hazelnuts',
          count: 12
        }
      },
      {
        id: 'ing-cocoa',
        name: 'Alkalized Cocoa Powder',
        purpose: 'Deep Chocolate Color and Rich Flavor',
        plainExplanation: 'The dry powder left after pressing the cocoa butter out of roasted cacao beans. It gives the deep, satisfying chocolate taste.',
        scientificExplanation: 'The extracted solid from Theobroma cacao seeds, treated with an alkaline agent (Dutch process) to reduce natural acidity.',
        origin: 'natural',
        commonUses: ['Baking', 'Hot Chocolate', 'Fudge', 'Cosmetics'],
        healthConsiderations: 'Rich in polyphenols and flavonoids, which support blood flow and offer antioxidant benefits.',
        potentialAllergies: [],
        environmentalImpact: 'Requires careful environmental stewardship; modern trade routes emphasize fair wages and anti-deforestation standards in West Africa.',
        interestingFact: 'Cacao trees only grow in a narrow band 20 degrees north and south of the equator, requiring warm humid climates.',
        materialRepresentation: {
          type: 'powder',
          color: 'bg-amber-950 border border-amber-900',
          visualName: 'Alkalized Cocoa Beans',
          count: 50
        }
      },
      {
        id: 'ing-milk-powder',
        name: 'Skimmed Milk Powder',
        purpose: 'Creamy Mouthfeel and Flavor Balancer',
        plainExplanation: 'Dehydrated skimmed milk which dissolves perfectly, adding a mild milky sweetness and rounding off the cocoa bitterness.',
        scientificExplanation: 'Dehydrated non-fat dairy solids. Contains lactose, casein proteins, and essential dairy calcium.',
        origin: 'natural',
        commonUses: ['Infant formula', 'Confectionery', 'Reconstituted milk'],
        healthConsiderations: 'Contains lactose. Not suitable for lactose intolerant individuals or vegans.',
        potentialAllergies: ['Dairy / Lactose'],
        environmentalImpact: 'Dairy farming has a higher carbon footprint due to methane emissions from cattle, demanding efficient resource management.',
        interestingFact: 'Dehydrated milk powder lasts up to 10 times longer than fluid milk without needing refrigeration.',
        materialRepresentation: {
          type: 'powder',
          color: 'bg-amber-50 border border-stone-200',
          visualName: 'Fine Milk Solids',
          count: 35
        }
      }
    ],
    compositionLayers: [
      { name: 'Refined Sugar', percentage: 54, color: 'bg-stone-50 border-t border-stone-200/50', materialType: 'grain', description: 'Occupies more than half the volume, acting as the foundation of sweetness.' },
      { name: 'Sustainably Sourced Palm Oil', percentage: 20, color: 'bg-yellow-600/30 backdrop-blur-xs', materialType: 'oil', description: 'Viscous golden lipids that keep the chocolate perfectly spreadable.' },
      { name: 'Roasted Hazelnuts', percentage: 13, color: 'bg-amber-800/80', materialType: 'dense', description: 'Nutty foundation providing the iconic aromatic base.' },
      { name: 'Skimmed Milk Powder', percentage: 7, color: 'bg-orange-50/70', materialType: 'powder', description: 'Dairy solids giving the spread its smooth, milky transition.' },
      { name: 'Alkalized Cocoa Powder', percentage: 6, color: 'bg-amber-950', materialType: 'powder', description: 'Rich roasted cocoa solids that complete the chocolate experience.' }
    ],
    nutrition: {
      calories: 539,
      fat: '30.9g',
      saturatedFat: '10.6g',
      sodium: '42mg',
      carbohydrates: '57.5g',
      sugars: '56.3g',
      protein: '6.3g'
    }
  },
  {
    id: 'shampoo',
    brand: 'NaturaSoothe',
    name: 'Hydrating Botanical Shampoo',
    manufacturer: 'Ecoscience Labs Inc.',
    category: 'Haircare',
    packageType: 'Post-Consumer Recycled PCR Bottle',
    overallTone: 'minimal',
    imageUrl: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=400',
    ingredients: [
      {
        id: 'ing-sh-water',
        name: 'Purified Water',
        purpose: 'Solvent and Liquid Base',
        plainExplanation: 'Deionized, clean water that acts as the vehicle to dissolve and carry all cleaning and botanical elements.',
        scientificExplanation: 'Pure H2O, processed through reverse osmosis to remove heavy minerals and microbes that could destabilize the formula.',
        origin: 'natural',
        commonUses: ['Cosmetics solvent', 'Beverages', 'Hydration'],
        healthConsiderations: '100% safe, non-irritating, and essential for product fluid mechanics.',
        potentialAllergies: [],
        environmentalImpact: 'Highly abundant but requires sustainable water management in dry manufacturing zones.',
        interestingFact: 'Most shampoos consist of 70% to 80% water, which is necessary to keep the active surfactants fluid enough to spread.',
        materialRepresentation: {
          type: 'liquid',
          color: 'bg-blue-200/50 border border-blue-300 shadow-inner',
          visualName: 'Deionized Water',
          count: 1
        }
      },
      {
        id: 'ing-sh-coco',
        name: 'Cocamidopropyl Betaine',
        purpose: 'Gentle Cleansing Surfactant',
        plainExplanation: 'A mild detergent derived from coconut oil that helps water mix with oil and dirt so they can be easily rinsed away.',
        scientificExplanation: 'A synthetic amphoteric surfactant derived from coconut fatty acids and dimethylaminopropylamine. Creates thick, stable foam.',
        origin: 'derived',
        commonUses: ['Baby wash', 'Liquid hand soaps', 'Bubble baths'],
        healthConsiderations: 'Very mild on skin; sometimes a minor allergen in sensitive individuals due to trace production impurities.',
        potentialAllergies: ['Coconut derivatives'],
        environmentalImpact: 'Readily biodegradable in aquatic environments, presenting a lower risk than older petrochemical surfactants.',
        interestingFact: 'It helps create the rich lather we associate with cleanliness, though bubbles themselves do not actually clean the hair.',
        materialRepresentation: {
          type: 'gel',
          color: 'bg-blue-100 border border-blue-200',
          visualName: 'Coconut Surfactants',
          count: 15
        }
      },
      {
        id: 'ing-sh-aloe',
        name: 'Organic Aloe Vera Gel',
        purpose: 'Scalp Hydration and Soothing',
        plainExplanation: 'Pure leaf juice of the aloe plant, famous for calming skin, cooling burns, and maintaining scalp moisture.',
        scientificExplanation: 'Extracted gel from Aloe barbadensis leaf. Packed with mucopolysaccharides, amino acids, and skin-healing enzymes.',
        origin: 'natural',
        commonUses: ['Sunburn relief', 'Moisturizers', 'Beverage supplements'],
        healthConsiderations: 'Deeply soothing, highly anti-inflammatory, and hypoallergenic.',
        potentialAllergies: [],
        environmentalImpact: 'Aloe vera plants thrive in arid regions, requiring very little water, making them an eco-friendly botanical choice.',
        interestingFact: 'Ancient Egyptians called aloe the \"plant of immortality\" and used it as part of their elite beauty routines.',
        materialRepresentation: {
          type: 'solid-piece',
          color: 'bg-emerald-500/80 border border-emerald-700',
          visualName: 'Aloe Vera Extract',
          count: 10
        }
      },
      {
        id: 'ing-sh-argan',
        name: 'Cold-Pressed Argan Oil',
        purpose: 'Frizz Control and Hair Conditioning',
        plainExplanation: 'A rich Moroccan oil that coats hair strands to trap moisture, add high shine, and soften brittle hair fibers.',
        scientificExplanation: 'Argania spinosa kernel oil. Extremely rich in unsaturated oleic and linoleic fatty acids, as well as natural Vitamin E.',
        origin: 'natural',
        commonUses: ['Anti-aging serums', 'Nail treatments', 'Moroccan culinary oils'],
        healthConsiderations: 'Highly nourishing. Very low comedogenic score; excellent for skin barrier repair.',
        potentialAllergies: [],
        environmentalImpact: 'Argan forests are protected by UNESCO as biosphere reserves, supporting rural Berber community cooperatives.',
        interestingFact: 'It takes the fruit of one entire Argan tree (about 30kg) to produce just 1 liter of this precious oil.',
        materialRepresentation: {
          type: 'oil',
          color: 'bg-amber-400 border border-amber-600 shadow-xs',
          visualName: 'Moroccan Argan oil',
          count: 6
        }
      }
    ],
    compositionLayers: [
      { name: 'Purified Water', percentage: 78, color: 'bg-blue-400/20 border-b border-blue-200/30', materialType: 'liquid', description: 'The fluid base that carries the formulation and enables rinse-off.' },
      { name: 'Cocamidopropyl Betaine', percentage: 14, color: 'bg-slate-300/40 backdrop-blur-xs', materialType: 'oil', description: 'Mild coconut-derived cleansing suds that gently lift oil.' },
      { name: 'Organic Aloe Leaf Gel', percentage: 5, color: 'bg-emerald-500/20', materialType: 'liquid', description: 'Concentrated cooling botanical hydrosol that soothes the scalp.' },
      { name: 'Cold-Pressed Argan Lipids', percentage: 3, color: 'bg-amber-400/60', materialType: 'oil', description: 'Ultra-thin conditioning oil layer that seals and softens hair fibers.' }
    ]
  },
  {
    id: 'medicine-cold',
    brand: 'ZetaCold',
    name: 'Rapid Relief Cough & Pain Capsules',
    manufacturer: 'Zeta Pharms International',
    category: 'Medicine',
    packageType: 'Child-Resistant Foil Blister Pack',
    overallTone: 'technical',
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400',
    ingredients: [
      {
        id: 'ing-med-acet',
        name: 'Acetaminophen (Paracetamol)',
        purpose: 'Active Ingredient: Pain Reliever & Fever Reducer',
        plainExplanation: 'A highly common, safe medication used to target brain receptors, stopping the body from feeling pain and lowering running fevers.',
        scientificExplanation: 'N-(4-hydroxyphenyl)acetamide. An analgesic and antipyretic agent that acts primarily by inhibiting prostaglandin synthesis in the CNS.',
        origin: 'synthetic',
        commonUses: ['Over-the-counter pain relief', 'Cold remedies', 'Post-surgery pain'],
        healthConsiderations: 'Very safe at standard doses. However, exceeding 4,000mg in 24 hours can cause severe liver damage. Do not consume with alcohol.',
        potentialAllergies: [],
        environmentalImpact: 'Trace amounts of pharmaceuticals can enter sewage systems; modern waste processing seeks to filter active compounds before water release.',
        interestingFact: 'Acetaminophen was discovered in 1877 but was not widely marketed until the 1950s, when it became the primary alternative to aspirin.',
        materialRepresentation: {
          type: 'powder',
          color: 'bg-indigo-600 border border-indigo-700 shadow-sm',
          visualName: 'Acetaminophen Active Crystals',
          count: 50
        }
      },
      {
        id: 'ing-med-cellulose',
        name: 'Microcrystalline Cellulose',
        purpose: 'Inactive Binder and Flow Aid',
        plainExplanation: 'An odorless powder made from refined plant wood pulp. It acts as a spacer and binder, giving the pill its physical structure and helping it compress.',
        scientificExplanation: 'Purified, partially depolymerized cellulose. Chemically inert and highly compressible fiber.',
        origin: 'derived',
        commonUses: ['Food thickeners', 'Dietary fibers', 'Tableting excipients'],
        healthConsiderations: 'Completely safe and non-toxic. Passes through the human digestive system entirely undigested as dietary fiber.',
        potentialAllergies: [],
        environmentalImpact: 'Sourced from renewable softwoods, exhibiting exceptionally low ecological footprint.',
        interestingFact: 'Though it sounds highly chemical, microcrystalline cellulose is structurally identical to the natural dietary fiber found in celery!',
        materialRepresentation: {
          type: 'grain',
          color: 'bg-slate-100 border border-slate-200',
          visualName: 'Cellulose Binder Grains',
          count: 60
        }
      },
      {
        id: 'ing-med-stearate',
        name: 'Magnesium Stearate',
        purpose: 'Inactive Lubricant',
        plainExplanation: 'A fine, slippery white salt that prevents ingredients from sticking to factory machinery during the high-speed encapsulation process.',
        scientificExplanation: 'A magnesium salt of stearic acid (an 18-carbon saturated fatty acid). Serves as a pharmaceutical glidant.',
        origin: 'derived',
        commonUses: ['Cosmetics powders', 'Confectionery release agents', 'Supplement capsules'],
        healthConsiderations: 'Safe in standard dietary amounts. Exerts no therapeutic effect on the body.',
        potentialAllergies: [],
        environmentalImpact: 'Typically derived from vegetable oils like palm or coconut oil, requiring sustainable oil sourcing.',
        interestingFact: 'Magnesium stearate acts as a physical barrier, ensuring every capsule releases at an identical, highly predictable rate once swallowed.',
        materialRepresentation: {
          type: 'powder',
          color: 'bg-stone-50 border border-stone-200',
          visualName: 'Stearate Lubricant',
          count: 20
        }
      }
    ],
    compositionLayers: [
      { name: 'Acetaminophen (Active)', percentage: 70, color: 'bg-indigo-600/90 text-white', materialType: 'powder', description: 'The chemical compound responsible for relieving headaches, pains, and fevers.' },
      { name: 'Microcrystalline Cellulose (Inactive)', percentage: 25, color: 'bg-slate-200/70', materialType: 'grain', description: 'Plant-derived structural fiber that encapsulates and protects the active dosage.' },
      { name: 'Magnesium Stearate (Inactive)', percentage: 5, color: 'bg-stone-300', materialType: 'powder', description: 'Slippery chemical glidant that ensures uniform capsule filling.' }
    ],
    medicineDetails: {
      activeIngredients: [
        { name: 'Acetaminophen', dosage: '500 mg per capsule', purpose: 'Analgesic (Pain Reliever) and Antipyretic (Fever Reducer)' }
      ],
      inactiveIngredients: ['Microcrystalline Cellulose', 'Magnesium Stearate', 'Gelatin Capsule Shell'],
      purpose: 'Temporarily relieves minor aches, pains, headaches, sore throat, and reduces fever.',
      dosageInstructions: 'Adults and children 12 years and over: Take 1 or 2 capsules every 4 to 6 hours as needed. Do not exceed 8 capsules in 24 hours.',
      warnings: [
        'Liver Warning: This product contains acetaminophen. Severe liver damage may occur if you take more than 4,000 mg in 24 hours, with other drugs containing acetaminophen, or with 3 or more alcoholic drinks daily.',
        'Sore throat warning: If sore throat is severe or persists for more than 2 days, consult a physician promptly.'
      ],
      sideEffects: [
        'Nausea, stomach pain, or loss of appetite',
        'Rare: Skin rash, itching, or swelling of the face, tongue, or throat (seek immediate emergency medical care).'
      ],
      drugInteractions: [
        'Do not use with other drugs containing acetaminophen to avoid accidental overdose.',
        'Warfarin (blood thinner): Consult a doctor before combining, as acetaminophen can amplify bleeding risks.'
      ],
      storageRecommendations: 'Store at 20-25°C (68-77°F). Protect from excessive moisture, direct sunlight, and heat. Keep out of reach of children.'
    }
  },
  {
    id: 'supp-vitamin',
    brand: 'VitaLife',
    name: 'Zinc & Vitamin C Immune Support',
    manufacturer: 'Organic Life Sciences Co.',
    category: 'Supplements',
    packageType: 'Amber Glass Bottle with Screw Cap',
    overallTone: 'playful',
    imageUrl: 'https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&q=80&w=400',
    ingredients: [
      {
        id: 'ing-vit-c',
        name: 'Ascorbic Acid (Vitamin C)',
        purpose: 'Active Nutrient: Immune Defense',
        plainExplanation: 'A highly essential vitamin that supports immune cell functions and acts as a powerful antioxidant to clean up cellular waste.',
        scientificExplanation: 'L-ascorbic acid. A water-soluble vitamin and cofactor in numerous enzymatic reactions, notably collagen synthesis.',
        origin: 'natural',
        commonUses: ['Immune dietary supplements', 'Food preservative', 'Skincare antioxidant'],
        healthConsiderations: 'Excellent safety profile. Excess amounts are water-soluble and easily flushed out by kidneys; high doses can cause mild digestive upset.',
        potentialAllergies: [],
        environmentalImpact: 'Synthesized or extracted with low ecological footprint; fully biodegradable.',
        interestingFact: 'Unlike humans, most animals can synthesize their own Vitamin C from glucose. We lost this evolutionary ability millions of years ago!',
        materialRepresentation: {
          type: 'powder',
          color: 'bg-orange-500 border border-orange-600 shadow-xs',
          visualName: 'Vitamin C Crystals',
          count: 50
        }
      },
      {
        id: 'ing-zinc',
        name: 'Zinc Citrate',
        purpose: 'Active Mineral: Cellular Function & Metabolism',
        plainExplanation: 'An essential trace mineral that helps our immune cells communicate, supports wound healing, and aids DNA synthesis.',
        scientificExplanation: 'A zinc salt of citric acid. Zinc acts as a catalytic and structural component of over 300 metalloenzymes.',
        origin: 'natural',
        commonUses: ['Cold lozenges', 'Toothpaste', 'Animal feed fortification'],
        healthConsiderations: 'Vital for growth and immunity, but excessive long-term intake can interfere with copper absorption.',
        potentialAllergies: [],
        environmentalImpact: 'Extracted from safe zinc mineral ore; processed with standard ecological filters.',
        interestingFact: 'Zinc is highly concentrated in brain cells, where it plays a critical role in memory formation and general cognitive performance.',
        materialRepresentation: {
          type: 'grain',
          color: 'bg-yellow-100 border border-yellow-200',
          visualName: 'Zinc Citrate Minerals',
          count: 30
        }
      }
    ],
    compositionLayers: [
      { name: 'Ascorbic Acid (Vitamin C)', percentage: 85, color: 'bg-orange-500/80', materialType: 'powder', description: 'Provides the high-dose antioxidant shield.' },
      { name: 'Zinc Citrate (Mineral)', percentage: 15, color: 'bg-yellow-200', materialType: 'grain', description: 'Essential mineral catalyst supporting cellular response.' }
    ]
  },
  {
    id: 'skincare-lotion',
    brand: 'AuraSoma',
    name: 'Hydrating Ceramide Barrier Cream',
    manufacturer: 'SkinCraft Bio-Labs',
    category: 'Skincare',
    packageType: 'Airless Pump Bottle',
    overallTone: 'minimal',
    imageUrl: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&q=80&w=400',
    ingredients: [
      {
        id: 'ing-sk-water',
        name: 'Purified Water',
        purpose: 'Solvent & Emulsion Base',
        plainExplanation: 'The pure, mineral-free water that hydrates skin and serves as the carrier for skin barrier lipids.',
        scientificExplanation: 'Deionized H2O, highly filtered to prevent trace heavy metals from triggering skin oxidation.',
        origin: 'natural',
        commonUses: ['Cosmetic bases', 'Dermatological solutions'],
        healthConsiderations: 'Highly safe and essential for hydration.',
        potentialAllergies: [],
        environmentalImpact: 'Clean, standard ecological processing.',
        interestingFact: 'Skin cells need water to maintain their flexible arrangement; without it, the skin barrier becomes dry and easily irritated.',
        materialRepresentation: {
          type: 'liquid',
          color: 'bg-blue-100/40 border border-blue-200',
          visualName: 'Purified Hydrosol',
          count: 1
        }
      },
      {
        id: 'ing-sk-ceramides',
        name: 'Ceramide NP',
        purpose: 'Skin Barrier Repair & Moisture Lock',
        plainExplanation: 'Identical to the natural lipids found in our skin. It glues skin cells together to prevent moisture from evaporating.',
        scientificExplanation: 'A pure phytosphingosine-based lipid compound. Essential for maintaining the stratum corneum structure.',
        origin: 'derived',
        commonUses: ['Eczema creams', 'Anti-aging skincare', 'Barrier healing ointments'],
        healthConsiderations: 'Outstanding compatibility with skin; virtually zero risk of allergy. Excellent for dry or sensitive skin.',
        potentialAllergies: [],
        environmentalImpact: 'Produced via green bio-fermentation of plant yeasts, keeping the ecological footprint minimal.',
        interestingFact: 'Ceramides make up over 50% of our natural skin composition, acting like the "mortar" between our skin cell "bricks"!',
        materialRepresentation: {
          type: 'gel',
          color: 'bg-stone-50 border border-stone-300 shadow-xs',
          visualName: 'Ceramide Lipids',
          count: 15
        }
      },
      {
        id: 'ing-sk-glycerin',
        name: 'Vegetable Glycerin',
        purpose: 'Humectant (Water-Attracting Moisturizer)',
        plainExplanation: 'A natural, clear syrup derived from plant oils that acts like a sponge, pulling water from the air deep into your skin cells.',
        scientificExplanation: 'Glycerol. A trivalent alcohol that forms hydrogen bonds with water molecules, holding them in the upper skin layers.',
        origin: 'natural',
        commonUses: ['Food sweeteners', 'Medical syrups', 'Hydrating soaps'],
        healthConsiderations: 'Highly compatible, non-comedogenic, and deeply hydrating.',
        potentialAllergies: [],
        environmentalImpact: 'Derived from renewable coconut or soy oils, exhibiting great environmental sustainability.',
        interestingFact: 'If you apply pure glycerin to dry skin, it is so powerful at pulling water that it can actually draw moisture from deeper skin tissues to hydrate the surface!',
        materialRepresentation: {
          type: 'liquid',
          color: 'bg-amber-100/40 border border-amber-200',
          visualName: 'Viscous Glycerin',
          count: 8
        }
      }
    ],
    compositionLayers: [
      { name: 'Purified Water', percentage: 70, color: 'bg-blue-300/10 border-b border-stone-200/25', materialType: 'liquid', description: 'Light hydration base that cools and penetrates skin.' },
      { name: 'Vegetable Glycerin', percentage: 20, color: 'bg-amber-100/30 backdrop-blur-xs', materialType: 'liquid', description: 'Viscous clear sponge that continuously anchors surface moisture.' },
      { name: 'Ceramide NP', percentage: 10, color: 'bg-stone-100/90 shadow-inner', materialType: 'dense', description: 'Crucial lipid mortar that seals skin hydration and stops evaporation.' }
    ]
  }
];
