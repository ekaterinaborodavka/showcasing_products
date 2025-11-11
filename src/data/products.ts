import type { Product } from "../types";
import sreaker from "../assets/speaker.jpg"
import finder from "../assets/finder.png"
import parfume from "../assets/parfume.jpg"
import parfume2 from "../assets/parfume2.jpg"

export const products: Product[] = [
  {
    id: 1,
    title: "Tile Mate Key Finder",
    description: "A compact Bluetooth tracker that helps you locate your keys, bag, or phone using the Tile app.",
    price: 70,
    image: finder
  },
    {
    id: 2,
    title: "Divoom Ditoo Pro Bluetooth Speaker",
    description: "Retro pixel art Bluetooth speaker with LED screen, clock, and high-quality sound.",
    price: 150,
    image: sreaker
  },
  {
    id: 3,
    title: "Mini Smart Tracker",
    description: "Small real-time tracking device compatible with iOS and Android, ideal for pets or luggage.",
    price: 100,
    image: finder
  },
    {
    id: 4,
    title: "Björk and Berries Discovery Set",
    description: "Artisan fragrance discovery set with natural and eco-friendly ingredients.",
    price: 175,
    image: parfume2
  },
  {
    id: 5,
    title: "Amber & Rosewood Perfume Sample 2 ml",
    description: "Warm and elegant unisex perfume sample combining amber and rosewood notes.",
    price: 337,
    image: parfume
  },
  {
    id: 6,
    title: "IoT Developer Kit",
    description: "Bluetooth IoT developer kit for smart office optimization and device prototyping.",
    price: 120,
    image: finder
  },
  {
    id: 7,
    title: "Botanical Series Perfume Samples (3×2 ml)",
    description: "Luxury mini perfume collection featuring three elegant botanical scents.",
    price: 350,
    image: parfume
  },
  {
    id: 8,
    title: "Spitfire Girl Fragrance Sample",
    description: "Unique indie fragrance sample with floral and woody tones.",
    price: 288,
    image: parfume2
  }
];

