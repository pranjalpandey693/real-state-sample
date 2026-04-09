export type Review = {
  id: number;
  name: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    id: 1,
    name: 'Emily R.',
    rating: 5,
    text: 'Cristiana made the entire process calm and easy. Her local market knowledge helped us make the right offer quickly.',
  },
  {
    id: 2,
    name: 'Michael & Sara P.',
    rating: 5,
    text: 'Professional, responsive, and truly invested in our goals. We sold above asking and found our new home in the same month.',
  },
  {
    id: 3,
    name: 'Daniel K.',
    rating: 5,
    text: 'From staging advice to negotiations, every detail was handled with confidence. I would recommend Cristiana to anyone.',
  },
];
