import { Product, Review, BeforeAfterItem, Article, QuizQuestion, ProductRange, ProductCategory } from '../types';

// Images paths generated or curated
import productOilImg from '../assets/images/product_oil_bottle_1784742064191.jpg';
import productMaskImg from '../assets/images/product_mask_jar_1784742079379.jpg';
import beforeAfterImg1 from '../assets/images/before_after_hair_1784742092514.jpg';
import hommeBeardImg from '../assets/images/homme_beard_oil_1784743202504.jpg';
import bebeShampooImg from '../assets/images/bebe_shampoo_1784743215734.jpg';
import satinBonnetImg from '../assets/images/satin_bonnet_1784743228543.jpg';
import giftBoxImg from '../assets/images/gift_box_set_1784743241563.jpg';

export const PRODUCTS: Product[] = [
  // --- GAMME FEMME ---
  {
    id: 'alba-001',
    name: "L'Élixir Précieux - Huile Capillaire Régénérante",
    category: "Huiles capillaires",
    categorySlug: "huiles",
    targetGamme: "femme",
    priceFcfa: 22500,
    priceEur: 34.90,
    originalPriceFcfa: 27500,
    description: "Huile de soin concentrée aux 7 huiles rares pour nourrir, sceller l'hydratation et apporter une brillance miroir instantanée.",
    longDescription: "Un bain de nutrition divine pour vos cheveux. L'Élixir Précieux d'ALBA HAIR combine les vertus de l'huile d'Argan, de Ricin, de Jojoba, de Macadamia et de Graines de Figue de Barbarie. Sa formule légère pénètre la fibre sans alourdir, dompte les frisottis et restaure l'éclat des cheveux secs ou fragilisés.",
    rating: 4.9,
    reviewsCount: 142,
    image: productOilImg,
    benefits: [
      "Brillance miroir et douceur extrême",
      "Scelle l'hydratation sans effet gras",
      "Favorise la repousse et fortifie les pointes",
      "Protection thermique jusqu'à 200°C"
    ],
    ingredients: [
      "Huile d'Argan Bio",
      "Huile de Ricin Noire",
      "Huile de Figue de Barbarie",
      "Vitamine E Naturelle",
      "Essence d'Amande Douce"
    ],
    usage: "Appliquer 3 à 5 gouttes sur cheveux humides ou secs. En bain d'huile pré-poo, laisser poser 30 minutes sous un bonnet chauffant avant le shampoing.",
    isBestseller: true,
    isNew: false,
    volume: "100 ml",
    stock: 25
  },
  {
    id: 'alba-002',
    name: "Le Masque Sublime - Soin Intense Réparateur",
    category: "Masques cheveux",
    categorySlug: "masques",
    targetGamme: "femme",
    priceFcfa: 25000,
    priceEur: 39.90,
    originalPriceFcfa: 31000,
    description: "Masque crème ultra-riche au beurre de karité bio et protéines de soie pour réparer les cheveux très secs, bouclés ou cassants.",
    longDescription: "Le Masque Sublime pénètre au cœur du cortex capillaire pour reconstruire les ponts kératiniques rompus. Sa texture onctueuse au parfum envoûtant de fleur de tiaré démêle instantanément, prévient la casse et redonne du ressort aux boucles et cheveux crépus.",
    rating: 5.0,
    reviewsCount: 98,
    image: productMaskImg,
    benefits: [
      "Démêlage facile sans douleur",
      "Réparation intense des pointes fourchues",
      "Restaure l'élasticité et la souplesse",
      "98.5% d'ingrédients d'origine naturelle"
    ],
    ingredients: [
      "Beurre de Karité Brut",
      "Protéines de Soie Hydrolysées",
      "Aloe Vera Pur",
      "Huile d'Avocat",
      "Pro-Vitamine B5"
    ],
    usage: "Après le shampoing, appliquer généreusement des longueurs aux pointes. Laisser poser 15 à 30 minutes puis rincer abondamment à l'eau tiède.",
    isBestseller: true,
    isNew: false,
    volume: "250 ml",
    stock: 18
  },
  {
    id: 'alba-003',
    name: "Nectar Lavant - Shampoing Doux Hydratant",
    category: "Shampoings",
    categorySlug: "shampoings",
    targetGamme: "femme",
    priceFcfa: 16000,
    priceEur: 24.90,
    description: "Shampoing sans sulfates ni parabènes qui nettoie le cuir chevelu en douceur sans décaper le sébum naturel.",
    longDescription: "Spécialement formulé pour les cuirs chevelus sensibles et les cheveux ayant besoin d'hydratation quotidienne. Le Nectar Lavant crée une mousse généreuse et veloutée grâce à ses tensioactifs doux issus de la noix de coco.",
    rating: 4.8,
    reviewsCount: 84,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "100% Sans sulfates, sans silicone, sans parabène",
      "Respecte le pH naturel du cuir chevelu",
      "Apporte du volume léger et de la fraîcheur",
      "Convient aux cheveux colorés et lissés"
    ],
    ingredients: [
      "Extrait de Camomille",
      "Gel d'Aloe Vera Bio",
      "Glycérine Végétale",
      "Huile essentielle de Lavande"
    ],
    usage: "Masser délicatement sur cuir chevelu mouillé pendant 2 minutes pour stimuler la circulation, puis rincer.",
    isBestseller: false,
    isNew: true,
    volume: "250 ml",
    stock: 40
  },
  {
    id: 'alba-004',
    name: "Sérum Fortifiant Anti-Chute & Repousse",
    category: "Sérums",
    categorySlug: "serums",
    targetGamme: "femme",
    priceFcfa: 29000,
    priceEur: 44.90,
    originalPriceFcfa: 34000,
    description: "Sérum concentré à la caféine végétale et au romarin pour freiner la chute, stimuler les bulbes et densifier la chevelure.",
    longDescription: "Une formule ciblée haute performance qui réactive la pousse des cheveux. Riche en hydrolat de romarin à cinéole et complexe peptidique, ce sérum réveille les follicules pileux en dormance.",
    rating: 4.9,
    reviewsCount: 115,
    image: "https://images.unsplash.com/photo-1608248597262-838236700943?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "Réduit visiblement la chute de cheveux dès 3 semaines",
      "Booste la repousse au niveau des tempes et de la raie",
      "Texture sérum non grasse et séchage rapide",
      "Pipette compte-gouttes haute précision"
    ],
    ingredients: [
      "Extrait de Romarin Bio",
      "Caféine Végétale",
      "Biotine (Vitamine B7)",
      "Peptides de Cuivre",
      "Hydrolat de Menthe Poivrée"
    ],
    usage: "Appliquer quelques gouttes chaque soir directement sur le cuir chevelu sec ou humide. Masser délicatement avec le bout des doigts. Ne pas rincer.",
    isBestseller: true,
    isNew: false,
    volume: "50 ml",
    stock: 12
  },
  {
    id: 'alba-005',
    name: "Le Beurre Fondant - Soin Cheveux Naturels",
    category: "Produits pour cheveux naturels",
    categorySlug: "cheveux-naturels",
    targetGamme: "femme",
    priceFcfa: 19500,
    priceEur: 29.90,
    description: "Soin sans rincer (leave-in) nourrissant et scellant pour définir les boucles, tresses et vanilles sans résidus blancs.",
    longDescription: "Développé pour sublimer la texture naturelle des cheveux frisés, crépus et bouclés. Le Beurre Fondant associe la richesse du mango butter et l'huile de nigelle pour protéger la fibre des agressions extérieures.",
    rating: 4.9,
    reviewsCount: 76,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "Définition parfaite des boucles sans effet carton",
      "Hydratation longue durée (jusqu'à 72h)",
      "Anti-shrinkage léger et souplesse",
      "Parfum gourmand à la vanille bourbon"
    ],
    ingredients: [
      "Beurre de Mangue",
      "Huile de Nigelle d'Égypte",
      "Huile de Coton",
      "Gomme d'Acacia Végétale"
    ],
    usage: "Répartir une noisette sur sections de cheveux humides avant de réaliser vos coiffures protectrices ou votre wash & go.",
    isBestseller: false,
    isNew: true,
    volume: "200 ml",
    stock: 30
  },
  {
    id: 'alba-006',
    name: "Sérum Lissant Pointes & Anti-Casse",
    category: "Cheveux secs & abîmés",
    categorySlug: "anti-chute",
    targetGamme: "femme",
    priceFcfa: 21000,
    priceEur: 32.90,
    description: "Soin ciblé anti-fourches qui scelle les cuticules abîmées et protège contre les frottements et la cassure.",
    longDescription: "Un bouclier protecteur pour préserver vos longueurs. Grâce à ses phytokératines lissantes, ce sérum colmate les écailles du cheveu et redonne un aspect lisse et soyeux dès la première application.",
    rating: 4.7,
    reviewsCount: 63,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "Diminue la casse au brossage de 85%",
      "Effet anti-frisottis résistant à l'humidité",
      "Toucher velours non poisseux",
      "Format flacon pompe élégant"
    ],
    ingredients: [
      "Phytokératine de Blé",
      "Squalane Végétal",
      "Huile de Pépins de Raisin",
      "Vitamine C Stabilisée"
    ],
    usage: "Chauffer 2 pressions dans les paumes et lisser sur les pointes sèches ou humides quotidiennement.",
    isBestseller: false,
    isNew: false,
    volume: "50 ml",
    stock: 22
  },

  // --- GAMME HOMME ---
  {
    id: 'alba-h01',
    name: "Élixir du Barbu - Huile à Barbe Prestige",
    category: "Soins de barbe & Pousse",
    categorySlug: "homme-barbe",
    targetGamme: "homme",
    priceFcfa: 18000,
    priceEur: 27.90,
    originalPriceFcfa: 22000,
    description: "Huile nourrissante et adoucissante pour barbe et moustache. Adoucit le poil, hydrate la peau et stimule la pousse homogène.",
    longDescription: "Formulée exclusivement pour les exigences de la barbe masculine. L'Élixir du Barbu associe l'huile de jojoba, le ricin fortifiant et des extraits de cèdre et bois de santal pour une barbe douce, gainée et subtilement parfumée.",
    rating: 4.9,
    reviewsCount: 52,
    image: hommeBeardImg,
    benefits: [
      "Adoucit les poils drus dès la première application",
      "Élimine les démangeaisons et pellicules de barbe",
      "Stimule les follicules pour combler les zones meublées",
      "Senteur boisée bois de cèdre et cuir noble"
    ],
    ingredients: [
      "Huile de Ricin d'Haïti",
      "Huile de Jojoba Vierge",
      "Huile de Cèdre de l'Atlas",
      "Huile de Graine de Sésame Bio"
    ],
    usage: "Déposer 3 à 6 gouttes dans le creux des mains, chauffer puis masser la barbe et la peau du visage sous-jacente.",
    isBestseller: true,
    isNew: true,
    volume: "50 ml",
    stock: 15
  },
  {
    id: 'alba-h02',
    name: "Baume Sculptant & Nourrissant Barbe ALBA MEN",
    category: "Baumes à barbe & Cheveux",
    categorySlug: "homme-cheveux",
    targetGamme: "homme",
    priceFcfa: 15000,
    priceEur: 22.90,
    description: "Baume coiffant au beurre de karité et cire d'abeille pour discipliner, hydrater et sculpter les barbes et cheveux courts.",
    longDescription: "Un soin polyvalent 2-en-1 pour l'homme moderne. Il discipline les poils rebelles sans effet poisseux tout en maintenant l'hydratation tout au long de la journée.",
    rating: 4.8,
    reviewsCount: 38,
    image: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "Fixation naturelle sans résidu",
      "Barbe visiblement plus dense et soignée",
      "Protection contre la pollution urbaine"
    ],
    ingredients: [
      "Beurre de Karité Bio",
      "Cire d'Abeille Naturelle",
      "Huile d'Argan",
      "Huile essentielle de Menthe Poivrée"
    ],
    usage: "Prendre une petite noisette de baume, chauffer entre les paumes et appliquer uniformément sur la barbe du haut vers le bas.",
    isBestseller: false,
    isNew: false,
    volume: "60 ml",
    stock: 20
  },

  // --- GAMME BÉBÉ ---
  {
    id: 'alba-b01',
    name: "Caresse Douceur - Shampoing Bébé Hypoallergénique",
    category: "Shampooing doux bébé",
    categorySlug: "bebe-doux",
    targetGamme: "bebe",
    priceFcfa: 12500,
    priceEur: 18.90,
    description: "Formule ultra-douce sans larmes enrichie à l'hydrolat de camomille pour les cheveux et cuirs chevelus délicats des bébés.",
    longDescription: "Formulé sous contrôle pédiatrique pour respecter la peau sensible des tout-petits dès la naissance. Il nettoie en douceur, évite les croûtes de lait et laisse les cheveux soyeux et faciles à coiffer.",
    rating: 5.0,
    reviewsCount: 44,
    image: bebeShampooImg,
    benefits: [
      "Ne pique pas les yeux (Formule sans larmes)",
      "Prévient et apaise les croûtes de lait",
      "100% Ingrédients bio certifiés",
      "Sans aucun parfum synthétique ni allergène"
    ],
    ingredients: [
      "Hydrolat de Camomille Bio",
      "Extrait d'Avoine Colloïdale",
      "Aloe Vera Bio",
      "Huile de Calendula Apaisante"
    ],
    usage: "Appliquer une noisette sur cheveux mouillés, masser doucement le cuir chevelu du bébé puis rincer à l'eau tiède.",
    isBestseller: true,
    isNew: true,
    volume: "200 ml",
    stock: 28
  },
  {
    id: 'alba-b02',
    name: "Huile Botanique Douceur Apaisante Bébé",
    category: "Huiles naturelles bébé",
    categorySlug: "bebe-doux",
    targetGamme: "bebe",
    priceFcfa: 14000,
    priceEur: 21.00,
    description: "Huile de massage fine au calendula et à l'amande douce pour hydrater le cuir chevelu et le corps des nourrissons.",
    longDescription: "Un véritable cocon de douceur pour le cuir chevelu et la peau de bébé. Aide à éliminer délicatement les croûtes de lait lors du brossage tout en nourrissant le cheveu naissant.",
    rating: 4.9,
    reviewsCount: 29,
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "Assouplit et décolle les croûtes de lait sans irriter",
      "Convient aux peaux très sèches ou réactives",
      "Certifié testé dermatologiquement"
    ],
    ingredients: [
      "Huile d'Amande Douce Vierge",
      "Extrait de Macerat de Calendula",
      "Huile de Tournesol Bio"
    ],
    usage: "Appliquer 2 gouttes sur le cuir chevelu 15 min avant le bain ou en massage doux après le bain.",
    isBestseller: false,
    isNew: false,
    volume: "100 ml",
    stock: 25
  },

  // --- GAMME ACCESSOIRES BEAUTÉ ---
  {
    id: 'alba-a01',
    name: "Duo Nuit Satin Premium & Peigne Bois Précieux",
    category: "Bonnets satin & Peignes",
    categorySlug: "accessoires-coiffure",
    targetGamme: "accessoires",
    priceFcfa: 15000,
    priceEur: 22.90,
    originalPriceFcfa: 18000,
    description: "Bonnet réversible en satin de soie double couche + Peigne à dents larges en bois de neem pour préserver l'hydratation nocturne.",
    longDescription: "Indispensable pour préserver vos coiffures et éviter la casse pendant votre sommeil. Le bonnet en satin protège la fibre des frottements avec l'oreiller, tandis que le peigne en bois antistatique démêle sans casser le cheveu.",
    rating: 4.9,
    reviewsCount: 87,
    image: satinBonnetImg,
    benefits: [
      "Évite la casse et les démangeaisons nocturnes",
      "Maintient les boucles et tresses intactes au réveil",
      "Bois de neem antistatique stimulant le cuir chevelu"
    ],
    ingredients: [
      "100% Satin de Soie Haute Qualité",
      "Bois de Neem Naturel Sculpté"
    ],
    usage: "Coiffer délicatement avec le peigne en bois puis enfiler le bonnet satin avant le coucher.",
    isBestseller: true,
    isNew: false,
    volume: "2 pièces",
    stock: 50
  },

  // --- PACKS & COFFRETS CADEAUX ---
  {
    id: 'alba-p01',
    name: "Petite Gamme Découverte - Mini Rituels Capillaires",
    category: "Petites gammes découverte",
    categorySlug: "coffrets-decouverte",
    targetGamme: "decouverte",
    priceFcfa: 19000,
    priceEur: 29.00,
    description: "Format voyage / découverte avec 3 essentiels : Mini Élixir (30ml) + Mini Masque (50ml) + Mini Shampoing (50ml).",
    longDescription: "Le coffret parfait pour tester l'efficacité de la maison ALBA HAIR avant d'adopter les grands formats, ou pour emporter votre routine de luxe en voyage.",
    rating: 4.9,
    reviewsCount: 110,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "Format compact autorisé en bagage cabine",
      "Permet d'évaluer la tolérance sur 3 semaines",
      "Livré dans une trousse velours dorée offerte"
    ],
    ingredients: [
      "Huile d'Argan",
      "Beurre de Karité",
      "Protéines de Soie",
      "Aloe Vera"
    ],
    usage: "Suivre le rituel en 3 étapes : Shampoing, Masque puis quelques gouttes d'Élixir.",
    isBestseller: true,
    isNew: true,
    volume: "3 x formats mini",
    stock: 35
  },
  {
    id: 'alba-p02',
    name: "Pack Économique - Duo Pousse & Anti-Chute",
    category: "Packs économiques",
    categorySlug: "coffrets-decouverte",
    targetGamme: "packs",
    priceFcfa: 45000,
    priceEur: 69.00,
    originalPriceFcfa: 58000,
    description: "Le duo le plus puissant : Sérum Fortifiant Anti-Chute (50ml) + L'Élixir Précieux (100ml) avec une remise de -20%.",
    longDescription: "Combinez l'action stimulante du Sérum au romarin à la racine et l'action scellante de l'Élixir sur vos longueurs pour doubler la vitesse de repousse.",
    rating: 5.0,
    reviewsCount: 94,
    image: "https://images.unsplash.com/photo-1608248597262-838236700943?auto=format&fit=crop&q=80&w=800",
    benefits: [
      "Économie immédiate de 13 000 FCFA sur le duo",
      "Résultats accélérés sur la densité et la longueur",
      "Livraison offerte"
    ],
    ingredients: [
      "Caféine Végétale",
      "Romarin",
      "Huile de Ricin",
      "Huile d'Argan"
    ],
    usage: "Sérum le soir en racine, Élixir le matin sur les longueurs.",
    isBestseller: true,
    isNew: false,
    volume: "Grand Duo 150ml total",
    stock: 20
  },
  {
    id: 'alba-p03',
    name: "Coffret Cadeau Prestige Royal ALBA HAIR",
    category: "Coffrets cadeaux premium",
    categorySlug: "coffrets-decouverte",
    targetGamme: "coffrets",
    priceFcfa: 65000,
    priceEur: 99.00,
    originalPriceFcfa: 80000,
    description: "Le coffret d'exception ultime contenant la gamme complète ALBA HAIR + Bonnet satin + Boîte rigide dorée cadeau.",
    longDescription: "Offrez l'excellence du soin capillaire naturel. Présenté dans un coffret rigide floqué d'or avec fermeture magnétique, il contient le Shampoing, le Masque, l'Élixir, le Sérum et l'accessoire Satin.",
    rating: 5.0,
    reviewsCount: 68,
    image: giftBoxImg,
    benefits: [
      "La routine complète à prix privilège",
      "Présentation cadeau luxueuse prête à offrir",
      "Ruban de soie rouge et carte de vœux personnalisée"
    ],
    ingredients: [
      "Tous les ingrédients botaniques de la gamme ALBA HAIR"
    ],
    usage: "Suivre le guide de rituel inclus dans la boîte.",
    isBestseller: true,
    isNew: true,
    volume: "Coffret Complet 5 pièces",
    stock: 10
  }
];

export const GAMME_RANGES: { id: ProductRange; name: string; description: string; iconName: string }[] = [
  { id: 'all', name: 'Toutes les collections', description: 'Découvrez l’intégralité de la maison ALBA HAIR', iconName: 'Sparkles' },
  { id: 'femme', name: 'Gamme Femme', description: 'Huiles, masques, sérums & soins cheveux bouclés à crépus', iconName: 'Heart' },
  { id: 'homme', name: 'Gamme Homme', description: 'Soins de barbe, huiles stimulantes & produits homme', iconName: 'UserCheck' },
  { id: 'bebe', name: 'Gamme Bébé', description: 'Shampoings doux, huiles apaisantes & peaux sensibles', iconName: 'Smile' },
  { id: 'accessoires', name: 'Accessoires Beauté', description: 'Bonnets satin, peignes bois, brosses & serviettes', iconName: 'Crown' },
  { id: 'decouverte', name: 'Petites Gammes Découverte', description: 'Petits formats d’essai pour tester les rituels', iconName: 'Gift' },
  { id: 'packs', name: 'Packs Économiques', description: 'Combinaisons gagnantes avec réductions exclusives', iconName: 'Tag' },
  { id: 'coffrets', name: 'Coffrets Cadeaux Premium', description: 'Écrins de luxe à offrir ou s’offrir', iconName: 'Package' },
];

export const CATEGORIES = [
  { id: 'all', name: 'Tous les soins', slug: 'all' as const, count: 12 },
  { id: 'huiles', name: 'Huiles capillaires', slug: 'huiles' as const, count: 2 },
  { id: 'masques', name: 'Masques & Soins', slug: 'masques' as const, count: 1 },
  { id: 'shampoings', name: 'Shampoings doux', slug: 'shampoings' as const, count: 2 },
  { id: 'serums', name: 'Sérums Anti-Chute', slug: 'serums' as const, count: 2 },
  { id: 'cheveux-naturels', name: 'Cheveux naturels', slug: 'cheveux-naturels' as const, count: 1 },
  { id: 'homme-barbe', name: 'Soins Barbe Homme', slug: 'homme-barbe' as const, count: 2 },
  { id: 'bebe-doux', name: 'Gammes Bébé', slug: 'bebe-doux' as const, count: 2 },
  { id: 'accessoires-coiffure', name: 'Accessoires Satin', slug: 'accessoires-coiffure' as const, count: 1 },
  { id: 'coffrets-decouverte', name: 'Packs & Coffrets', slug: 'coffrets-decouverte' as const, count: 3 },
];

export const BEFORE_AFTER_STORIES: BeforeAfterItem[] = [
  {
    id: 'ba-01',
    title: "Transformation Cheveux Bouts Secs à Brillance Miroir",
    description: "Après 4 semaines de routine combinant l'Élixir Précieux et le Masque Sublime, les longueurs ont retrouvé leur élasticité et leur éclat naturel.",
    duration: "4 semaines de routine",
    beforeImg: beforeAfterImg1,
    afterImg: beforeAfterImg1,
    customerName: "Sarah M.",
    hairType: "Cheveux Ondulés Type 2B / Déshydratés",
    usedProducts: ["L'Élixir Précieux", "Le Masque Sublime"]
  },
  {
    id: 'ba-02',
    title: "Repousse des Tempis & Densité Capillaire",
    description: "L'application quotidienne du Sérum Fortifiant Anti-Chute a permis de combler les zones clairsemées au niveau de la ligne de front.",
    duration: "6 semaines d'utilisation",
    beforeImg: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    customerName: "Amina K.",
    hairType: "Cheveux Frisés Type 3C / Anti-Chute",
    usedProducts: ["Sérum Fortifiant Anti-Chute", "Nectar Lavant"]
  },
  {
    id: 'ba-03',
    title: "Définition & Hydratation Cheveux Crépus",
    description: "Passage de boucles déshydratées et cassantes à des boucles rebondies, nourries et parfaitement définies sans aucun résidu.",
    duration: "3 semaines",
    beforeImg: "https://images.unsplash.com/photo-1584297091622-af8943f9a76d?auto=format&fit=crop&q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1584297091622-af8943f9a76d?auto=format&fit=crop&q=80&w=800",
    customerName: "Fatou D.",
    hairType: "Cheveux Crépus Type 4B",
    usedProducts: ["Le Beurre Fondant", "Le Masque Sublime"]
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: "Élodie Vernet",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    comment: "L'Élixir Précieux est tout simplement magique ! Mes cheveux étaient brûlés par les lissages à répétition. En seulement 2 semaines d'utilisation, mes pointes sont transformées, douces comme de la soie.",
    verified: true,
    date: "Il y a 3 jours",
    hairType: "Cheveux lissés & fragilisés",
    productName: "L'Élixir Précieux"
  },
  {
    id: 'rev-2',
    author: "Mariam Traoré",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    comment: "Enfin une marque qui comprend les besoins des cheveux crépus et bouclés ! Le Beurre Fondant et le Masque Sublime sont mes indispensables. J'ai aussi commandé via Wave et reçu en 24h à Dakar.",
    verified: true,
    date: "Il y a 1 semaine",
    hairType: "Cheveux Crépus 4C",
    productName: "Le Beurre Fondant"
  },
  {
    id: 'rev-3',
    author: "Mamadou Sow",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    comment: "L'Élixir du Barbu ALBA MEN est super efficace ! Ma barbe est beaucoup plus souple et les trous au niveau des joues se sont refermés après 3 semaines d'application.",
    verified: true,
    date: "Il y a 2 semaines",
    hairType: "Barbe & Soins Homme",
    productName: "Élixir du Barbu - ALBA MEN"
  },
  {
    id: 'rev-4',
    author: "Aïcha Diallo",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    rating: 5,
    comment: "Le shampoing bébé est d'une douceur absolue pour ma petite fille. Il ne pique pas du tout les yeux et sent la camomille naturelle.",
    verified: true,
    date: "Il y a 2 semaines",
    hairType: "Gammes Bébé & Enfant",
    productName: "Caresse Douceur - Shampoing Bébé"
  }
];

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: "Comment avoir des cheveux brillants et soyeux naturellement ?",
    slug: "comment-avoir-des-cheveux-brillants",
    excerpt: "Découvrez les secrets d'experts pour refermer les écailles de la fibre capillaire, sceller l'hydratation et obtenir un effet miroir durable.",
    content: [
      "La brillance du cheveu est le reflet direct de la santé de ses cuticules. Lorsque les écailles sont lisses et bien alignées, la lumière se reflète parfaitement sur la fibre.",
      "1. Le rinçage à l'eau fraîche : Après votre masque, rincez à l'eau fraîche pour resserrer les cuticules.",
      "2. L'utilisation d'huiles végétales légères : Appliquer 2 gouttes d'Élixir Précieux sur longueurs encore humides permet de sceller l'eau au cœur du cheveu.",
      "3. Évitez la chaleur excessive : Utilisez un protecteur thermique et privilégiez le séchage à l'air libre ou avec un diffuseur à température moyenne."
    ],
    readTime: "4 min de lecture",
    category: "Astuces Brillance",
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=800",
    author: "Experte Capillaire ALBA",
    date: "14 Juillet 2026",
    tags: ["Brillance", "Hydratation", "Soins Naturels"]
  },
  {
    id: 'art-2',
    title: "Comment éviter la casse des cheveux et préserver vos longueurs ?",
    slug: "comment-eviter-la-casse",
    excerpt: "Les mauvais gestes du quotidien favorisent la casse et les fourches. Voici les réflexes indispensables pour protéger vos pointes et gagner en longueur.",
    content: [
      "La casse capillaire survient lorsque le cheveu perd son élasticité en raison d'une déshydratation profonde ou de manipulations trop agressives.",
      "1. Adoptez la taie d'oreiller en soie ou en satin : Le coton absorbe l'humidité du cheveu et crée des frottements responsables des nœuds et des cassures pendant la nuit.",
      "2. Démêlez toujours du bas vers le haut : Commencez par les pointes avec une brosse souple ou un peigne à dents larges puis remontez progressivement vers les racines.",
      "3. Alternez soins protéinés et soins hydratants : L'équilibre entre protéines (structure) et hydratation (souplesse) est la clé d'un cheveu résistant."
    ],
    readTime: "5 min de lecture",
    category: "Anti-Casse",
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=800",
    author: "Léa - Coiffeuse Botanique",
    date: "10 Juillet 2026",
    tags: ["Anti-Casse", "Routine Nuit", "Pousse Cheveux"]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Pour qui souhaitez-vous trouver le soin idéal ?",
    options: [
      { label: "Pour Femme", description: "Soins capillaires, pousses & réparation", categoryPreference: "huiles" },
      { label: "Pour Homme", description: "Soin de la barbe, cuir chevelu & pousse", categoryPreference: "homme-barbe" },
      { label: "Pour Bébé / Enfant", description: "Formule ultra-douce sans larmes", categoryPreference: "bebe-doux" },
      { label: "Accessoires & Coffrets", description: "Bonnets satin & coffrets cadeaux", categoryPreference: "accessoires-coiffure" }
    ]
  },
  {
    id: 2,
    question: "Quel est votre objectif capillaire prioritaire ?",
    options: [
      { label: "Stopper la chute & Stimuler la pousse", description: "Fortifier les racines et combler les tempes", categoryPreference: "serums" },
      { label: "Réparer les pointes fourchues & cassantes", description: "Soin profond réparateur", categoryPreference: "masques" },
      { label: "Apporter une brillance intense", description: "Hydratation et éclat miroir", categoryPreference: "huiles" },
      { label: "Soin de barbe & texture douce", description: "Huile adoucissante barbe homme", categoryPreference: "homme-barbe" }
    ]
  }
];
