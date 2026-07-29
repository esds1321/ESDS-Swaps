export type QRISProvider =
  | "ESDS"
  | "MIDTRANS"
  | "XENDIT"
  | "DANA"
  | "CUSTOM";

export type QRISStatus =
  | "active"
  | "paid"
  | "expired"
  | "cancelled";

export interface QRISPayload {
  merchantId: string;

  merchantName: string;

  invoiceId: string;

  amount: number;

  currency: string;

  token: string;

  network: string;
}

export interface QRCodeData {
  id: string;

  provider: QRISProvider;

  value: string;

  image?: string;

  payload: QRISPayload;

  expiresAt?: string;

  createdAt: string;

  status: QRISStatus;
}

export interface QRScanResult {
  raw: string;

  payload: QRISPayload;

  scannedAt: string;
}

export interface CreateQRRequest {
  merchantId: string;

  merchantName: string;

  invoiceId: string;

  amount: number;

  currency: string;

  token: string;

  network: string;
}

export interface QRPaymentResult {
  success: boolean;

  transactionId: string;

  invoiceId: string;

  txHash?: string;

  message: string;
}

export interface QRISResponse {
  success: boolean;

  message: string;

  qr: QRCodeData;
}