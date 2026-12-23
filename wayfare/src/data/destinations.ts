import type { Destination } from '../types'

export const destinations: Destination[] = [
  {
    id: 'kyoto',
    name: 'Kyoto',
    country: 'Japan',
    region: 'Asia',
    tagline: 'Temple towns, moss gardens, and late trains home.',
    description:
      'Kyoto rewards slow days. Walk the Philosopher’s Path in the morning, sit with a bowl of matcha, then lose an afternoon in Fushimi Inari before the crowds thin. Sample itineraries here are curated notes, not live bookings.',
    image: '/places/kyoto.jpg',
    climate: 'Four seasons, humid summers',
    budget: 2,
    bestMonths: 'March–May, October–November',
    vibes: ['culture', 'food', 'city'],
    highlights: [
      { title: 'Fushimi Inari at dawn', detail: 'Climb the lower gates before tour buses arrive, then take the side trails for quieter views.' },
      { title: 'Nishiki Market lunch', detail: 'Graze on tamagoyaki, pickles, and grilled seafood along the covered arcade.' },
      { title: 'Arashiyama bamboo', detail: 'Go early, then cross the river for a riverside coffee and the monkey park if you have the legs.' },
    ],
    sampleDays: [
      { title: 'Old Kyoto', items: ['Kiyomizu-dera at opening', 'Sannenzaka lanes', 'Gion evening walk'] },
      { title: 'West hills', items: ['Arashiyama bamboo grove', 'Tenryu-ji garden', 'Riverside lunch'] },
      { title: 'Shrines and tea', items: ['Fushimi Inari', 'Uji matcha stop', 'Pontocho dinner'] },
    ],
    packing: ['Comfortable walking shoes', 'Light rain layer', 'Coin purse', 'Portable charger', 'Temple-appropriate layers'],
  },
  {
    id: 'lisbon',
    name: 'Lisbon',
    country: 'Portugal',
    region: 'Europe',
    tagline: 'Hills, tiled facades, and Atlantic light.',
    description:
      'Lisbon is a city of viewpoints. Ride the tram when you must, walk when you can, and end the day with grilled fish in Alfama. Catalog details are sample planning notes.',
    image: '/places/lisbon.jpg',
    climate: 'Mild winters, dry summers',
    budget: 2,
    bestMonths: 'April–June, September–October',
    vibes: ['city', 'food', 'coast'],
    highlights: [
      { title: 'Miradouros at sunset', detail: 'Senhora do Monte for the wide view, then walk down through Graça.' },
      { title: 'Time Out Market', detail: 'Easy first-night dinner when you want several kitchens under one roof.' },
      { title: 'Belém morning', detail: 'Pastéis de nata, the monastery cloister, and the river path west.' },
    ],
    sampleDays: [
      { title: 'Baixa and Alfama', items: ['Praça do Comércio', 'Alfama alleys', 'Fado evening'] },
      { title: 'Belém', items: ['Jerónimos Monastery', 'Pastéis de Belém', 'MAAT riverside'] },
      { title: 'Day by the water', items: ['Train to Cascais', 'Coast walk', 'Seafood dinner'] },
    ],
    packing: ['Broken-in walking shoes', 'Light sweater for evenings', 'Sunglasses', 'Day bag', 'Reusable water bottle'],
  },
  {
    id: 'marrakech',
    name: 'Marrakech',
    country: 'Morocco',
    region: 'Africa',
    tagline: 'Courtyards, spice stalls, and desert light.',
    description:
      'Stay in a riad, learn the medina by getting a little lost, and save a day for the Atlas foothills. Planning notes in this catalog are samples.',
    image: '/places/marrakech.jpg',
    climate: 'Hot summers, cool winter nights',
    budget: 1,
    bestMonths: 'March–May, September–November',
    vibes: ['culture', 'food', 'city'],
    highlights: [
      { title: 'Jardin Majorelle', detail: 'Book a morning slot, then walk the nearby Yves Saint Laurent museum.' },
      { title: 'Souk circuit', detail: 'Start at the spice square, then follow lantern makers into the quieter alleys.' },
      { title: 'Hammam afternoon', detail: 'A traditional scrub is the reset after dusty medina days.' },
    ],
    sampleDays: [
      { title: 'Medina first look', items: ['Jemaa el-Fnaa morning', 'Souk wandering', 'Rooftop dinner'] },
      { title: 'Gardens and craft', items: ['Majorelle Garden', 'Museum visit', 'Hammam'] },
      { title: 'Atlas day', items: ['Ourika Valley drive', 'Village lunch', 'Return at dusk'] },
    ],
    packing: ['Scarf for sun and dust', 'Modest layers', 'Sandals and closed shoes', 'Sunscreen', 'Small daypack'],
  },
  {
    id: 'reykjavik',
    name: 'Reykjavík',
    country: 'Iceland',
    region: 'Europe',
    tagline: 'Harbor wind, geothermal soaks, and long roads out of town.',
    description:
      'Use the city as a base: soak, eat well, then drive the Golden Circle or the south coast. Catalog weather notes are typical seasons, not a live forecast.',
    image: '/places/reykjavik.jpg',
    climate: 'Cool, windy, fast-changing',
    budget: 3,
    bestMonths: 'June–August, February–March',
    vibes: ['nature', 'city', 'coast'],
    highlights: [
      { title: 'Sky Lagoon', detail: 'A quieter soak than the Blue Lagoon, with an ocean-edge ritual.' },
      { title: 'Hallgrímskirkja', detail: 'Climb the tower for the painted rooftops and harbor.' },
      { title: 'South coast drive', detail: 'Seljalandsfoss and Skógafoss make a full day with picnic stops.' },
    ],
    sampleDays: [
      { title: 'City and soak', items: ['Harbor walk', 'Hallgrímskirkja', 'Sky Lagoon'] },
      { title: 'Golden Circle', items: ['Þingvellir', 'Geysir', 'Gullfoss'] },
      { title: 'South coast', items: ['Seljalandsfoss', 'Skógafoss', 'Black sand beach'] },
    ],
    packing: ['Waterproof shell', 'Warm midlayer', 'Beanie and gloves', 'Swimsuit', 'Sturdy shoes'],
  },
  {
    id: 'queenstown',
    name: 'Queenstown',
    country: 'New Zealand',
    region: 'Oceania',
    tagline: 'Lake light, alpine trails, and a town built for weather.',
    description:
      'Queenstown is a base for day hikes, lake boats, and slower vineyard afternoons in nearby Gibbston. Sample plans assume you can rent a car or join a shuttle.',
    image: '/places/queenstown.jpg',
    climate: 'Alpine, four seasons',
    budget: 3,
    bestMonths: 'December–March, June–August',
    vibes: ['nature', 'coast'],
    highlights: [
      { title: 'Queenstown Hill', detail: 'A half-day climb with a wide view over the lake and Remarkables.' },
      { title: 'Glenorchy road', detail: 'One of the great short drives: pull over often, walk a lakeshore track.' },
      { title: 'Gibbston Valley', detail: 'Pinot tasting and a long lunch after a morning on the trail.' },
    ],
    sampleDays: [
      { title: 'Town and lake', items: ['Lakefront walk', 'Queenstown Hill', 'Dinner on the water'] },
      { title: 'Glenorchy', items: ['Scenic drive', 'Lakeshore walk', 'Pub lunch'] },
      { title: 'Wine and rest', items: ['Gibbston tasting', 'Arrowtown stroll', 'Easy evening'] },
    ],
    packing: ['Trail shoes', 'Layered fleece', 'Rain shell', 'Sun hat', 'Reusable bottle'],
  },
  {
    id: 'cape-town',
    name: 'Cape Town',
    country: 'South Africa',
    region: 'Africa',
    tagline: 'Mountain, two oceans, and neighborhoods with their own weather.',
    description:
      'Plan around the wind. Table Mountain on a clear morning, Cape Point when the sky holds, and long lunches in the Winelands when it does not.',
    image: '/places/capetown.jpg',
    climate: 'Mediterranean, windy summers',
    budget: 2,
    bestMonths: 'November–March',
    vibes: ['coast', 'nature', 'food', 'city'],
    highlights: [
      { title: 'Table Mountain', detail: 'Take the cableway up and walk down Platteklip if your knees agree.' },
      { title: 'Boulders Beach', detail: 'Penguins, then a slow drive along Chapman’s Peak if it is open.' },
      { title: 'Kalk Bay', detail: 'Harbor breakfast, bookshops, and a swim if the water is kind.' },
    ],
    sampleDays: [
      { title: 'City bowl', items: ['Table Mountain', 'Company’s Garden', 'Bo-Kaap walk'] },
      { title: 'Peninsula', items: ['Boulders Beach', 'Cape Point', 'Chapman’s Peak'] },
      { title: 'Winelands', items: ['Stellenbosch tasting', 'Long lunch', 'Return at dusk'] },
    ],
    packing: ['Windbreaker', 'Hiking shoes', 'Swimwear', 'Sunscreen', 'Light layers'],
  },
  {
    id: 'santorini',
    name: 'Santorini',
    country: 'Greece',
    region: 'Europe',
    tagline: 'Caldera villages, volcanic beaches, and late dinners.',
    description:
      'Stay in Imerovigli or Firostefani if you want the view without Oia’s crush. Walk the caldera path in the morning and swim in the afternoon.',
    image: '/places/santorini.jpg',
    climate: 'Hot, dry summers',
    budget: 3,
    bestMonths: 'May–June, September–October',
    vibes: ['coast', 'food', 'culture'],
    highlights: [
      { title: 'Caldera path', detail: 'Fira to Oia is long and exposed. Start early and carry water.' },
      { title: 'Akrotiri', detail: 'The buried Bronze Age town is the island’s best indoor hour.' },
      { title: 'Pyrgos', detail: 'A quieter village for lunch and a slower sunset.' },
    ],
    sampleDays: [
      { title: 'Caldera villages', items: ['Fira morning', 'Caldera walk', 'Oia evening'] },
      { title: 'South island', items: ['Akrotiri', 'Red Beach viewpoint', 'Perissa swim'] },
      { title: 'Slow day', items: ['Pyrgos lunch', 'Winery stop', 'Village dinner'] },
    ],
    packing: ['Walking sandals', 'Sun hat', 'Light cover-up', 'Reef-safe sunscreen', 'Evening layer'],
  },
  {
    id: 'banff',
    name: 'Banff',
    country: 'Canada',
    region: 'Americas',
    tagline: 'Turquoise lakes, lodge towns, and trails that start at the door.',
    description:
      'Banff is for early starts. Lake Louise and Moraine Lake need a plan, and the town itself is a good place to rest between trail days.',
    image: '/places/banff.jpg',
    climate: 'Mountain, short summers',
    budget: 3,
    bestMonths: 'June–September, December–March',
    vibes: ['nature'],
    highlights: [
      { title: 'Lake Louise', detail: 'Go at opening, walk the lakeshore, then take the teahouse trail if you want height.' },
      { title: 'Johnston Canyon', detail: 'A family-friendly walk to the lower and upper falls.' },
      { title: 'Banff Upper Hot Springs', detail: 'The right ending after a cold lake morning.' },
    ],
    sampleDays: [
      { title: 'Town and canyon', items: ['Banff Avenue', 'Johnston Canyon', 'Hot springs'] },
      { title: 'Lake Louise', items: ['Lakeshore walk', 'Tea house trail', 'Return via Bow Valley'] },
      { title: 'Moraine and rest', items: ['Moraine Lake', 'Rockpile viewpoint', 'Easy evening'] },
    ],
    packing: ['Insulated jacket', 'Trail shoes', 'Bear-aware habits', 'Reusable bottle', 'Warm hat'],
  },
  {
    id: 'hoi-an',
    name: 'Hoi An',
    country: 'Vietnam',
    region: 'Asia',
    tagline: 'Lantern streets, tailor shops, and a river that slows the day.',
    description:
      'Hoi An is best on foot and by bicycle. Mornings in the old town, afternoons at An Bang beach, evenings when the lanterns come on.',
    image: '/places/hoian.jpg',
    climate: 'Tropical, wet autumns',
    budget: 1,
    bestMonths: 'February–April',
    vibes: ['culture', 'food', 'coast'],
    highlights: [
      { title: 'Old town at opening', detail: 'Japanese Bridge and the assembly halls before the day heats up.' },
      { title: 'Cooking class', detail: 'Market visit first, then cao lầu and fresh rolls in a garden kitchen.' },
      { title: 'An Bang Beach', detail: 'A bicycle ride east for swimming and a seafood lunch.' },
    ],
    sampleDays: [
      { title: 'Old town', items: ['Japanese Bridge', 'Assembly halls', 'Lantern evening'] },
      { title: 'Kitchen day', items: ['Market walk', 'Cooking class', 'Riverside dinner'] },
      { title: 'Beach', items: ['Bicycle to An Bang', 'Swim and lunch', 'Sunset ride back'] },
    ],
    packing: ['Light cotton layers', 'Sandals', 'Rain poncho', 'Insect repellent', 'Daypack'],
  },
  {
    id: 'oaxaca',
    name: 'Oaxaca',
    country: 'Mexico',
    region: 'Americas',
    tagline: 'Markets, mezcal, and mountain villages an hour out of town.',
    description:
      'Oaxaca is a food city with deep craft traditions. Walk the markets, then take a day for Hierve el Agua or a weaving village.',
    image: '/places/oaxaca.jpg',
    climate: 'Highland, dry winters',
    budget: 1,
    bestMonths: 'October–April',
    vibes: ['food', 'culture', 'city'],
    highlights: [
      { title: 'Mercado 20 de Noviembre', detail: 'Smoke, chocolate, and a long lunch at the grill stalls.' },
      { title: 'Monte Albán', detail: 'Go in the morning for the ruins and the valley view.' },
      { title: 'Textile villages', detail: 'Teotitlán del Valle for weaving, then a mezcal palenque if you want the full day.' },
    ],
    sampleDays: [
      { title: 'Centro', items: ['Santo Domingo', 'Market lunch', 'Evening zócalo'] },
      { title: 'Monte Albán', items: ['Morning ruins', 'City return', 'Cooking class'] },
      { title: 'Villages', items: ['Teotitlán weaving', 'Mezcal stop', 'Late dinner'] },
    ],
    packing: ['Comfortable shoes', 'Sun hat', 'Light jacket for nights', 'Reusable bottle', 'Small cash'],
  },
  {
    id: 'tokyo',
    name: 'Tokyo',
    country: 'Japan',
    region: 'Asia',
    tagline: 'Neighborhoods stacked on neighborhoods, and a train for every plan.',
    description:
      'Pick two neighborhoods a day and leave room for a meal you did not schedule. Tokyo rewards curiosity more than a packed checklist.',
    image: '/places/tokyo.jpg',
    climate: 'Humid summers, dry winters',
    budget: 2,
    bestMonths: 'March–May, October–November',
    vibes: ['city', 'food', 'culture'],
    highlights: [
      { title: 'Yanaka morning', detail: 'Old Tokyo streets, a cemetery walk, and coffee before the city speeds up.' },
      { title: 'Toyosu or Tsukiji outer market', detail: 'Go hungry, then walk the Sumida river.' },
      { title: 'Shimokitazawa', detail: 'Vintage shops, small bars, and a slower evening than Shibuya.' },
    ],
    sampleDays: [
      { title: 'East side', items: ['Yanaka', 'Ueno park', 'Asakusa evening'] },
      { title: 'Markets and bay', items: ['Outer market breakfast', 'teamLab or museum', 'Odaiba walk'] },
      { title: 'West neighborhoods', items: ['Meiji Jingu', 'Harajuku side streets', 'Shimokitazawa night'] },
    ],
    packing: ['Walking shoes', 'Transit card or phone wallet', 'Compact umbrella', 'Light layers', 'Portable charger'],
  },
  {
    id: 'paris',
    name: 'Paris',
    country: 'France',
    region: 'Europe',
    tagline: 'Neighborhood bakeries, river walks, and museums worth a morning.',
    description:
      'Paris is a city of arrondissements. Choose one museum, one long walk, and one neighborhood dinner each day, and leave the rest unplanned.',
    image: '/places/paris.jpg',
    climate: 'Mild, changeable',
    budget: 3,
    bestMonths: 'April–June, September–October',
    vibes: ['city', 'food', 'culture'],
    highlights: [
      { title: 'Canal Saint-Martin', detail: 'A slower morning than the river: coffee, locks, and side streets.' },
      { title: 'Musée d’Orsay', detail: 'A half day is enough if you pick a floor and do not try to see everything.' },
      { title: 'Marché d’Aligre', detail: 'A working market, then lunch in the 11th or 12th.' },
    ],
    sampleDays: [
      { title: 'Left Bank', items: ['Bakery breakfast', 'Musée d’Orsay', 'Seine evening'] },
      { title: 'Right Bank', items: ['Canal Saint-Martin', 'Marais walk', 'Neighborhood dinner'] },
      { title: 'Market day', items: ['Marché d’Aligre', 'Père Lachaise', 'Late bistro'] },
    ],
    packing: ['Walking shoes', 'Light scarf', 'Compact umbrella', 'Day bag', 'Evening layer'],
  },
]

export const vibes: { id: Destination['vibes'][number]; label: string }[] = [
  { id: 'city', label: 'City' },
  { id: 'coast', label: 'Coast' },
  { id: 'nature', label: 'Nature' },
  { id: 'food', label: 'Food' },
  { id: 'culture', label: 'Culture' },
]

export const regions: Destination['region'][] = ['Europe', 'Asia', 'Africa', 'Americas', 'Oceania']

export function getDestination(id: string): Destination | undefined {
  return destinations.find((destination) => destination.id === id)
}

export function budgetLabel(budget: Destination['budget']): string {
  if (budget === 1) return 'Easy on the wallet'
  if (budget === 2) return 'Mid-range'
  return 'Splurge-friendly'
}
