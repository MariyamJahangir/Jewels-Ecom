import { Product } from '../types/Product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Rose Gold Diamond Earrings',
    price: 2899,
    originalPrice: 3499,
    image: 'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'earrings',
    description: 'Elegant rose gold diamond stud earrings perfect for any occasion. Crafted with precision and featuring brilliant cut diamonds.',
    material: 'Rose Gold, Diamond',
    inStock: true,
    featured: true
  },
  {
    id: '2',
    name: 'Pearl Necklace Set',
    price: 1599,
    image: 'https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'necklaces',
    description: 'Classic pearl necklace set with matching earrings. Timeless elegance for special occasions.',
    material: 'Natural Pearls, Sterling Silver',
    inStock: true,
    featured: true
  },
  {
    id: '3',
    name: 'Gold Charm Bracelet',
    price: 1899,
    originalPrice: 2299,
    image: 'https://images.pexels.com/photos/1454180/pexels-photo-1454180.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1454180/pexels-photo-1454180.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'bracelets',
    description: 'Delicate gold charm bracelet with heart and flower charms. Perfect for everyday wear.',
    material: '18K Gold Plated',
    inStock: true,
    featured: false
  },
  {
    id: '4',
    name: 'Crystal Statement Ring',
    price: 899,
    image: 'https://images.pexels.com/photos/1454181/pexels-photo-1454181.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1454181/pexels-photo-1454181.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'rings',
    description: 'Bold crystal statement ring that catches the light beautifully. Makes a stunning focal point.',
    material: 'Sterling Silver, Crystal',
    inStock: true,
    featured: false
  },
  {
    id: '5',
    name: 'Vintage Style Choker',
    price: 1299,
    image: 'https://images.pexels.com/photos/1454182/pexels-photo-1454182.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1454182/pexels-photo-1454182.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'necklaces',
    description: 'Vintage-inspired choker necklace with intricate detailing. Perfect for layering.',
    material: 'Antique Gold Finish',
    inStock: true,
    featured: true
  },
  {
    id: '6',
    name: 'Diamond Tennis Bracelet',
    price: 4299,
    originalPrice: 4999,
    image: 'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=400',
    images: [
      'https://images.pexels.com/photos/1413420/pexels-photo-1413420.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'bracelets',
    description: 'Luxurious diamond tennis bracelet with brilliant cut diamonds. A true statement piece.',
    material: '18K White Gold, Diamond',
    inStock: true,
    featured: true
  }
];

export const categories = [
  { id: 'all', name: 'All Items' },
  { id: 'earrings', name: 'Earrings' },
  { id: 'necklaces', name: 'Necklaces' },
  { id: 'bracelets', name: 'Bracelets' },
  { id: 'rings', name: 'Rings' }
];