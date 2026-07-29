import { create } from "zustand";

export interface TokenPriceData {
  symbol: string;
  address: string;
  chainId: number;
  price: number;
  updatedAt: number;
}

interface PriceStore {
  prices: Record<string, TokenPriceData>;
  loading: Record<string, boolean>;
  errors: Record<string, string | null>;

  setLoading: (chainId: number, address: string, loading: boolean) => void;
  setPrice: (price: TokenPriceData) => void;
  setError: (chainId: number, address: string, error: string | null) => void;
  
  getPrice: (chainId: number, address: string) => number;
  getPriceData: (chainId: number, address: string) => TokenPriceData | undefined;
  isLoading: (chainId: number, address: string) => boolean;
  isExpired: (chainId: number, address: string, ttl?: number) => boolean;
  clear: () => void;

  // PERBAIKAN: Menambahkan fungsi fetchPrice ke interface
  fetchPrice: (chainId: number, address: string, symbol?: string) => Promise<void>;
}

function key(chainId: number, address: string) {
  return `${chainId}-${address.toLowerCase()}`;
}

export const usePriceStore = create<PriceStore>((set, get) => ({
  prices: {},
  loading: {},
  errors: {},

  setLoading: (chainId, address, loading) =>
    set((state) => ({
      loading: {
        ...state.loading,
        [key(chainId, address)]: loading,
      },
    })),

  setPrice: (price) =>
    set((state) => ({
      prices: {
        ...state.prices,
        [key(price.chainId, price.address)]: {
          ...price,
          updatedAt: price.updatedAt ?? Date.now(),
        },
      },
      loading: {
        ...state.loading,
        [key(price.chainId, price.address)]: false,
      },
      errors: {
        ...state.errors,
        [key(price.chainId, price.address)]: null,
      },
    })),

  setError: (chainId, address, error) =>
    set((state) => ({
      errors: {
        ...state.errors,
        [key(chainId, address)]: error,
      },
      loading: {
        ...state.loading,
        [key(chainId, address)]: false,
      },
    })),

  getPrice: (chainId, address) => {
    return get().prices[key(chainId, address)]?.price ?? 0;
  },

  getPriceData: (chainId, address) => {
    return get().prices[key(chainId, address)];
  },

  isLoading: (chainId, address) => {
    return get().loading[key(chainId, address)] ?? false;
  },

  isExpired: (chainId, address, ttl = 30000) => {
    const item = get().prices[key(chainId, address)];
    if (!item) return true;
    return Date.now() - item.updatedAt > ttl;
  },

  clear: () =>
    set({
      prices: {},
      loading: {},
      errors: {},
    }),

  // PERBAIKAN: Implementasi fungsi fetchPrice
  fetchPrice: async (chainId, address, symbol = "") => {
    const state = get();

    // 1. Mencegah Spam: Jangan fetch jika sedang loading ATAU harga masih fresh (belum expired)
    if (state.isLoading(chainId, address) || !state.isExpired(chainId, address)) {
      return;
    }

    state.setLoading(chainId, address, true);

    try {
      // 2. Panggil API Harga
      // CATATAN: Ganti URL ini dengan endpoint API harga yang Anda gunakan (Delora/CoinGecko/dsb)
      const response = await fetch(
        `https://api.delora.build/v1/prices?chainId=${chainId}&address=${address}`
      );

      if (!response.ok) {
        throw new Error("Gagal mengambil harga");
      }

      const data = await response.json();
      
      // Ambil nilai harga dari response (sesuaikan 'data.price' dengan format JSON API Anda)
      const fetchedPrice = data?.price ? Number(data.price) : 0;

      // 3. Simpan harga ke store
      state.setPrice({
        chainId,
        address,
        symbol,
        price: fetchedPrice,
        updatedAt: Date.now(),
      });
      
    } catch (error: any) {
      console.warn(`[PriceStore] Gagal mengambil harga untuk ${address}`, error);
      state.setError(chainId, address, error.message || "Error fetching price");
    }
  },
}));