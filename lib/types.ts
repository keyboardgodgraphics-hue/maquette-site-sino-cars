export interface Vehicle {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  category: 'SUV' | 'Sedan' | 'Pickup' | 'Luxury';
  specifications: {
    engine: string;
    transmission: string;
    fuelType: string;
    seatingCapacity: number;
    horsepower: string;
    topSpeed: string;
    year: number;
  };
  images: string[];
  featured: boolean;
}

export interface CartItem {
  vehicle: Vehicle;
  quantity: number;
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  country: string;
  message: string;
}
