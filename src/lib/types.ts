import type { RequestStatus, ReviewStatus } from "./status";

export interface TrackEvent {
  status: RequestStatus;
  comment: string;
  createdAt: string;
}

export interface TrackRequest {
  number: string;
  status: RequestStatus;
  brand: string;
  description: string;
  preferredTime: string;
  createdAt: string;
  service: { name: string; icon: string; slug: string } | null;
  events: TrackEvent[];
}

export interface AdminEvent {
  id: number;
  status: RequestStatus;
  comment: string;
  createdAt: string;
}

export interface AdminRequest {
  id: number;
  number: string;
  name: string;
  phone: string;
  brand: string;
  address: string;
  description: string;
  symptom: string;
  preferredTime: string;
  status: RequestStatus;
  adminNote: string;
  createdAt: string;
  updatedAt: string;
  service: { id: number; name: string; slug: string; icon: string } | null;
  events: AdminEvent[];
}

export interface AdminReview {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  status: ReviewStatus;
  createdAt: string;
  serviceName: string | null;
}

export interface AdminPriceItem {
  id: number;
  name: string;
  priceMin: number;
  priceMax: number;
  warrantyMonths: number;
}

export interface AdminPriceGroup {
  service: { id: number; name: string; slug: string; icon: string };
  items: AdminPriceItem[];
}

export interface AdminData {
  requests: AdminRequest[];
  reviews: AdminReview[];
  prices: AdminPriceGroup[];
}

export interface PriceListEntry {
  service: {
    id: number;
    slug: string;
    name: string;
    icon: string;
    fromPrice: number;
    warrantyMonths: number;
  };
  items: AdminPriceItem[];
}
