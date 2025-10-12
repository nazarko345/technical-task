import { create } from "zustand";
import { getTrucks } from "@/lib/api/api";

export type Truck = {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  location: string;
  gallery: GalleryItem[];
  reviews: Review[];

  transmission: string;
  engine: string;
  AC: boolean;
  bathroom: boolean;
  kitchen: boolean;
  TV: boolean;
  radio: boolean;
  refrigerator: boolean;
  microwave: boolean;
  gas: boolean;
  water: boolean;
  consumption: string;
  tank: string;
  height: string;
  width: string;
  length: string;
  form: string;
};

export type GalleryItem = {
  thumb: string;
  original: string;
};

export type Review = {
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
};

export type Filters = {
  location: string;
  AC: boolean;
  automatic: boolean;
  kitchen: boolean;
  TV: boolean;
  bathroom: boolean;
  vehicleType: "Van" | "Fully Integrated" | "Alcove" | "";
};

type Filter = {
  location?: string;
  AC?: boolean;
  kitchen?: boolean;
  TV?: boolean;
  bathroom?: boolean;
  transmission?: string;
  vehicleType?: string;
};

type TrucksStore = {
  trucks: Truck[];
  favorites: Truck[]; 
  filters: Filter;
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;

  fetchTrucks: (page?: number) => Promise<void>;
  resetTrucks: () => void;
  setFilters: (filters: Filter) => void;
  resetFilters: () => void;

  toggleFavorite: (truck: Truck) => void; 
};

export const useTrucksStore = create<TrucksStore>((set, get) => ({
  trucks: [],
  favorites: [], 
  filters: {},
  loading: false,
  error: null,
  page: 1,
  hasMore: true,

  fetchTrucks: async (page = 1) => {
    set({ loading: true, error: null });

    try {
      const data: Truck[] = await getTrucks(page);
      const { filters } = get();

      const filteredData = data.filter((truck: Truck) => {
        if (filters.location && !truck.location.includes(filters.location))
          return false;
        if (filters.AC && !truck.AC) return false;
        if (filters.kitchen && !truck.kitchen) return false;
        if (filters.TV && !truck.TV) return false;
        if (filters.bathroom && !truck.bathroom) return false;
        if (filters.transmission && truck.transmission !== filters.transmission)
          return false;
        if (filters.vehicleType && truck.form !== filters.vehicleType)
          return false;
        return true;
      });

      set({
        trucks: page === 1 ? filteredData : [...get().trucks, ...filteredData],
        loading: false,
        page,
        hasMore: filteredData.length > 0,
      });
    } catch {
      set({ loading: false, error: "Failed to fetch trucks" });
    }
  },

  resetTrucks: () => set({ trucks: [], page: 1, hasMore: true }),
  setFilters: (filters) => set({ filters }),
  resetFilters: () => set({ filters: {} }),

  toggleFavorite: (truck: Truck) => {
    const { favorites } = get();
    const exists = favorites.some((fav) => fav.id === truck.id);
    const updatedFavorites = exists
      ? favorites.filter((fav) => fav.id !== truck.id)
      : [...favorites, truck];

    set({ favorites: updatedFavorites });
  },
}));
