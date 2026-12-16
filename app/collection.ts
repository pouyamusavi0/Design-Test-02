export const pieces = [
  {
    id: "coat", name: "High-collar coat", colour: "Espresso", category: "Outerwear",
    detail: "The collar rises to the cheek. A dropped shoulder gives the sleeves room, and deep pockets sit in the side seams.",
    alt: "Espresso brown coat with a raised collar and a loose sleeve",
    width: 504, position: "3%",
  },
  {
    id: "trench", name: "Belted trench", colour: "Camel", category: "Outerwear",
    detail: "A broad storm flap sits across the back. Tie the belt high to gather the fullness of the skirt.",
    alt: "Back of a camel trench with a tied waist and sweeping hem",
    width: 508, position: "3%",
  },
  {
    id: "blazer", name: "Double-breasted blazer", colour: "Charcoal", category: "Tailoring",
    detail: "Wide peak lapels follow the angle of the shoulder. Two rows of buttons draw the jacket in at the waist.",
    alt: "Charcoal blazer with defined shoulders and six dark buttons",
    width: 508, position: "2%",
  },
  {
    id: "blouse", name: "Draped blouse", colour: "Ivory", category: "Ready-to-wear",
    detail: "The neckline falls in soft folds. A narrow cuff gathers the fabric at the wrist.",
    alt: "Ivory blouse with a draped neck tucked into black trousers",
    width: 505, position: "4%",
  },
  {
    id: "bag", name: "East-west bag", colour: "Oxblood", category: "Accessories",
    detail: "A short arched handle sits above a long, narrow body in deep oxblood.",
    alt: "Glossy oxblood handbag carried against an ivory suit",
    width: 515, position: "56%",
  },
  {
    id: "earrings", name: "Dome earrings", colour: "Gold tone", category: "Jewellery",
    detail: "Small facets catch the light across the curved face of each earring.",
    alt: "A hammered gold-tone earring against a dark coat collar",
    width: 508, position: "30%",
  },
] as const;

export type Piece = (typeof pieces)[number];
export const featured = pieces.slice(0, 3);
export const details = pieces.slice(3);
export const look = pieces.filter(({ id }) => id === "coat" || id === "earrings");

export const navigation = [
  ["Collection", "#collection"],
  ["Campaign", "#campaign"],
  ["The Maison", "#maison"],
  ["Collection details", "#discover"],
  ["Contact", "#contact"],
] as const;

export const contact = "mailto:" + (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "studio@maisonvera.example");
