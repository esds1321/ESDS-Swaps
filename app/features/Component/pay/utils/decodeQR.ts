import type {
  QRISPayload,
} from "../types/qris";

/**
 * Decode ESDS QR atau JSON QR
 */
export function decodeQR(
  value: string,
): QRISPayload | null {
  try {
    if (!value) return null;

    // ESDS URI
    if (value.startsWith("esds://pay?")) {
      const query = value.replace(
        "esds://pay?",
        "",
      );

      const params = new URLSearchParams(query);

      return {
        merchantId:
          params.get("merchantId") ?? "",

        merchantName:
          params.get("merchant") ??
          params.get("merchantName") ??
          "",

        invoiceId:
          params.get("invoice") ??
          params.get("invoiceId") ??
          "",

        amount: Number(
          params.get("amount") ?? 0,
        ),

        currency:
          params.get("currency") ??
          "IDR",

        token:
          params.get("token") ??
          "USDT",

        network:
          params.get("network") ??
          "Base",
      };
    }

    // JSON
    return JSON.parse(value) as QRISPayload;
  } catch {
    return null;
  }
}

/**
 * Encode menjadi ESDS QR URI
 */
export function encodeQR(
  payload: QRISPayload,
) {
  const params =
    new URLSearchParams();

  params.set(
    "merchantId",
    payload.merchantId,
  );

  params.set(
    "merchant",
    payload.merchantName,
  );

  params.set(
    "invoice",
    payload.invoiceId,
  );

  params.set(
    "amount",
    String(payload.amount),
  );

  params.set(
    "currency",
    payload.currency,
  );

  params.set(
    "token",
    payload.token,
  );

  params.set(
    "network",
    payload.network,
  );

  return `esds://pay?${params.toString()}`;
}

/**
 * Apakah QR ESDS
 */
export function isESDSQR(
  value: string,
) {
  return value.startsWith(
    "esds://pay?",
  );
}

/**
 * Apakah JSON QR
 */
export function isJSONQR(
  value: string,
) {
  try {
    JSON.parse(value);
    return true;
  } catch {
    return false;
  }
}

/**
 * Validasi payload
 */
export function validateQR(
  payload: QRISPayload,
) {
  return (
    payload.merchantId.length > 0 &&
    payload.invoiceId.length > 0 &&
    payload.amount > 0
  );
}