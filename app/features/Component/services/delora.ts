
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

function buildUrl(endpoint: string): string {
  if (!API) {
    throw new Error("NEXT_PUBLIC_DELORA_API is missing");
  }

  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  return `${API}${path}`;
}

async function request<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T | null> {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT);

  const url = buildUrl(endpoint);

  try {
    const response = await fetch(url, {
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
      let errorMessage = text;

      try {
        const errorData = JSON.parse(text);

        errorMessage =
          errorData.message ||
          errorData.error ||
          text;
      } catch {
        // Keep raw response text.
      }

      // Unsupported route / adapter.
      if (
        text.toLowerCase().includes("no adapters available")
      ) {
        console.warn(
          "[Delora] No adapters available for this token pair."
        );

        return null;
      }

      // Validation errors.
      if (response.status === 400) {
        console.error("[Delora] Validation error:", {
          endpoint,
          status: response.status,
          body: text,
        });

        throw new Error(
          `Delora validation error: ${errorMessage}`
        );
      }

      console.error("[Delora] API error:", {
        endpoint,
        status: response.status,
        body: text,
      });

      throw new Error(
        errorMessage || `Request failed (${response.status})`
      );
    }

    if (!text) {
      return {} as T;
    }

    try {
      return JSON.parse(text) as T;
    } catch {
      return text as unknown as T;
    }
  } catch (error) {
    if (
      error instanceof DOMException &&
      error.name === "AbortError"
    ) {
      throw new Error("Delora request timeout");
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

export async function deloraGet<T>(
  endpoint: string
): Promise<T | null> {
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

export async function deloraDelete<T>(
  endpoint: string
): Promise<T | null> {
  return request<T>(endpoint, {
    method: "DELETE",
  });
}
