export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Notebook Gamer',
    description: 'Notebook de alta performance para jogos e trabalho pesado',
    price: 4999.99,
    image: '/gaming-laptop.png',
  },
  {
    id: '2',
    name: 'Smartphone Premium',
    description:
      'Smartphone com câmera de última geração e processador potente',
    price: 2499.99,
    image: '/premium-smartphone.jpg',
  },
  {
    id: '3',
    name: 'Fone Bluetooth',
    description: 'Fone de ouvido sem fio com cancelamento de ruído',
    price: 599.99,
    image: '/bluetooth-headphones.png',
  },
  {
    id: '4',
    name: 'Smartwatch',
    description: 'Relógio inteligente com monitoramento de saúde',
    price: 899.99,
    image: '/modern-smartwatch.png',
  },
  {
    id: '5',
    name: 'Tablet Pro',
    description: 'Tablet profissional com caneta stylus incluída',
    price: 3299.99,
    image: '/professional-tablet.jpg',
  },
  {
    id: '6',
    name: 'Câmera DSLR',
    description: 'Câmera profissional para fotografia de alta qualidade',
    price: 5499.99,
    image: '/dslr-camera.png',
  },
]
