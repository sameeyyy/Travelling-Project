import beach from "../src/assets/beach.jpg";
import mountains from "../src/assets/mountains.jpg";
import city from "../src/assets/city explore.jpg";
import desert from "../src/assets/dessert.webp";
import forest from "../src/assets/forest.jpg";
import island from "../src/assets/iseland.jpg";
import cruise from "../src/assets/cruise.webp";
import safari from "../src/assets/safari.jpg";
import snow from "../src/assets/snow.webp";
import waterfall from "../src/assets/waterfall.jpeg";
import italy from "../src/assets/italy.jpg";
import japan from "../src/assets/japan.jpg";
import france from "../src/assets/france.jpg";
import australia from "../src/assets/australia.avif";
import brazil from "../src/assets/brazil.webp";
import canada from "../src/assets/canada.webp";
import egypt from "../src/assets/egypt.avif";
import thailand from "../src/assets/thailand.jpg";
import greece from "../src/assets/greece.jpeg";
import iceland from "../src/assets/iceland.jpg";
import bali from "../src/assets/bali.jpg";
import switzerland from "../src/assets/switzerland.jpg";
import norway from "../src/assets/norway.jpg";
import dubai from "../src/assets/dubai.jpg";
import peru from "../src/assets/peru.jpg";
import kenya from "../src/assets/kenya.jpg";
import vietnam from "../src/assets/vietnam.jpg";
import morocco from "../src/assets/morocco.jpg";
import spain from "../src/assets/spain.jpg";
import turkey from "../src/assets/turkey.webp";
import america from "../src/assets/america.jpg";
import malaysia from "../src/assets/malaysia.jpg";

const packagesData = [
  {
    title: "Beach Paradise",
    description: "Relax on the sunny beaches with crystal-clear water.",
    image: beach,
    price: "$799",
    duration: "5 days / 4 nights",
    category: "Budget",
  },
  {
    title: "Mountain Adventure",
    description: "Hike through stunning mountains and scenic trails.",
    image: mountains,
    price: "$899",
    duration: "6 days / 5 nights",
    category: "Luxury",
  },
  {
    title: "City Explorer",
    description: "Discover iconic cityscapes and vibrant nightlife.",
    image: city,
    price: "$699",
    duration: "4 days / 3 nights",
    category: "Budget",
  },
  {
    title: "Desert Safari",
    description: "Experience thrilling desert rides and starry nights.",
    image: desert,
    price: "$799",
    duration: "5 days / 4 nights",
    category: "Family",
  },
  {
    title: "Forest Retreat",
    description: "Reconnect with nature in lush green forests.",
    image: forest,
    price: "$749",
    duration: "5 days / 4 nights",
    category: "Honeymoon",
  },
  {
    title: "Island Getaway",
    description: "Unwind on a secluded tropical island.",
    image: island,
    price: "$899",
    duration: "6 days / 5 nights",
    category: "Honeymoon",
  },
  {
    title: "Luxury Cruise",
    description: "Sail the seas in luxury and comfort.",
    image: cruise,
    price: "$1299",
    duration: "7 days / 6 nights",
    category: "Luxury",
  },
  {
    title: "African Safari",
    description: "Witness exotic wildlife on an unforgettable safari.",
    image: safari,
    price: "$1499",
    duration: "8 days / 7 nights",
    category: "Family",
  },
  {
    title: "Snowy Peaks",
    description: "Adventure through snow-covered mountains.",
    image: snow,
    price: "$999",
    duration: "6 days / 5 nights",
    category: "Luxury",
  },
  {
    title: "Waterfall Hike",
    description: "Explore breathtaking waterfalls and trails.",
    image: waterfall,
    price: "$799",
    duration: "5 days / 4 nights",
    category: "Budget",
  },

  {
    title: "Italy Highlights",
    description: "Explore Rome, Venice, and Florence on a cultural journey.",
    image: italy,
    price: "$1399",
    duration: "7 days / 6 nights",
    category: "Honeymoon",
  },
  {
    title: "Japan Discovery",
    description: "Experience Tokyo, Kyoto, and traditional Japanese culture.",
    image: japan,
    price: "$1499",
    duration: "8 days / 7 nights",
    category: "Luxury",
  },
  {
    title: "Romantic France",
    description: "Visit Paris, wine regions, and the French Riviera.",
    image: france,
    price: "$1299",
    duration: "7 days / 6 nights",
    category: "Honeymoon",
  },
  {
    title: "Australia Adventure",
    description: "Explore Sydney, Great Barrier Reef, and outback adventures.",
    image: australia,
    price: "$1599",
    duration: "9 days / 8 nights",
    category: "Family",
  },
  {
    title: "Brazil Carnival Trip",
    description: "Join the excitement of Rio Carnival and explore beaches.",
    image: brazil,
    price: "$1399",
    duration: "7 days / 6 nights",
    category: "Budget",
  },
  {
    title: "Canada Explorer",
    description: "Discover Vancouver, Banff, and the Rocky Mountains.",
    image: canada,
    price: "$1499",
    duration: "8 days / 7 nights",
    category: "Family",
  },
  {
    title: "Egypt Wonders",
    description:
      "See the Pyramids, Nile cruise, and ancient Egyptian treasures.",
    image: egypt,
    price: "$1399",
    duration: "7 days / 6 nights",
    category: "Family",
  },
  {
    title: "Thailand Escape",
    description: "Visit Bangkok, Phuket, and tropical islands.",
    image: thailand,
    price: "$1299",
    duration: "6 days / 5 nights",
    category: "Honeymoon",
  },
  {
    title: "Greece Odyssey",
    description: "Explore Athens, Santorini, and Mykonos for a scenic holiday.",
    image: greece,
    price: "$1399",
    duration: "7 days / 6 nights",
    category: "Honeymoon",
  },
  {
    title: "Iceland Adventure",
    description: "See geysers, waterfalls, glaciers, and the Northern Lights.",
    image: iceland,
    price: "$1599",
    duration: "8 days / 7 nights",
    category: "Luxury",
  },
  {
    title: "Bali Bliss",
    description: "Relax on Bali’s beaches and explore vibrant culture.",
    image: bali,
    price: "$1199",
    duration: "6 days / 5 nights",
    category: "Honeymoon",
  },
  {
    title: "Switzerland Scenic Tour",
    description: "Explore the Alps, lakes, and charming villages.",
    image: switzerland,
    price: "$1699",
    duration: "8 days / 7 nights",
    category: "Luxury",
  },
  {
    title: "Norway Fjords",
    description: "Cruise through majestic fjords and northern landscapes.",
    image: norway,
    price: "$1599",
    duration: "7 days / 6 nights",
    category: "Luxury",
  },
  {
    title: "Dubai Luxury",
    description:
      "Experience modern architecture, desert safaris, and shopping.",
    image: dubai,
    price: "$1299",
    duration: "5 days / 4 nights",
    category: "Luxury",
  },
  {
    title: "Peru Expedition",
    description: "Hike the Inca Trail and discover Machu Picchu.",
    image: peru,
    price: "$1499",
    duration: "7 days / 6 nights",
    category: "Adventure",
  },
  {
    title: "Kenya Wildlife Safari",
    description: "Witness the Great Migration and African wildlife.",
    image: kenya,
    price: "$1599",
    duration: "8 days / 7 nights",
    category: "Family",
  },
  {
    title: "Vietnam Adventure",
    description: "Cruise Halong Bay, explore Hanoi, and Mekong Delta.",
    image: vietnam,
    price: "$1299",
    duration: "6 days / 5 nights",
    category: "Budget",
  },
  {
    title: "Morocco Explorer",
    description: "Visit Marrakech, Sahara Desert, and Atlas Mountains.",
    image: morocco,
    price: "$1399",
    duration: "7 days / 6 nights",
    category: "Family",
  },
  {
    title: "Spain Highlights",
    description: "Explore Barcelona, Madrid, and Andalusia’s rich culture.",
    image: spain,
    price: "$1499",
    duration: "7 days / 6 nights",
    category: "Honeymoon",
  },
  {
    title: "Turkey Journey",
    description: "Discover Istanbul, Cappadocia, and Mediterranean coastlines.",
    image: turkey,
    price: "$1399",
    duration: "7 days / 6 nights",
    category: "Family",
  },
  {
    title: "USA Highlights",
    description: "Explore New York, Los Angeles, and the Grand Canyon.",
    image: america,
    price: "$1599",
    duration: "8 days / 7 nights",
    category: "Family",
  },
  {
    title: "Malaysia Adventure",
    description: "Discover Kuala Lumpur, Langkawi, and tropical rainforests.",
    image: malaysia,
    price: "$1299",
    duration: "6 days / 5 nights",
    category: "Budget",
  },
];

export default packagesData;
