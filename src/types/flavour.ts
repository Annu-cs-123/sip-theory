export interface Flavor {
  id: number;
  name: string;
  subtitle: string;
  backgroundText: string;
  description: string;
  price: number;
  image: string;
  ingredients: string[];
  theme: {
    background: string;
    glow: string;
    accent: string;
    text: string;
  };
}
