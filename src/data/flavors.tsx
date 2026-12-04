import type { Flavor } from "../types/flavour";

import mocha from "../assets/images/mocha.png";
import coffeeBean from "../assets/images/coffee-bean.png";
import chocolate from "../assets/images/chocolate.png";
import mangoMagic from "../assets/images/Sip Theory Mango Smoothie-2.png";
import mangoSlice from "../assets/images/mango-slice.png";
import fullMango from "../assets/images/full-mango.png";
import strawberry from "../assets/images/Strawberry Swirl Whipped Cream Drink-1.png";
import halfStrawberry from "../assets/images/half-strawberry.png";
import blueberry from "../assets/images/Blueberry Swirl Whipped Cream Smoothie-3.png";
import blueberryFruit from "../assets/images/blueberry-fruit.png";
import caramel from "../assets/images/Caramel Frappe with Whipped Cream-4.png";
import caramelPiece from "../assets/images/caramel-piece.png";
import vanilla from "../assets/images/SIP THEORY Vanilla Blossom Frappé-5.png";
import vanillaFlower from "../assets/images/vanilla-flower.png";
import donutImg from "../assets/images/donut.png";
import cookieImg from "../assets/images/cookie.png";
import pastryImg from "../assets/images/pastry.png";
import waffleImg from "../assets/images/waffle.png";

const imgSrc = (img: string | { src: string }) =>
  typeof img === "string" ? img : img.src;

const getImage = (_name: string, fallback: string | { src: string }) =>
  imgSrc(fallback);

export const flavors: Flavor[] = [
  {
    id: 1,
    name: "Chocolate",
    subtitle: "Mocha.",
    backgroundText: "MOCHA",
    description:
      "Rich chocolate meets bold espresso, silky milk and a cloud of delicious cream.",
    price: 249,
    image: imgSrc(mocha),
    ingredients: [imgSrc(coffeeBean), imgSrc(chocolate)],
    theme: {
      background: "#301810",
      glow: "#986442",
      accent: "#C8956D",
      text: "#FFF0DB",
    },
  },
  {
    id: 2,
    name: "Strawberry",
    subtitle: "Crush.",
    backgroundText: "BERRY",
    description:
      "Fresh strawberries blended with creamy milk for a sweet and refreshing experience.",
    price: 229,
    image: getImage("strawberry", strawberry),
    ingredients: [
      getImage("strawberry-fruit", halfStrawberry),
    ],
    theme: {
      background: "#A41350",
      glow: "#ED80AC",
      accent: "#FFD0E2",
      text: "#FFF0F5",
    },
  },
  {
    id: 3,
    name: "Mango",
    subtitle: "Magic.",
    backgroundText: "MANGO",
    description:
      "Golden tropical mango blended into a deliciously smooth summer escape.",
    price: 239,
    image: getImage("mango", mangoMagic),
    ingredients: [
      getImage("mango-slice", mangoSlice),
      getImage("full-mango", fullMango),
    ],
    theme: {
      background: "#B96508",
      glow: "#FFBD45",
      accent: "#FFE6A0",
      text: "#FFF8E7",
    },
  },
  {
    id: 4,
    name: "Blueberry",
    subtitle: "Bliss.",
    backgroundText: "BLISS",
    description:
      "Juicy blueberries meet velvety cream in a beautifully balanced berry delight.",
    price: 269,
    image: getImage("blueberry", blueberry),
    ingredients: [
      getImage("blueberry-fruit", blueberryFruit),
    ],
    theme: {
      background: "#32145F",
      glow: "#9164D4",
      accent: "#D8B4FE",
      text: "#F3E8FF",
    },
  },
  {
    id: 5,
    name: "Caramel",
    subtitle: "Cloud.",
    backgroundText: "CARAMEL",
    description:
      "Smooth espresso, golden caramel and whipped cream with a hint of sea salt.",
    price: 259,
    image: getImage("caramel", caramel),
    ingredients: [
      getImage("caramel-piece", caramelPiece),
      imgSrc(coffeeBean),
    ],
    theme: {
      background: "#75401C",
      glow: "#D59B55",
      accent: "#FFE0AD",
      text: "#FFF4DF",
    },
  },
  {
    id: 6,
    name: "Vanilla",
    subtitle: "Dream.",
    backgroundText: "VANILLA",
    description:
      "Classic vanilla, creamy coconut and a little sweetness in every sip.",
    price: 219,
    image: getImage("vanilla", vanilla),
    ingredients: [
      getImage("vanilla-flower", vanillaFlower),
    ],
    theme: {
      background: "#826344",
      glow: "#DCC4A5",
      accent: "#FFE6BE",
      text: "#FFFAEF",
    },
  },
  {
    id: 7,
    name: "Glazed",
    subtitle: "Donut.",
    backgroundText: "DONUT",
    description:
      "Soft, pillowy ring donut dipped in glossy strawberry glaze and rainbow sprinkles.",
    price: 129,
    servingSize: "1 PC",
    category: "food",
    image: imgSrc(donutImg),
    ingredients: [imgSrc(halfStrawberry)],
    theme: {
      background: "#7A1B47",
      glow: "#F48FB1",
      accent: "#FFD1E3",
      text: "#FFF2F7",
    },
  },
  {
    id: 8,
    name: "Choco Chip",
    subtitle: "Cookie.",
    backgroundText: "COOKIE",
    description:
      "Warm, chewy golden-baked cookie loaded with rich dark chocolate chunks.",
    price: 149,
    servingSize: "1 PC",
    category: "food",
    image: imgSrc(cookieImg),
    ingredients: [imgSrc(chocolate)],
    theme: {
      background: "#4A2C1A",
      glow: "#B87A4B",
      accent: "#F3C89B",
      text: "#FFF5E8",
    },
  },
  {
    id: 9,
    name: "Truffle",
    subtitle: "Pastry.",
    backgroundText: "PASTRY",
    description:
      "Layered dark chocolate sponge finished with silky ganache and fresh berries.",
    price: 189,
    servingSize: "1 SLICE",
    category: "food",
    image: imgSrc(pastryImg),
    ingredients: [imgSrc(chocolate), imgSrc(halfStrawberry)],
    theme: {
      background: "#2A1215",
      glow: "#8C3B4A",
      accent: "#F4B6C2",
      text: "#FFF0F3",
    },
  },
  {
    id: 10,
    name: "Belgian",
    subtitle: "Waffle.",
    backgroundText: "WAFFLE",
    description:
      "Crisp golden Belgian waffle topped with fresh berries and warm maple drizzle.",
    price: 199,
    servingSize: "1 PC",
    category: "food",
    image: imgSrc(waffleImg),
    ingredients: [imgSrc(halfStrawberry), imgSrc(blueberryFruit)],
    theme: {
      background: "#7A4B12",
      glow: "#E0A84B",
      accent: "#FFE4A3",
      text: "#FFF9EB",
    },
  },
];
