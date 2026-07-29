import { create } from "zustand";

import type {
  PoolItem,
  PoolPosition,
  TransactionSettings,
} from "../types/pool";

import type { RealtimePoolData } from "../types/realtime";

/* ============================================================
   FILTER TYPE
============================================================ */

export type PoolFilter =
  | "All"
  | "Stable"
  | "Volatile"
  | "Highest APR"
  | "Highest TVL";

/* ============================================================
   INITIAL SETTINGS & STATE
============================================================ */

const DEFAULT_SETTINGS: TransactionSettings = {
  slippageTolerance: 0.5,
  deadlineMinutes: 20,
};

const INITIAL_STATE = {
  pools: [] as PoolItem[],
  poolMap: {} as Record<string, PoolItem>,
  filteredPools: [] as PoolItem[],
  selectedPool: null as PoolItem | null,
  position: null as PoolPosition | null,
  settings: DEFAULT_SETTINGS,
  realtimePools: {} as Record<string, RealtimePoolData>,
  
  // Filter States
  selectedChain: null as number | null,
  selectedDex: null as string | null,
  search: "",
  filter: "All" as PoolFilter,

  // UI States
  loading: false,
  initialized: false,
  error: null as string | null,
  lastUpdated: null as number | null,
};

/* ============================================================
   FILTER ENGINE
============================================================ */

function applyFilters(
  pools: PoolItem[],
  search: string,
  filter: PoolFilter,
  selectedChain: number | null,
  selectedDex: string | null,
): PoolItem[] {
  let result = [...pools];

  /* ---------------- Chain ---------------- */
  if (selectedChain !== null) {
    result = result.filter((pool) => pool.chainId === selectedChain);
  }

  /* ---------------- Dex ---------------- */
  if (selectedDex) {
    const dex = selectedDex.toLowerCase();
    result = result.filter((pool) => pool.dex.toLowerCase() === dex);
  }

  /* ---------------- Search ---------------- */
  if (search.trim()) {
    const keyword = search.toLowerCase();
    result = result.filter((pool) => {
      return (
        pool.token0.symbol.toLowerCase().includes(keyword) ||
        pool.token1.symbol.toLowerCase().includes(keyword) ||
        pool.token0.name.toLowerCase().includes(keyword) ||
        pool.token1.name.toLowerCase().includes(keyword) ||
        pool.dex.toLowerCase().includes(keyword)
      );
    });
  }

  /* ---------------- Sort ---------------- */
  switch (filter) {
    case "Stable":
      result = result.filter((pool) => pool.type === "stable");
      break;

    case "Volatile":
      result = result.filter((pool) => pool.type === "volatile");
      break;

    case "Highest APR":
      result = [...result].sort((a, b) => b.apr - a.apr);
      break;

    case "Highest TVL":
      result = [...result].sort((a, b) => b.tvl - a.tvl);
      break;
  }

  return result;
}

/* ============================================================
   STORE INTERFACE
============================================================ */

interface PoolStore {
  // DATA
  pools: PoolItem[];
  poolMap: Record<string, PoolItem>;
  filteredPools: PoolItem[];
  selectedPool: PoolItem | null;
  position: PoolPosition | null;
  settings: TransactionSettings;
  realtimePools: Record<string, RealtimePoolData>;

  // FILTER
  selectedChain: number | null;
  selectedDex: string | null;
  search: string;
  filter: PoolFilter;

  // UI
  loading: boolean;
  initialized: boolean;
  error: string | null;
  lastUpdated: number | null;

  // ACTIONS - DATA
  setPools: (pools: PoolItem[]) => void;
  refreshPools: (pools: PoolItem[]) => void;
  setSelectedPool: (pool: PoolItem | null) => void;
  clearSelectedPool: () => void;
  getPoolByAddress: (address: string) => PoolItem | undefined;
  setPosition: (value: PoolPosition | null) => void;
  clearPosition: () => void;
  setSettings: (value: TransactionSettings) => void;

  // ACTIONS - REALTIME
  setRealtimePools: (realtimeData: Record<string, RealtimePoolData>) => void;
  updateRealtimePool: (id: string, data: Partial<RealtimePoolData>) => void;
  getRealtimePool: (id: string) => RealtimePoolData | undefined;

  // ACTIONS - FILTER
  setSelectedChain: (chainId: number | null) => void;
  setSelectedDex: (dex: string | null) => void;
  setSearch: (value: string) => void;
  setFilter: (value: PoolFilter) => void;
  filterPools: () => void;

  // ACTIONS - UI
  setLoading: (value: boolean) => void;
  setError: (value: string | null) => void;
  reset: () => void;
}

/* ===========================
   ZUSTAND IMPLEMENTATION
=========================== */

export const usePoolStore = create<PoolStore>((set, get) => {
  
  // HELPER 1: rebuildFilteredPools
  const rebuildFilteredPools = () => {
    const state = get();
    return applyFilters(
      state.pools,
      state.search,
      state.filter,
      state.selectedChain,
      state.selectedDex,
    );
  };

  // HELPER 2: updateFilter
  const updateFilter = (
    partial: Partial<
      Pick<PoolStore, "selectedChain" | "selectedDex" | "search" | "filter">
    >
  ) => {
    set(partial);
    get().filterPools();
  };

  return {
    ...INITIAL_STATE,

    /* =====================================================
       DATA ACTIONS
    ===================================================== */

    setPools: (pools) => {
      const map: Record<string, PoolItem> = {};
      for (const pool of pools) {
        map[pool.poolAddress.toLowerCase()] = pool;
      }

      set({
        pools,
        poolMap: map,
        initialized: true,
        lastUpdated: Date.now(),
        error: null,
      });
      // Panggil filterPools setelah pools di-set
      get().filterPools(); 
    },

    refreshPools: (pools) => {
      const map: Record<string, PoolItem> = {};
      for (const pool of pools) {
        map[pool.poolAddress.toLowerCase()] = pool;
      }

      set({
        pools,
        poolMap: map,
        lastUpdated: Date.now(),
      });
      // Panggil filterPools setelah pools di-set
      get().filterPools();
    },

    setSelectedPool: (pool) => set({ selectedPool: pool }),
    clearSelectedPool: () => set({ selectedPool: null }),

    getPoolByAddress: (address) => {
      return get().poolMap[address.toLowerCase()];
    },

    setPosition: (position) => set({ position }),
    clearPosition: () => set({ position: null }),
    setSettings: (settings) => set({ settings }),

    /* =====================================================
       REALTIME ACTIONS
    ===================================================== */

    setRealtimePools: (incoming) =>
      set((state) => {
        const next = { ...state.realtimePools };
        let changed = false;

        for (const key in incoming) {
          const current = next[key];
          const value = incoming[key];

          if (!current || current.updatedAt !== value.updatedAt) {
            next[key] = value;
            changed = true;
          }
        }

        if (!changed) {
          return state;
        }

        return {
          realtimePools: next,
        };
      }),

    updateRealtimePool: (id, data) =>
      set((state) => {
        const current = state.realtimePools[id];

        if (!current) {
          return state;
        }

        const next = {
          ...current,
          ...data,
          updatedAt: Date.now(),
        };

        if (JSON.stringify(current) === JSON.stringify(next)) {
          return state;
        }

        return {
          realtimePools: {
            ...state.realtimePools,
            [id]: next,
          },
        };
      }),

    getRealtimePool: (id) => get().realtimePools[id],

    /* =====================================================
       FILTER ACTIONS
    ===================================================== */
    
    setSelectedChain: (selectedChain) => updateFilter({ selectedChain }),
    setSelectedDex: (selectedDex) => updateFilter({ selectedDex }),
    setSearch: (search) => updateFilter({ search }),
    setFilter: (filter) => updateFilter({ filter }),

    filterPools: () => {
      set({
        filteredPools: rebuildFilteredPools(),
      });
    },

    /* =====================================================
       UI & SYSTEM ACTIONS
    ===================================================== */

    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),

    // HELPER 6: Simple Reset
    reset: () => set(INITIAL_STATE),
  };
});