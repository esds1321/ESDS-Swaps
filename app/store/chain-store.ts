import { create } from "zustand";
import {
  persist,
  createJSONStorage,
} from "zustand/middleware";

import { CHAINS } from "@/app/configs/chains";
import { ChainInfo } from "@/app/types/chain";

const defaultFromChain =
  CHAINS[0];

const defaultToChain =
  CHAINS[1] ?? CHAINS[0];

function getChain(
  id?: number
): ChainInfo {
  return (
    CHAINS.find(
      (chain) => chain.id === id
    ) ?? defaultFromChain
  );
}

interface ChainStore {
  fromChain: ChainInfo;

  toChain: ChainInfo;

  setFromChain: (
    chain: ChainInfo
  ) => void;

  setToChain: (
    chain: ChainInfo
  ) => void;

  swapChains: () => void;

  resetChains: () => void;

  isSameChain: (
    a?: ChainInfo,
    b?: ChainInfo
  ) => boolean;
}

export const useChainStore =
  create<ChainStore>()(
    persist(
      (set, get) => ({
        fromChain:
          defaultFromChain,

        toChain:
          defaultToChain,

        setFromChain: (
          chain
        ) => {
          set({
            fromChain:
              getChain(chain.id),
          });
        },

        setToChain: (
          chain
        ) => {
          set({
            toChain:
              getChain(chain.id),
          });
        },

        swapChains: () => {
          set((state) => ({
            fromChain:
              state.toChain,
            toChain:
              state.fromChain,
          }));
        },

        resetChains: () =>
          set({
            fromChain:
              defaultFromChain,

            toChain:
              defaultToChain,
          }),

        isSameChain: (
          a,
          b
        ) =>
          !!a &&
          !!b &&
          a.id === b.id,
      }),

      {
        name:
          "chain-store",

        storage:
          createJSONStorage(
            () => localStorage
          ),

        partialize: (
          state
        ) => ({
          fromChain: {
            id: state.fromChain.id,
          },

          toChain: {
            id: state.toChain.id,
          },
        }),

        merge: (
          persisted,
          current
        ) => {
          const data =
            persisted as {
              fromChain?: {
                id: number;
              };

              toChain?: {
                id: number;
              };
            };

          return {
            ...current,

            fromChain:
              getChain(
                data.fromChain?.id
              ),

            toChain:
              getChain(
                data.toChain?.id
              ),
          };
        },
      }
    )
  );