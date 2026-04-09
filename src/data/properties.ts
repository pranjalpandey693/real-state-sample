export type Property = {
  id: number;
  title: string;
  price: string;
  image: string;
};

export const properties: Property[] = [
  {
    id: 1,
    title: 'Beverly Hills, Los Angeles',
    price: '$3,250,000',
    image:
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Sunset District, San Francisco',
    price: '$2,140,000',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    title: 'Newport Coast, Orange County',
    price: '$4,120,000',
    image:
      'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    title: 'West Vancouver, BC',
    price: '$2,980,000',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    title: 'Downtown Toronto, ON',
    price: '$1,890,000',
    image:
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    title: 'North York, Toronto',
    price: '$1,560,000',
    image:
      'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=1200&q=80',
  },
];
