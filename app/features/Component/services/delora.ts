const API = process.env.NEXT_PUBLIC_DELORA_API?.replace(/\/$/, "");

const API_KEY = process.env.NEXT_PUBLIC_DELORA_API_KEY;

const REQUEST_TIMEOUT = 30000;

function getHeaders(): HeadersInit {
  return {
    Accept: "application/json",
    "Content-Type": "application/json",

    ...(API_KEY
      ? {
          "x-api-key": API_KEY,
        }
      : {}),
  };
}

function buildUrl(endpoint: string) {
  if (!API) {
    throw new Error("NEXT_PUBLIC_DELORA_API is missing");
  }

  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  return `${API}${path}`;
}

// PERBAIKAN: Menambahkan `| null` pada kembalian agar aman saat rute tidak ada
async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(buildUrl(endpoint), {
      ...options,
      signal: controller.signal,
      cache: "no-store",

      headers: {
        ...getHeaders(),
        ...(options?.headers ?? {}),
      },
    });

    const text = await response.text();

    if (!response.ok) {
      // PERBAIKAN: Tangkap error khusus "No adapters" dan kembalikan null
      // Ini mencegah aplikasi Anda Crash/Error merah di console
      if (text.includes("No adapters available")) {
        console.warn("[Delora] Rute tidak tersedia untuk pasangan token ini.");
        return null;
      }

      console.error("[Delora]", response.status, text);

      throw new Error(text || `Request failed (${response.status})`);
    }

    if (!text) {
      return {} as T;
    }

    try {
      return JSON.parse(text) as T;
    } catch {
      return (text as unknown) as T;
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new Error("Request timeout");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export async function deloraGet<T>(endpoint: string): Promise<T | null> {
  return request<T>(endpoint, {
    method: "GET",
  });
}

export async function deloraPost<T>(
  endpoint: string,
  body: unknown
): Promise<T | null> {
  return request<T>(endpoint, {
    method: "POST",
    body: JSON.stringify(body),
  });
}

export async function deloraPut<T>(
  endpoint: string,
  body: unknown
): Promise<T | null> {
  return request<T>(endpoint, {
    method: "PUT",
    body: JSON.stringify(body),
  });
}

export async function deloraDelete<T>(endpoint: string): Promise<T | null> {
  return request<T>(endpoint, {
    method: "DELETE",
  });
}