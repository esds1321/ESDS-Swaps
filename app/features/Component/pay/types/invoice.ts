export type InvoiceStatus =
  | "draft"
  | "pending"
  | "paid"
  | "expired"
  | "cancelled";

export interface Invoice {
  id: string;

  merchantId: string;

  merchantName: string;

  description: string;

  amount: number;

  currency: string;

  token: string;

  network: string;

  qrValue?: string;

  txHash?: string;

  createdAt: string;

  expiresAt: string;

  paidAt?: string;

  status: InvoiceStatus;
}

export interface CreateInvoiceRequest {
  merchantId: string;

  merchantName: string;

  description: string;

  amount: number;

  currency: string;

  token: string;

  network: string;
}

export interface UpdateInvoiceRequest {
  description?: string;

  amount?: number;

  currency?: string;

  token?: string;

  network?: string;

  qrValue?: string;

  txHash?: string;

  expiresAt?: string;

  paidAt?: string;

  status?: InvoiceStatus;
}

export interface InvoiceResponse {
  success: boolean;

  message: string;

  invoice: Invoice;
}

export interface InvoicesResponse {
  success: boolean;

  message: string;

  invoices: Invoice[];
}

export interface InvoiceFilter {
  merchantId?: string;

  status?: InvoiceStatus;

  token?: string;

  network?: string;

  from?: string;

  to?: string;
}