import toyotaHilux from "@/assets/toyota-hilux.png";
import fiatCronos from "@/assets/fiat-cronos.png";
import peugeot208 from "@/assets/peugeot-208.png";
import volkswagenTaos from "@/assets/volkswagen-taos.png";
import fordRanger from "@/assets/ford-ranger.png";
import fordMustang from "@/assets/ford-mustang.png";
import camaroDeportivo from "@/assets/camaro-deportivo.png";

export type CarCategory = "SUV" | "Sedán" | "Deportivo" | "Pickup" | "Hatchback" | "Convertible";

export interface CarSpecGroup {
  engine: string;
  power: string;
  acceleration: string;
  topSpeed: string;
  transmission: string;
  fuel: string;
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  category: CarCategory;
  categoryEn?: string;
  price: number;
  year: number;
  image: string;
  stock: number;
  rating: number;
  reviewsCount: number;
  description: string;
  descriptionEn: string;
  specs: CarSpecGroup;
  specsEn: CarSpecGroup;
  features: string[];
  featuresEn: string[];
  reviews: { author: string; rating: number; comment: string; commentEn: string; date: string }[];
}

export const cars: Car[] = [
  {
    id: "toyota-hilux-gr",
    name: "Hilux GR-Sport",
    brand: "Toyota",
    category: "Pickup",
    categoryEn: "Pickup",
    price: 62000,
    year: 2026,
    image: toyotaHilux,
    stock: 5,
    rating: 4.9,
    reviewsCount: 245,
    description: "La pickup más vendida de Argentina, fabricada en la planta de Zárate. Esta versión deportiva desarrollada por Gazoo Racing combina la legendaria robustez de Hilux con una suspensión deportiva y un diseño imponente.",
    descriptionEn: "The best-selling pickup in Argentina, manufactured at the Zárate plant. This sporty version developed by Gazoo Racing combines the legendary robustness of the Hilux with a sports suspension and an imposing design.",
    specs: {
      engine: "2.8L Turbo Diésel",
      power: "224 CV",
      acceleration: "9.2s 0-100",
      topSpeed: "195 km/h",
      transmission: "Automática de 6 marchas",
      fuel: "Diésel",
    },
    specsEn: {
      engine: "2.8L Turbo Diesel",
      power: "224 HP",
      acceleration: "9.2s 0-100",
      topSpeed: "195 km/h",
      transmission: "6-speed Automatic",
      fuel: "Diesel",
    },
    features: ["Suspensión deportiva GR", "Tracción 4x4 con reductora", "Bloqueo de diferencial trasero", "Butacas deportivas GR de cuero", "Paquete de seguridad Toyota Safety Sense", "Llantas de aleación GR de 17\""],
    featuresEn: ["GR Sports Suspension", "4x4 Drive with low range", "Rear Differential Lock", "GR Leather Sports Seats", "Toyota Safety Sense Safety Package", "17\" GR Alloy Wheels"],
    reviews: [
      { author: "Martín G. (Córdoba)", rating: 5, comment: "Una máquina infernal. El andar en ripio a alta velocidad es increíble gracias a la suspensión GR.", commentEn: "An absolute beast. Driving on gravel at high speeds is incredible thanks to the GR suspension.", date: "2026-03-12" },
      { author: "Facundo R. (Mendoza)", rating: 5, comment: "La mejor pickup del mercado argentino por lejos. No te deja a pata jamás y el valor de reventa es excelente.", commentEn: "The best pickup in the Argentine market by far. It never lets you down and the resale value is excellent.", date: "2026-02-28" },
      { author: "Sebastián T. (Buenos Aires)", rating: 4, comment: "Firme, robusta y con potencia de sobra. El único contra es que el consumo en ciudad es un poco elevado.", commentEn: "Firm, robust and with plenty of power. The only downside is that city fuel consumption is a bit high.", date: "2026-02-10" },
    ],
  },
  {
    id: "fiat-cronos-precision",
    name: "Cronos Precision",
    brand: "Fiat",
    category: "Sedán",
    categoryEn: "Sedan",
    price: 19500,
    year: 2026,
    image: fiatCronos,
    stock: 15,
    rating: 4.6,
    reviewsCount: 389,
    description: "El auto más vendido de la Argentina, orgullosamente producido en la planta de Ferreyra, Córdoba. El Fiat Cronos es el sedán familiar por excelencia, famoso por su habitabilidad, baúl gigante y bajo costo de mantenimiento.",
    descriptionEn: "The best-selling car in Argentina, proudly produced at the Ferreyra plant in Córdoba. The Fiat Cronos is the family sedan par excellence, famous for its roominess, massive trunk, and low maintenance cost.",
    specs: {
      engine: "1.3L Firefly",
      power: "99 CV",
      acceleration: "11.5s 0-100",
      topSpeed: "174 km/h",
      transmission: "Manual de 5 marchas",
      fuel: "Nafta",
    },
    specsEn: {
      engine: "1.3L Firefly",
      power: "99 HP",
      acceleration: "11.5s 0-100",
      topSpeed: "174 km/h",
      transmission: "5-speed Manual",
      fuel: "Petrol",
    },
    features: ["Baúl de 525 litros", "Pantalla multimedia táctil de 7\"", "Cámara de estacionamiento trasera", "Control de estabilidad (ESP)", "Llantas de aleación de 15\"", "Climatizador automático"],
    featuresEn: ["525-liter Trunk", "7\" Touch Multimedia Screen", "Rear Parking Camera", "Stability Control (ESP)", "15\" Alloy Wheels", "Automatic Climate Control"],
    reviews: [
      { author: "Sofía M. (Córdoba)", rating: 5, comment: "Súper económico para el día a día y el baúl es una locura, entra todo el equipaje de la familia perfectamente.", commentEn: "Super economical for daily use and the trunk is insane, fits all the family luggage perfectly.", date: "2026-03-05" },
      { author: "Diego T. (Rosario)", rating: 4, comment: "Cómodo, suave de andar y repuestos baratos en cualquier lado. Cumple con creces en la ruta y la ciudad.", commentEn: "Comfortable, smooth ride and cheap spare parts everywhere. Delivers more than enough on both highway and city.", date: "2026-02-20" },
    ],
  },
  {
    id: "peugeot-208-gt",
    name: "208 GT",
    brand: "Peugeot",
    category: "Hatchback",
    categoryEn: "Hatchback",
    price: 22000,
    year: 2026,
    image: peugeot208,
    stock: 8,
    rating: 4.7,
    reviewsCount: 184,
    description: "El hatchback compacto de diseño europeo fabricado en El Palomar, Buenos Aires. Su estética vanguardista con las 'garras de león' LED, el puesto de conducción i-Cockpit 3D y su agilidad urbana lo convierten en el referente del segmento.",
    descriptionEn: "The compact hatchback of European design manufactured in El Palomar, Buenos Aires. Its avant-garde design with the LED 'lion claws', the i-Cockpit 3D driving position and its urban agility make it the segment benchmark.",
    specs: {
      engine: "1.6L VTi",
      power: "115 CV",
      acceleration: "9.8s 0-100",
      topSpeed: "190 km/h",
      transmission: "Tiptronic de 6 marchas",
      fuel: "Nafta",
    },
    specsEn: {
      engine: "1.6L VTi",
      power: "115 HP",
      acceleration: "9.8s 0-100",
      topSpeed: "190 km/h",
      transmission: "6-speed Tiptronic",
      fuel: "Petrol",
    },
    features: ["Tablero digital i-Cockpit 3D", "Techo panorámico vidriado", "Faros Full LED garras de león", "Cargador inalámbrico de celular", "Frenado autónomo de emergencia", "Llantas de aleación de 16\" diamantadas"],
    featuresEn: ["i-Cockpit 3D Digital Dashboard", "Glass Panoramic Roof", "Full LED Lion Claws Headlights", "Wireless Phone Charger", "Autonomous Emergency Braking", "16\" Diamond Alloy Wheels"],
    reviews: [
      { author: "Valentina C. (Buenos Aires)", rating: 5, comment: "El diseño es hermoso y el interior se siente súper futurista con el tablero 3D. El techo solar le da un toque único.", commentEn: "The design is beautiful and the interior feels super futuristic with the 3D dashboard. The sunroof gives it a unique touch.", date: "2026-03-18" },
      { author: "Tomás L. (La Plata)", rating: 4, comment: "Muy ágil en la ciudad, el volante chiquito es súper cómodo. La caja Tiptronic responde muy bien.", commentEn: "Very agile in the city, the tiny steering wheel is super comfortable. The Tiptronic gearbox responds very well.", date: "2026-03-08" },
    ],
  },
  {
    id: "vw-taos-highline",
    name: "Taos Highline",
    brand: "Volkswagen",
    category: "SUV",
    categoryEn: "SUV",
    price: 38500,
    year: 2026,
    image: volkswagenTaos,
    stock: 6,
    rating: 4.8,
    reviewsCount: 112,
    description: "El SUV mediano de Volkswagen fabricado en el Centro Industrial de General Pacheco. Un vehículo premium en tecnología y seguridad que ofrece un espacio interior de nivel superior y la eficiencia del motor Turbo TSI.",
    descriptionEn: "Volkswagen's medium SUV manufactured at the General Pacheco Industrial Center. A premium vehicle in technology and safety that offers a superior level of interior space and the efficiency of the Turbo TSI engine.",
    specs: {
      engine: "250 TSI 1.4L Turbo",
      power: "150 CV",
      acceleration: "9.3s 0-100",
      topSpeed: "194 km/h",
      transmission: "Tiptronic de 6 marchas",
      fuel: "Nafta",
    },
    specsEn: {
      engine: "250 TSI 1.4L Turbo",
      power: "150 HP",
      acceleration: "9.3s 0-100",
      topSpeed: "194 km/h",
      transmission: "6-speed Tiptronic",
      fuel: "Petrol",
    },
    features: ["Tablero digital Active Info Display", "Faros IQ.Light de LED con Light Assist", "Control de crucero adaptativo (ACC)", "Frenado autónomo con detector de peatones", "Cargador de celular inalámbrico", "Climatizador bizona con salida trasera"],
    featuresEn: ["Active Info Display Digital Dashboard", "IQ.Light LED Headlights with Light Assist", "Adaptive Cruise Control (ACC)", "Autonomous Braking with Pedestrian Detection", "Wireless Mobile Charger", "Dual-zone Climate Control with Rear Vents"],
    reviews: [
      { author: "Alejandro V. (Santa Fe)", rating: 5, comment: "Excelente insonorización y confort de marcha. El motor turbo empuja bárbaro y gasta muy poco en ruta.", commentEn: "Excellent soundproofing and ride comfort. The turbo engine pushes wonderfully and spends very little on the highway.", date: "2026-03-15" },
      { author: "Carla N. (Mendoza)", rating: 5, comment: "Súper segura y tecnológica. Las luces IQ.Light de noche iluminan una barbaridad, ideal para viajar seguro.", commentEn: "Super safe and technological. The IQ.Light headlights at night illuminate incredibly, ideal for traveling safely.", date: "2026-03-01" },
    ],
  },
  {
    id: "ford-ranger-raptor",
    name: "Ranger Raptor",
    brand: "Ford",
    category: "Pickup",
    categoryEn: "Pickup",
    price: 71000,
    year: 2026,
    image: fordRanger,
    stock: 3,
    rating: 4.9,
    reviewsCount: 96,
    description: "La pickup deportiva off-road definitiva, diseñada por Ford Performance y vendida oficialmente en la Argentina. Chasis reforzado, amortiguadores FOX de competición y potencia extrema para dominar cualquier terreno sin esfuerzo.",
    descriptionEn: "The ultimate sporty off-road pickup, designed by Ford Performance and officially sold in Argentina. Reinforced chassis, competition FOX shock absorbers and extreme power to dominate any terrain effortlessly.",
    specs: {
      engine: "3.0L V6 EcoBoost Bi-Turbo",
      power: "397 CV",
      acceleration: "6.1s 0-100",
      topSpeed: "180 km/h (limitada)",
      transmission: "Automática de 10 marchas",
      fuel: "Nafta Premium",
    },
    specsEn: {
      engine: "3.0L V6 EcoBoost Bi-Turbo",
      power: "397 HP",
      acceleration: "6.1s 0-100",
      topSpeed: "180 km/h (limited)",
      transmission: "10-speed Automatic",
      fuel: "Premium Petrol",
    },
    features: ["Amortiguadores FOX Live Valve 2.5\"", "Chasis reforzado por Ford Performance", "Tracción 4x4 inteligente con reductora", "Pantalla vertical SYNC 4 de 12\"", "7 modos de conducción (incluye Modo Baja)", "Audio Premium B&O con 10 parlantes"],
    featuresEn: ["FOX Live Valve 2.5\" Shock Absorbers", "Reinforced Chassis by Ford Performance", "Intelligent 4x4 Drive with low range", "12\" SYNC 4 Vertical Screen", "7 Drive Modes (includes Baja Mode)", "B&O Premium Audio with 10 speakers"],
    reviews: [
      { author: "Roberto S. (Neuquén)", rating: 5, comment: "Una locura absoluta. El motor V6 suena como un deportivo y pasa por encima de los médanos como si nada.", commentEn: "Absolute madness. The V6 engine sounds like a sports car and drives over sand dunes like nothing.", date: "2026-03-10" },
      { author: "Hernán B. (Tucumán)", rating: 5, comment: "La suspensión es mágica, no sentís los pozos de la calle ni las piedras del cerro. Es la mejor chata del planeta.", commentEn: "The suspension is magic, you don't feel street potholes or hill rocks. It is the best truck on the planet.", date: "2026-02-25" },
    ],
  },
  {
    id: "chevrolet-camaro-ss",
    name: "Camaro SS Coupe",
    brand: "Chevrolet",
    category: "Deportivo",
    categoryEn: "Sports",
    price: 95000,
    year: 2026,
    image: camaroDeportivo,
    stock: 2,
    rating: 4.9,
    reviewsCount: 156,
    description: "El legendario muscle car americano importado oficialmente a la Argentina. Equipado con un brutal motor V8 y un diseño agresivo que domina el asfalto con su rugido inconfundible y performance extrema.",
    descriptionEn: "The legendary American muscle car officially imported to Argentina. Equipped with a brutal V8 engine and an aggressive design that dominates the asphalt with its unmistakable roar and extreme performance.",
    specs: {
      engine: "6.2L V8 LT1",
      power: "461 CV",
      acceleration: "4.2s 0-100",
      topSpeed: "290 km/h",
      transmission: "Automática de 10 marchas",
      fuel: "Nafta Premium",
    },
    specsEn: {
      engine: "6.2L V8 LT1",
      power: "461 HP",
      acceleration: "4.2s 0-100",
      topSpeed: "290 km/h",
      transmission: "10-speed Automatic",
      fuel: "Premium Petrol",
    },
    features: ["Frenos de alta performance Brembo", "Modo pista y launch control", "Suspensión deportiva adaptativa", "Escape deportivo activo de fábrica", "Llantas forjadas de 20\"", "Butacas deportivas de cuero ventiladas"],
    featuresEn: ["Brembo High Performance Brakes", "Track Mode & Launch Control", "Adaptive Sports Suspension", "Factory Active Sports Exhaust", "20\" Forged Wheels", "Ventilated Leather Sports Seats"],
    reviews: [
      { author: "Franco B. (Mendoza)", rating: 5, comment: "La potencia es instantánea y el sonido del V8 te eriza la piel. Un clásico americano en suelo argentino.", commentEn: "The power is instantaneous and the sound of the V8 gives you goosebumps. An American classic on Argentine soil.", date: "2026-03-22" },
      { author: "Gabriela S. (Buenos Aires)", rating: 5, comment: "Excelente estabilidad a alta velocidad. Es súper divertido de manejar y roba todas las miradas.", commentEn: "Excellent stability at high speeds. It's super fun to drive and turns all heads.", date: "2026-02-15" },
    ],
  },
  {
    id: "ford-mustang-gt",
    name: "Mustang GT Convertible",
    brand: "Ford",
    category: "Convertible",
    categoryEn: "Convertible",
    price: 116000,
    year: 2026,
    image: fordMustang,
    stock: 2,
    rating: 5.0,
    reviewsCount: 54,
    description: "El mítico muscle car americano en su versión descapotable, importado oficialmente a la Argentina. Siente el poder del legendario motor Coyote V8 y la libertad de manejar sin techo con el sonido más icónico de la historia automotriz.",
    descriptionEn: "The mythical American muscle car in its convertible version, officially imported to Argentina. Feel the power of the legendary Coyote V8 engine and the freedom of driving without a roof with the most iconic sound in automotive history.",
    specs: {
      engine: "5.0L Coyote V8",
      power: "460 CV",
      acceleration: "4.3s 0-100",
      topSpeed: "250 km/h (limitada)",
      transmission: "Automática de 10 marchas",
      fuel: "Nafta Premium",
    },
    specsEn: {
      engine: "5.0L Coyote V8",
      power: "460 HP",
      acceleration: "4.3s 0-100",
      topSpeed: "250 km/h (limited)",
      transmission: "10-speed Automatic",
      fuel: "Premium Petrol",
    },
    features: ["Capota de lona de apertura eléctrica", "Escape deportivo activo valvulado", "Suspensión adaptativa MagneRide", "Tablero digital configurable de 12\"", "Frenos Brembo de alta performance", "Butacas calefaccionadas y refrigeradas"],
    featuresEn: ["Electric Soft-Top Roof", "Valved Active Sports Exhaust", "MagneRide Adaptive Suspension", "12\" Configurable Digital Dashboard", "Brembo High Performance Brakes", "Heated and Ventilated Seats"],
    reviews: [
      { author: "Manuel A. (Buenos Aires)", rating: 5, comment: "Manejar este V8 sin capota por la costanera sintiendo el rugido del motor es lo mejor que te puede pasar en la vida.", commentEn: "Driving this V8 without a roof along the costanera feeling the roar of the engine is the best thing that can happen to you.", date: "2026-03-14" },
      { author: "Pilar D. (Mar del Plata)", rating: 5, comment: "Un clásico eterno. Roba miradas en cada esquina y el motor Coyote responde instantáneamente. Increíble confort.", commentEn: "An eternal classic. Turns heads on every corner and the Coyote engine responds instantly. Incredible comfort.", date: "2026-02-22" },
    ],
  },
];

export const categories: CarCategory[] = ["SUV", "Sedán", "Deportivo", "Pickup", "Hatchback", "Convertible"];
export const brands = Array.from(new Set(cars.map(c => c.brand)));
