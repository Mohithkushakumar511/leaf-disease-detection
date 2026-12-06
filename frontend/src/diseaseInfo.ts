import type { Language } from "./i18n";

export interface LocalizedDiseaseContent {
  displayName: string;
  tag: string;
  summary: string;
  symptoms: string[];
  prevention: string[];
  management: string[];
  whenToConsult: string;
}

export interface DiseaseEntry {
  severity: "healthy" | "moderate" | "high";
  en: LocalizedDiseaseContent;
  kn: LocalizedDiseaseContent;
}

export const SUPPORTED_CLASSES = [
  "Anthracnose",
  "Gummosis",
  "Healthy",
  "Leaf Miner",
  "Red Rust",
] as const;

export const DISEASE_INFO: Record<string, DiseaseEntry> = {
  Anthracnose: {
    severity: "high",
    en: {
      displayName: "Anthracnose",
      tag: "Fungal Disease",
      summary:
        "A common fungal disease of cashew (caused by Colletotrichum gloeosporioides) that affects tender leaves, shoots, and inflorescences, especially during humid or rainy weather.",
      symptoms: [
        "Dark brown to black irregular necrotic lesions on leaves and margins",
        "Water-soaked spots that dry out, curl, and cause premature leaf drop",
        "Dark sunken lesions and dieback on tender shoots and flower panicles",
      ],
      prevention: [
        "Prune dead twigs and overcrowded branches to improve airflow and sunlight penetration",
        "Remove and safely dispose of fallen infected leaves and dried panicles",
        "Avoid overhead irrigation on young nursery plants during humid evenings",
      ],
      management: [
        "Prune back visibly blighted shoots during dry weather",
        "Maintain balanced tree nutrition and orchard sanitation to reduce stress",
        "Follow local agricultural extension recommendations before applying any protective spray",
      ],
      whenToConsult:
        "Contact an agricultural officer if lesions spread rapidly across new flushes or threaten flowering panicles.",
    },
    kn: {
      displayName: "ಆಂಥ್ರಾಕ್ನೋಸ್ (Anthracnose)",
      tag: "ಶಿಲೀಂಧ್ರ ರೋಗ",
      summary:
        "ಆರ್ದ್ರ ಮತ್ತು ಮಳೆಗಾಲದ ವಾತಾವರಣದಲ್ಲಿ ಗೇರು ಎಲೆಗಳು, ಚಿಗುರುಗಳು ಮತ್ತು ಹೂಗೊಂಚಲುಗಳ ಮೇಲೆ ಪರಿಣಾಮ ಬೀರುವ ಸಾಮಾನ್ಯ ಶಿಲೀಂಧ್ರ ರೋಗ.",
      symptoms: [
        "ಎಲೆಗಳು ಮತ್ತು ಅಂಚುಗಳಲ್ಲಿ ಗಾಢ ಕಂದು ಅಥವಾ ಕಪ್ಪು ಬಣ್ಣದ ಅನಿಯಮಿತ ಕಲೆಗಳು",
        "ನೀರಿನಿಂದ ನೆನೆದಂತಹ ಚುಕ್ಕೆಗಳು ಒಣಗಿ ಎಲೆ ಸುರುಳಿಯಾಗಿ ಉದುರುವುದು",
        "ಎಳೆಯ ಚಿಗುರುಗಳು ಮತ್ತು ಹೂಗೊಂಚಲುಗಳ ಮೇಲೆ ಕಪ್ಪು ಕಲೆಗಳು ಮತ್ತು ಒಣಗುವಿಕೆ",
      ],
      prevention: [
        "ಗಾಳಿ ಮತ್ತು ಸೂರ್ಯನ ಬೆಳಕು ಚೆನ್ನಾಗಿ ತಲುಪಲು ಒಣಗಿದ ಮತ್ತು ದಟ್ಟವಾದ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ",
        "ನೆಲಕ್ಕೆ ಬಿದ್ದ ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳು ಮತ್ತು ಒಣಗಿದ ಹೂಗೊಂಚಲುಗಳನ್ನು ತೆಗೆದು ಸ್ವಚ್ಛಗೊಳಿಸಿ",
        "ಸಂಜೆ ವೇಳೆ ಸಸಿಗಳ ಮೇಲೆ ನೀರು ಸಿಂಪಡಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ",
      ],
      management: [
        "ಒಣ ಹವಾಮಾನದಲ್ಲಿ ರೋಗಪೀಡಿತ ಚಿಗುರುಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ",
        "ತೋಟದ ಸ್ವಚ್ಛತೆ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ ಕಾಪಾಡಿ",
        "ಯಾವುದೇ ರಕ್ಷಣಾತ್ಮಕ ಸಿಂಪಡಣೆಗೆ ಮೊದಲು ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆಯ ಸಲಹೆ ಪಡೆಯಿರಿ",
      ],
      whenToConsult:
        "ಹೊಸ ಚಿಗುರುಗಳು ಅಥವಾ ಹೂಗೊಂಚಲುಗಳಲ್ಲಿ ರೋಗ ವೇಗವಾಗಿ ಹರಡುತ್ತಿದ್ದರೆ ತಕ್ಷಣ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    },
  },
  Gummosis: {
    severity: "high",
    en: {
      displayName: "Gummosis",
      tag: "Bark & Stem Disorder",
      summary:
        "A bark and stem disorder characterized by longitudinal bark cracking and dark or amber resinous gum oozing from trunks, collars, and main branches.",
      symptoms: [
        "Darkened, sunken, or cracked patches on trunks and main branches",
        "Amber, reddish-brown, or blackened gummy exudate oozing from bark",
        "Progressive bark drying and peeling around affected areas",
      ],
      prevention: [
        "Avoid mechanical wounds to tree trunks and roots during weeding or cultivation",
        "Ensure proper drainage around the tree base to prevent waterlogging",
        "Keep the collar region clean and free of piled-up moist debris",
      ],
      management: [
        "Gently inspect the affected bark area and avoid further physical injury",
        "Improve soil drainage and orchard sanitation around affected trees",
        "Seek guidance from a plant pathologist for appropriate bark-care procedures",
      ],
      whenToConsult:
        "Consult an agricultural specialist promptly if gum oozing encircles the main trunk or causes canopy yellowing.",
    },
    kn: {
      displayName: "ಗಮ್ಮೋಸಿಸ್ / ಅಂಟು ರೋಗ (Gummosis)",
      tag: "ತೊಗಟೆ ಮತ್ತು ಕಾಂಡದ ರೋಗ",
      summary:
        "ಗೇರು ಮರದ ಕಾಂಡ ಮತ್ತು ಮುಖ್ಯ ಕೊಂಬೆಗಳ ತೊಗಟೆ ಬಿರುಕು ಬಿಟ್ಟು ಗಾಢ ಅಥವಾ ಅಂಬರ್ ಬಣ್ಣದ ಅಂಟು ಸ್ರವಿಸುವ ರೋಗ.",
      symptoms: [
        "ಕಾಂಡ ಮತ್ತು ಕೊಂಬೆಗಳ ತೊಗಟೆಯ ಮೇಲೆ ಕಪ್ಪಾದ ಅಥವಾ ಬಿರುಕು ಬಿಟ್ಟ ಕಲೆಗಳು",
        "ತೊಗಟೆಯಿಂದ ಕಂದು, ಕೆಂಪು-ಕಂದು ಅಥವಾ ಕಪ್ಪು ಬಣ್ಣದ ಅಂಟು ಸೋರುವುದು",
        "ಬಾಧಿತ ಭಾಗದ ಸುತ್ತ ತೊಗಟೆ ಒಣಗುವುದು ಮತ್ತು ಸಿಪ್ಪೆ ಏಳುವುದು",
      ],
      prevention: [
        "ಕಳೆ ತೆಗೆಯುವಾಗ ಅಥವಾ ಉಳುಮೆ ಮಾಡುವಾಗ ಮರದ ಕಾಂಡ ಮತ್ತು ಬೇರುಗಳಿಗೆ ಗಾಯವಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ",
        "ಮರದ ಬುಡದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ಸರಿಯಾದ ಬಸಿದುಹೋಗುವ ವ್ಯವಸ್ಥೆ ಮಾಡಿ",
        "ಮರದ ಬುಡದ ಸುತ್ತ ತೇವವಾದ ಕಸ ಸಂಗ್ರಹವಾಗದಂತೆ ಸ್ವಚ್ಛವಾಗಿಡಿ",
      ],
      management: [
        "ಬಾಧಿತ ತೊಗಟೆಯ ಭಾಗವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಗಮನಿಸಿ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಗಾಯ ತಪ್ಪಿಸಿ",
        "ಮರದ ಸುತ್ತ ನೀರು ಬಸಿದುಹೋಗುವಿಕೆ ಮತ್ತು ತೋಟದ ಸ್ವಚ್ಛತೆ ಸುಧಾರಿಸಿ",
        "ಸೂಕ್ತ ತೊಗಟೆ ಚಿಕಿತ್ಸಾ ಕ್ರಮಗಳಿಗಾಗಿ ಕೃಷಿ ತಜ್ಞರ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ",
      ],
      whenToConsult:
        "ಅಂಟು ಸೋರುವಿಕೆ ಮುಖ್ಯ ಕಾಂಡವನ್ನು ಸುತ್ತುವರೆದರೆ ಅಥವಾ ಎಲೆಗಳು ಹಳದಿಯಾಗಲು ಪ್ರಾರಂಭಿಸಿದರೆ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    },
  },
  Healthy: {
    severity: "healthy",
    en: {
      displayName: "Healthy",
      tag: "Healthy Foliage Care",
      summary:
        "The leaf appears healthy with uniform green coloration and intact structure, showing no obvious signs of the four tracked diseases.",
      symptoms: [
        "Uniform green leaf blade with clear, intact venation",
        "Smooth leaf margins without necrotic blight or curling",
        "No visible rust pustules, silvery mines, or gummy bark lesions",
      ],
      prevention: [
        "Scout trees regularly during new flush and flowering stages for early symptoms",
        "Maintain proper spacing, sunlight exposure, and weed-free tree basins",
        "Ensure balanced soil moisture and organic matter management",
      ],
      management: [
        "Continue routine orchard monitoring and seasonal pruning of dead wood",
        "Apply recommended nutrient schedules based on local soil testing",
        "Keep orchard tools clean when moving between trees",
      ],
      whenToConsult:
        "Consult an agricultural expert if you notice wilting, nutrient deficiency signs, or root issues not visible on this single leaf.",
    },
    kn: {
      displayName: "ಆರೋಗ್ಯಕರ (Healthy)",
      tag: "ಆರೋಗ್ಯಕರ ಎಲೆ ಆರೈಕೆ",
      summary:
        "ಎಲೆಯು ಸಮನಾದ ಹಸಿರು ಬಣ್ಣ ಮತ್ತು ಉತ್ತಮ ರಚನೆಯೊಂದಿಗೆ ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ; ಗುರುತಿಸಲಾದ ನಾಲ್ಕು ರೋಗಗಳ ಲಕ್ಷಣಗಳಿಲ್ಲ.",
      symptoms: [
        "ಸಮನಾದ ಹಸಿರು ಬಣ್ಣದ ಎಲೆ ಮತ್ತು ಸ್ಪಷ್ಟ ನರಗಳ ರಚನೆ",
        "ಕಲೆಗಳು, ಸುರುಳಿ ಅಥವಾ ಒಣಗುವಿಕೆ ಇಲ್ಲದ ನಯವಾದ ಅಂಚುಗಳು",
        "ತುಕ್ಕು ಕಲೆಗಳು, ಸುರಂಗಗಳು ಅಥವಾ ಅಂಟು ಲಕ್ಷಣಗಳಿಲ್ಲ",
      ],
      prevention: [
        "ಹೊಸ ಚಿಗುರು ಮತ್ತು ಹೂವು ಬಿಡುವ ಸಮಯದಲ್ಲಿ ನಿಯಮಿತವಾಗಿ ತೋಟವನ್ನು ಪರಿಶೀಲಿಸಿ",
        "ಮರಗಳ ನಡುವೆ ಸರಿಯಾದ ಅಂತರ, ಬೆಳಕು ಮತ್ತು ಕಳೆ-ಮುಕ್ತ ಬುಡಗಳನ್ನು ಕಾಪಾಡಿ",
        "ಮಣ್ಣಿನ ತೇವಾಂಶ ಮತ್ತು ಸಾವಯವ ಗೊಬ್ಬರವನ್ನು ಸಮತೋಲನದಲ್ಲಿಡಿ",
      ],
      management: [
        "ನಿಯಮಿತ ತೋಟ ಪರಿಶೀಲನೆ ಮತ್ತು ಒಣಗಿದ ಕೊಂಬೆಗಳ ಕತ್ತರಿಸುವಿಕೆಯನ್ನು ಮುಂದುವರಿಸಿ",
        "ಮಣ್ಣಿನ ಪರೀಕ್ಷೆಯ ಆಧಾರದ ಮೇಲೆ ಶಿಫಾರಸು ಮಾಡಿದ ಪೋಷಕಾಂಶಗಳನ್ನು ನೀಡಿ",
        "ಒಂದು ಮರದಿಂದ ಇನ್ನೊಂದಕ್ಕೆ ಉಪಕರಣ ಬಳಸುವಾಗ ಸ್ವಚ್ಛತೆ ಕಾಪಾಡಿ",
      ],
      whenToConsult:
        "ಈ ಎಲೆಯಲ್ಲಿ ಕಾಣದಿದ್ದರೂ ಮರ ಬಾಡುವುದು, ಪೋಷಕಾಂಶದ ಕೊರತೆ ಅಥವಾ ಬೇರಿನ ಸಮಸ್ಯೆ ಕಂಡುಬಂದರೆ ಕೃಷಿ ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    },
  },
  "Leaf Miner": {
    severity: "moderate",
    en: {
      displayName: "Leaf Miner",
      tag: "Insect Pest",
      summary:
        "Damage caused by cashew leaf miner larvae (Acrocercops syngramma) tunneling beneath the upper epidermis of tender flush leaves.",
      symptoms: [
        "Silvery-white serpentine mines or blister-like patches on the upper leaf surface",
        "Thin papery epidermal layer lifting over mined galleries",
        "Curling, distortion, or drying of heavily mined young leaves",
      ],
      prevention: [
        "Monitor new vegetative flushes closely, as young leaves are most susceptible",
        "Avoid excessive nitrogen fertilization that triggers prolonged tender flushes",
        "Encourage natural predators in the orchard by minimizing unnecessary broad-spectrum sprays",
      ],
      management: [
        "Hand-pick and destroy isolated heavily mined leaves in small plantings or nurseries",
        "Maintain tree vigor through balanced nutrition and timely pruning",
        "Follow integrated pest management (IPM) advice from local extension services",
      ],
      whenToConsult:
        "Contact an agricultural extension officer if a large percentage of new flush leaves across multiple trees show active mining.",
    },
    kn: {
      displayName: "ಲೀಫ್ ಮೈನರ್ / ಎಲೆ ಕೊರೆಯುವ ಹುಳು (Leaf Miner)",
      tag: "ಕೀಟ ಬಾಧೆ",
      summary:
        "ಎಳೆಯ ಚಿಗುರು ಎಲೆಗಳ ಮೇಲ್ಮೈ ತೊಗಟೆಯ ಕೆಳಗೆ ಲಾರ್ವಾಗಳು ಸುರಂಗ ಕೊರೆಯುವುದರಿಂದ ಉಂಟಾಗುವ ಹಾನಿ.",
      symptoms: [
        "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬೆಳ್ಳಿ-ಬಿಳಿ ಬಣ್ಣದ ಸುರಂಗಗಳು ಅಥವಾ ಗುಳ್ಳೆಯಂತಹ ಕಲೆಗಳು",
        "ಕೊರೆದ ಭಾಗದ ಮೇಲೆ ತೆಳುವಾದ ಕಾಗದದಂತಹ ಪದರ ಏಳುವುದು",
        "ಹೆಚ್ಚು ಬಾಧಿತ ಎಳೆಯ ಎಲೆಗಳು ಸುರುಳಿಯಾಗುವುದು ಮತ್ತು ಒಣಗುವುದು",
      ],
      prevention: [
        "ಹೊಸ ಚಿಗುರು ಬರುವ ಸಮಯದಲ್ಲಿ ತೋಟವನ್ನು ನಿಯಮಿತವಾಗಿ ಗಮನಿಸಿ",
        "ಅತಿಯಾದ ಸಾರಜನಕ ಗೊಬ್ಬರ ಬಳಕೆಯನ್ನು ತಪ್ಪಿಸಿ",
        "ತೋಟದಲ್ಲಿನ ನೈಸರ್ಗಿಕ ಮಿತ್ರ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ",
      ],
      management: [
        "ಸಣ್ಣ ತೋಟಗಳು ಅಥವಾ ನರ್ಸರಿಗಳಲ್ಲಿ ಹೆಚ್ಚು ಬಾಧಿತ ಎಲೆಗಳನ್ನು ಕಿತ್ತು ನಾಶಪಡಿಸಿ",
        "ಸಮತೋಲಿತ ಪೋಷಕಾಂಶ ಮತ್ತು ಸಮಯೋಚಿತ ಕತ್ತರಿಸುವಿಕೆಯಿಂದ ಮರದ ಶಕ್ತಿ ಕಾಪಾಡಿ",
        "ಸ್ಥಳೀಯ ಕೃಷಿ ಸೇವಾ ಕೇಂದ್ರದ ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ (IPM) ಸಲಹೆ ಅನುಸರಿಸಿ",
      ],
      whenToConsult:
        "ಅನೇಕ ಮರಗಳ ಹೊಸ ಚಿಗುರುಗಳಲ್ಲಿ ಕೀಟ ಬಾಧೆ ಹೆಚ್ಚಾಗಿದ್ದರೆ ಕೃಷಿ ವಿಸ್ತರಣಾ ಅಧಿಕಾರಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    },
  },
  "Red Rust": {
    severity: "moderate",
    en: {
      displayName: "Red Rust",
      tag: "Algal Leaf Spot",
      summary:
        "A foliar condition (caused by the parasitic alga Cephaleuros virescens) that forms velvety reddish-orange spots on mature cashew leaves under humid, shaded conditions.",
      symptoms: [
        "Circular to irregular raised velvety reddish-orange or rusty-brown spots",
        "Spots commonly visible on the upper leaf surface",
        "Yellowing or chlorotic halos around older spots under heavy infection",
      ],
      prevention: [
        "Prune dense canopy branches to improve sunlight and air circulation",
        "Avoid excessive shade and prolonged leaf wetness",
        "Maintain good overall tree vigor with balanced fertilization",
      ],
      management: [
        "Thin overcrowded canopies to reduce humidity within the foliage",
        "Remove severely affected lower shaded branches where practical",
        "Consult local agronomy advisors if widespread defoliation occurs",
      ],
      whenToConsult:
        "Seek expert advice if red rust spreads across the upper canopy or causes noticeable premature leaf shedding.",
    },
    kn: {
      displayName: "ರೆಡ್ ರಸ್ಟ್ / ಕೆಂಪು ತುಕ್ಕು ರೋಗ (Red Rust)",
      tag: "ಪಾಚಿ ಎಲೆ ಕಲೆ ರೋಗ",
      summary:
        "ನೆರಳು ಮತ್ತು ತೇವಾಂಶ ಹೆಚ್ಚಿರುವ ಸಂದರ್ಭದಲ್ಲಿ ಬಲಿತ ಗೇರು ಎಲೆಗಳ ಮೇಲೆ ಕೆಂಪು-ಕಿತ್ತಳೆ ಬಣ್ಣದ ಮಖಮಲ್ ತರಹದ ಕಲೆಗಳನ್ನು ಉಂಟುಮಾಡುವ ಸ್ಥಿತಿ.",
      symptoms: [
        "ವೃತ್ತಾಕಾರದ ಅಥವಾ ಅನಿಯಮಿತ ಕೆಂಪು-ಕಿತ್ತಳೆ ಅಥವಾ ತುಕ್ಕು ಬಣ್ಣದ ಉಬ್ಬಿದ ಕಲೆಗಳು",
        "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವ ಕಲೆಗಳು",
        "ಹಳೆಯ ಕಲೆಗಳ ಸುತ್ತ ಹಳದಿ ಬಣ್ಣದ ವಲಯಗಳು ಕಾಣಿಸುವುದು",
      ],
      prevention: [
        "ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ಗಾಳಿ ಸಂಚಾರಕ್ಕೆ ದಟ್ಟವಾದ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ",
        "ಅತಿಯಾದ ನೆರಳು ಮತ್ತು ಎಲೆಗಳ ಮೇಲೆ ದೀರ್ಘಕಾಲ ತೇವಾಂಶ ನಿಲ್ಲುವುದನ್ನು ತಪ್ಪಿಸಿ",
        "ಸಮತೋಲಿತ ಗೊಬ್ಬರದಿಂದ ಮರದ ಆರೋಗ್ಯ ಕಾಪಾಡಿ",
      ],
      management: [
        "ಎಲೆಗಳ ನಡುವೆ ತೇವಾಂಶ ಕಡಿಮೆ ಮಾಡಲು ದಟ್ಟವಾದ ರೆಂಬೆಗಳನ್ನು ತೆಳುವಾಗಿಸಿ",
        "ಹೆಚ್ಚು ಬಾಧಿತ ಕೆಳಗಿನ ನೆರಳಿನ ಕೊಂಬೆಗಳನ್ನು ತೆಗೆಯಿರಿ",
        "ರೋಗ ವ್ಯಾಪಕವಾಗಿದ್ದರೆ ಕೃಷಿ ಸಲಹೆಗಾರರನ್ನು ಸಂಪರ್ಕಿಸಿ",
      ],
      whenToConsult:
        "ಮೇಲ್ಭಾಗದ ಎಲೆಗಳಿಗೂ ರೋಗ ಹರಡಿ ಎಲೆ ಉದುರುವಿಕೆ ಹೆಚ್ಚಾದರೆ ಕೃಷಿ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    },
  },
};

export function getDiseaseContent(
  className: string,
  lang: Language
): LocalizedDiseaseContent | undefined {
  return DISEASE_INFO[className]?.[lang];
}
