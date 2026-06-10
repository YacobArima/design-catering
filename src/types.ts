/**
 * Types & Interfaces for Selaras Catering Application
 */

export enum CateringType {
  PRASMANAN = "Prasmanan",
  RICE_BOX = "Rice Box (Nasi Kotak)",
  TUMPENG = "Nasi Tumpeng",
  SNACK_BOX = "Snack Box",
}

export interface MenuItem {
  id: string;
  name: string;
  category: CateringType;
  pricePerPax: number;
  minOrder: number;
  description: string;
  image: string;
  features: string[]; // List of items included or general notes
  customizableSideOptions?: {
    categoryName: string;
    choices: string[];
    maxSelect: number;
  }[];
}

export interface CartItem {
  menuItem: MenuItem;
  pax: number;
  selectedOptions: { [categoryName: string]: string[] };
  extraNotes?: string;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  email: string;
  eventDate: string;
  eventTime: string;
  address: string;
  notes: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  message: string;
  avatar: string;
  eventType: string;
}
