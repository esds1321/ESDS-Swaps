export type MerchantCategory =
  | "Retail"
  | "Restaurant"
  | "Coffee Shop"
  | "E-Commerce"
  | "Gaming"
  | "Travel"
  | "Healthcare"
  | "Education"
  | "Entertainment"
  | "Other";

export interface Merchant {
  id: string;

  name: string;

  category: MerchantCategory;

  description?: string;

  logo?: string;

  banner?: string;

  location: string;

  address?: string;

  website?: string;

  email?: string;

  phone?: string;

  walletAddress?: string;

  avatar?: string;

  verified: boolean;

  online: boolean;

  acceptingPayments: boolean;

  supportedNetworks: string[];

  supportedTokens: string[];

  createdAt: string;

  updatedAt?: string;
}

export interface MerchantProfile {
  merchant: Merchant;

  totalPayments: number;

  totalVolume: number;

  totalInvoices: number;

  joinedAt: string;
}

export interface CreateMerchantRequest {
  name: string;

  category: MerchantCategory;

  description?: string;

  location: string;

  address?: string;

  website?: string;

  email?: string;

  phone?: string;

  walletAddress?: string;
}

export interface UpdateMerchantRequest {
  name?: string;

  category?: MerchantCategory;

  description?: string;

  logo?: string;

  banner?: string;

  avatar?: string;

  location?: string;

  address?: string;

  website?: string;

  email?: string;

  phone?: string;

  walletAddress?: string;

  verified?: boolean;

  online?: boolean;

  acceptingPayments?: boolean;

  supportedNetworks?: string[];

  supportedTokens?: string[];
}

export interface MerchantResponse {
  success: boolean;

  message: string;

  merchant: Merchant;
}

export interface MerchantsResponse {
  success: boolean;

  message: string;

  merchants: Merchant[];
}

export interface MerchantFilter {
  category?: MerchantCategory;

  verified?: boolean;

  online?: boolean;

  acceptingPayments?: boolean;

  keyword?: string;
}