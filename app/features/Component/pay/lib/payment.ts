export interface PaymentRequest {
  invoiceId: string;

  merchantId: string;

  amount: number;

  currency: string;

  token: string;

  network: string;
}

export interface PaymentResponse {
  success: boolean;

  txHash?: string;

  paymentId?: string;

  message?: string;
}

const API = "/api/pay";

export async function createPayment(
  payload: PaymentRequest,
): Promise<PaymentResponse> {
  const res = await fetch(API, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(
      "Unable to create payment.",
    );
  }

  return res.json();
}

export async function getPayment(
  paymentId: string,
) {
  const res = await fetch(
    `${API}/${paymentId}`,
  );

  if (!res.ok) {
    throw new Error(
      "Unable to fetch payment.",
    );
  }

  return res.json();
}

export async function cancelPayment(
  paymentId: string,
) {
  const res = await fetch(
    `${API}/${paymentId}`,
    {
      method: "DELETE",
    },
  );

  if (!res.ok) {
    throw new Error(
      "Unable to cancel payment.",
    );
  }

  return res.json();
}