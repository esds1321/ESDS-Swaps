export interface MidtransTransaction {
  orderId: string;

  grossAmount: number;

  customerName?: string;

  customerEmail?: string;
}

const API = "/api/midtrans";

export async function createSnapToken(
  payload: MidtransTransaction,
) {
  const res = await fetch(
    `${API}/snap`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",
      },

      body: JSON.stringify(payload),
    },
  );

  if (!res.ok) {
    throw new Error(
      "Unable to create Snap token.",
    );
  }

  return res.json();
}

export async function getTransactionStatus(
  orderId: string,
) {
  const res = await fetch(
    `${API}/status/${orderId}`,
  );

  if (!res.ok) {
    throw new Error(
      "Unable to fetch transaction status.",
    );
  }

  return res.json();
}

export async function cancelTransaction(
  orderId: string,
) {
  const res = await fetch(
    `${API}/cancel/${orderId}`,
    {
      method: "POST",
    },
  );

  if (!res.ok) {
    throw new Error(
      "Unable to cancel transaction.",
    );
  }

  return res.json();
}