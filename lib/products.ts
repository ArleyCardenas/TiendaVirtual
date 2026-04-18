import type { Product } from "./cart-context"

export const products: Product[] = [
  {
    id: 1,
    name: "Cyber Quest Pro",
    description: "RPG de mundo abierto con gráficos de última generación y más de 100 horas de contenido.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
    category: "Juegos",
  },
  {
    id: 2,
    name: "PhotoMaster Suite",
    description: "Software profesional de edición de fotos con IA integrada para retoque automático.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=300&fit=crop",
    category: "Software",
  },
  {
    id: 3,
    name: "Music Creator X",
    description: "Estación de trabajo de audio digital con más de 1000 instrumentos virtuales.",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=300&fit=crop",
    category: "Software",
  },
  {
    id: 4,
    name: "Galaxy Warriors",
    description: "Shooter espacial multijugador con batallas épicas y personalización de naves.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=300&fit=crop",
    category: "Juegos",
  },
  {
    id: 5,
    name: "DevTools Ultimate",
    description: "Suite completa de herramientas de desarrollo con IDE, debugger y control de versiones.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop",
    category: "Software",
  },
  {
    id: 6,
    name: "Fantasy Kingdom",
    description: "Estrategia medieval donde construyes tu reino y conquistas territorios enemigos.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=300&fit=crop",
    category: "Juegos",
  },
  {
    id: 7,
    name: "CloudVPN Premium",
    description: "Licencia anual de VPN con servidores en más de 100 países y velocidad ilimitada.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
    category: "Licencias",
  },
  {
    id: 8,
    name: "3D Render Pro",
    description: "Motor de renderizado 3D en tiempo real para artistas y diseñadores profesionales.",
    price: 299.99,
    image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=400&h=300&fit=crop",
    category: "Software",
  },
]

export const categories = ["Todos", "Juegos", "Software", "Licencias"]
