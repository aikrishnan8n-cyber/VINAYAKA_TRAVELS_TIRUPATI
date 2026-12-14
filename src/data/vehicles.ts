export type Vehicle = {
  id: string;
  name: string;
  seating: string;
  ratePerKm: number;
  minimumKmPerDay: number;
  image: string;
  imageAlt: string;
  enquiryName: string;
};

export const VEHICLES: Vehicle[] = [
  {
    id: "innova-crysta",
    name: "Toyota Innova Crysta",
    seating: "7 + 1",
    ratePerKm: 23,
    minimumKmPerDay: 300,
    image: "/images/vehicle-innova-crysta.webp",
    imageAlt: "White Toyota Innova Crysta shown in the supplied website reference",
    enquiryName: "Innova Crysta",
  },
  {
    id: "innova",
    name: "Toyota Innova",
    seating: "7 + 1",
    ratePerKm: 20,
    minimumKmPerDay: 300,
    image: "/images/vehicle-innova.webp",
    imageAlt: "White standard Toyota Innova shown in the supplied website reference",
    enquiryName: "Innova",
  },
  {
    id: "etios",
    name: "Toyota Etios",
    seating: "4 + 1",
    ratePerKm: 16,
    minimumKmPerDay: 300,
    image: "/images/vehicle-etios.webp",
    imageAlt: "White Toyota Etios sedan shown in the supplied website reference",
    enquiryName: "Etios",
  },
  {
    id: "dzire",
    name: "Maruti Suzuki Dzire",
    seating: "To be confirmed",
    ratePerKm: 16,
    minimumKmPerDay: 300,
    image: "/images/vehicle-dzire.webp",
    imageAlt: "White Maruti Suzuki Dzire sedan shown in the supplied website reference",
    enquiryName: "Dzire",
  },
];
