import type { ChainInfo } from "@/app/types/chain";

/* -------------------------------------------------------------------------- */
/*                                   Common                                   */
/* -------------------------------------------------------------------------- */

export interface ChainSelectProps {
  selectedChainId: number;
  onSelect: (chain: ChainInfo) => void;
}

export interface ChainModalBaseProps extends ChainSelectProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Header                                    */
/* -------------------------------------------------------------------------- */

export interface ChainHeaderProps {
  onClose: () => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Search                                    */
/* -------------------------------------------------------------------------- */

export interface ChainSearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

/* -------------------------------------------------------------------------- */
/*                                  Sidebar                                   */
/* -------------------------------------------------------------------------- */

export interface ChainSidebarProps extends ChainSelectProps {
  chains: ChainInfo[];
}

/* -------------------------------------------------------------------------- */
/*                                   Group                                    */
/* -------------------------------------------------------------------------- */

export interface ChainGroupProps extends ChainSelectProps {
  title: string;
  chains: ChainInfo[];
  emptyMessage?: string;
}

/* -------------------------------------------------------------------------- */
/*                                    List                                    */
/* -------------------------------------------------------------------------- */

export interface ChainListProps extends ChainSelectProps {
  popularChains: ChainInfo[];
  allChains: ChainInfo[];
}

/* -------------------------------------------------------------------------- */
/*                                    Item                                    */
/* -------------------------------------------------------------------------- */

export interface ChainItemProps {
  chain: ChainInfo;
  selected?: boolean;
  onClick: (chain: ChainInfo) => void;
}

/* -------------------------------------------------------------------------- */
/*                                  Selector                                  */
/* -------------------------------------------------------------------------- */

export interface ChainSelectorProps {
  value: ChainInfo;
  onChange: (chain: ChainInfo) => void;
}