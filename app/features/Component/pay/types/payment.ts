export type PaymentMethod =
  | "wallet"
  | "qr"
  | "invoice";

export type PaymentType =
  | "pay"
  | "receive"
  | "refund";

export type PaymentStatus =
  | "idle"
  | "pending"
  | "confirming"
  | "success"
  | "failed"
  | "cancelled";

export interface Payment {
  /**
   * Payment Identity
   */
  id: string;

  merchantId: string;

  merchantName: string;

  invoiceId: string;

  /**
   * Amount
   */
  amount: number;

  currency: string;

  token: string;

  network: string;

  /**
   * Payment Flow
   */
  method: PaymentMethod;

  type: PaymentType;

  /**
   * Wallet
   */
  receiver?: string;

  walletAddress?: string;

  /**
   * Blockchain
   */
  txHash?: string;

  blockNumber?: number;

  explorerUrl?: string;

  /**
   * Metadata
   */
  description?: string;

  createdAt: string;

  expiresAt?: string;

  completedAt?: string;

  /**
   * Status
   */
  status: PaymentStatus;
}

export interface CreatePaymentRequest {
  merchantId: string;

  merchantName: string;

  invoiceId: string;

  amount: number;

  currency: string;

  token: string;

  network: string;

  method: PaymentMethod;

  type?: PaymentType;

  receiver?: string;

  description?: string;
}

export interface PaymentReceipt {
  paymentId: string;

  invoiceId: string;

  merchantId: string;

  merchantName: string;

  amount: number;

  currency: string;

  token: string;

  network: string;

  txHash: string;

  blockNumber?: number;

  explorerUrl?: string;

  createdAt: string;

  completedAt?: string;

  status: PaymentStatus;
}