export type DestinationCategory = "Temples" | "Hill Stations" | "Heritage" | "Beaches" | "Nature";

export type Destination = {
  id: string;
  name: string;
  region: string;
  category: DestinationCategory;
  image: string;
};

export const ROUTE_DESTINATIONS: Destination[] = [
  { id: "tirumala", name: "Tirumala", region: "Tirupati, Andhra Pradesh", category: "Temples", image: "/images/route-tirumala.webp" },
  { id: "srikalahasti", name: "Srikalahasti", region: "Andhra Pradesh", category: "Temples", image: "/images/route-srikalahasti.webp" },
  { id: "kanipakam", name: "Kanipakam", region: "Chittoor, Andhra Pradesh", category: "Temples", image: "/images/route-kanipakam.webp" },
  { id: "tiruchanur", name: "Tiruchanur", region: "Tirupati, Andhra Pradesh", category: "Temples", image: "/images/route-tirumala.webp" },
  { id: "srinivasa-mangapuram", name: "Srinivasa Mangapuram", region: "Tirupati, Andhra Pradesh", category: "Temples", image: "/images/gallery-tirupati.webp" },
  { id: "govindaraja", name: "Govindaraja Swamy Temple", region: "Tirupati, Andhra Pradesh", category: "Temples", image: "/images/route-srikalahasti.webp" },
  { id: "chandragiri", name: "Chandragiri", region: "Tirupati district, Andhra Pradesh", category: "Heritage", image: "/images/route-kanipakam.webp" },
  { id: "vellore", name: "Vellore Golden Temple", region: "Vellore, Tamil Nadu", category: "Temples", image: "/images/route-vellore.webp" },
  { id: "chennai", name: "Chennai", region: "Tamil Nadu", category: "Heritage", image: "/images/route-chennai.webp" },
  { id: "bangalore", name: "Bangalore", region: "Karnataka", category: "Heritage", image: "/images/route-bangalore.webp" },
  { id: "kanchipuram", name: "Kanchipuram", region: "Tamil Nadu", category: "Temples", image: "/images/route-srikalahasti.webp" },
  { id: "mysore", name: "Mysore", region: "Karnataka", category: "Heritage", image: "/images/route-mysore.webp" },
  { id: "pondicherry", name: "Pondicherry", region: "Puducherry", category: "Beaches", image: "/images/gallery-goa.webp" },
  { id: "rameswaram", name: "Rameswaram", region: "Tamil Nadu", category: "Temples", image: "/images/gallery-rameswaram.webp" },
  { id: "madurai", name: "Madurai", region: "Tamil Nadu", category: "Temples", image: "/images/gallery-kashi.webp" },
  { id: "ooty", name: "Ooty", region: "Tamil Nadu", category: "Hill Stations", image: "/images/gallery-ooty.webp" },
  { id: "kodaikanal", name: "Kodaikanal", region: "Tamil Nadu", category: "Hill Stations", image: "/images/gallery-munnar.webp" },
  { id: "munnar", name: "Munnar", region: "Kerala", category: "Hill Stations", image: "/images/gallery-munnar.webp" },
  { id: "coorg", name: "Coorg", region: "Karnataka", category: "Nature", image: "/images/gallery-ooty.webp" },
  { id: "hampi", name: "Hampi", region: "Karnataka", category: "Heritage", image: "/images/gallery-hampi.webp" },
];

export const GALLERY_DESTINATIONS: Destination[] = [
  { id: "tirupati-balaji", name: "Tirupati Balaji", region: "Andhra Pradesh", category: "Temples", image: "/images/gallery-tirupati.webp" },
  { id: "rameswaram-gallery", name: "Rameswaram", region: "Tamil Nadu", category: "Temples", image: "/images/gallery-rameswaram.webp" },
  { id: "kashi-vishwanath", name: "Kashi Vishwanath", region: "Uttar Pradesh", category: "Temples", image: "/images/gallery-kashi.webp" },
  { id: "ooty-gallery", name: "Ooty", region: "Tamil Nadu", category: "Hill Stations", image: "/images/gallery-ooty.webp" },
  { id: "munnar-gallery", name: "Munnar", region: "Kerala", category: "Hill Stations", image: "/images/gallery-munnar.webp" },
  { id: "goa-gallery", name: "Goa", region: "Goa", category: "Beaches", image: "/images/gallery-goa.webp" },
  { id: "jaipur-gallery", name: "Jaipur", region: "Rajasthan", category: "Heritage", image: "/images/gallery-jaipur.webp" },
  { id: "hampi-gallery", name: "Hampi", region: "Karnataka", category: "Heritage", image: "/images/gallery-hampi.webp" },
  { id: "tirumala-gallery", name: "Tirumala", region: "Andhra Pradesh", category: "Temples", image: "/images/route-tirumala.webp" },
  { id: "srikalahasti-gallery", name: "Srikalahasti", region: "Andhra Pradesh", category: "Temples", image: "/images/route-srikalahasti.webp" },
  { id: "kanipakam-gallery", name: "Kanipakam", region: "Andhra Pradesh", category: "Temples", image: "/images/route-kanipakam.webp" },
  { id: "vellore-gallery", name: "Vellore Golden Temple", region: "Tamil Nadu", category: "Temples", image: "/images/route-vellore.webp" },
  { id: "meghalaya", name: "Shillong", region: "Meghalaya", category: "Nature", image: "/images/gallery-ooty.webp" },
  { id: "darjeeling", name: "Darjeeling", region: "West Bengal", category: "Hill Stations", image: "/images/gallery-munnar.webp" },
  { id: "shimla", name: "Shimla", region: "Himachal Pradesh", category: "Hill Stations", image: "/images/gallery-ooty.webp" },
  { id: "manali", name: "Manali", region: "Himachal Pradesh", category: "Hill Stations", image: "/images/gallery-munnar.webp" },
  { id: "kodaikanal-gallery", name: "Kodaikanal", region: "Tamil Nadu", category: "Hill Stations", image: "/images/gallery-ooty.webp" },
  { id: "coorg-gallery", name: "Coorg", region: "Karnataka", category: "Nature", image: "/images/gallery-munnar.webp" },
  { id: "araku", name: "Araku Valley", region: "Andhra Pradesh", category: "Nature", image: "/images/gallery-ooty.webp" },
  { id: "kerala-backwaters", name: "Kerala Backwaters", region: "Kerala", category: "Nature", image: "/images/gallery-goa.webp" },
  { id: "pondicherry-gallery", name: "Pondicherry", region: "Puducherry", category: "Beaches", image: "/images/gallery-goa.webp" },
  { id: "mahabalipuram", name: "Mahabalipuram", region: "Tamil Nadu", category: "Heritage", image: "/images/route-chennai.webp" },
  { id: "mysore-palace", name: "Mysore Palace", region: "Karnataka", category: "Heritage", image: "/images/route-mysore.webp" },
  { id: "ajanta", name: "Ajanta Caves", region: "Maharashtra", category: "Heritage", image: "/images/gallery-hampi.webp" },
  { id: "madurai-gallery", name: "Madurai Meenakshi Temple", region: "Tamil Nadu", category: "Temples", image: "/images/gallery-kashi.webp" },
  { id: "golden-temple", name: "Golden Temple", region: "Punjab", category: "Temples", image: "/images/gallery-rameswaram.webp" },
  { id: "jagannath", name: "Jagannath Temple", region: "Odisha", category: "Temples", image: "/images/gallery-tirupati.webp" },
  { id: "rishikesh", name: "Rishikesh", region: "Uttarakhand", category: "Nature", image: "/images/gallery-munnar.webp" },
  { id: "andaman", name: "Andaman Islands", region: "Andaman & Nicobar", category: "Beaches", image: "/images/gallery-goa.webp" },
  { id: "konark", name: "Konark Sun Temple", region: "Odisha", category: "Heritage", image: "/images/gallery-hampi.webp" },
];
