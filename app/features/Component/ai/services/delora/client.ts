const BASE_URL =
  process.env.NEXT_PUBLIC_DELORA_API ??
  "https://api.delora.build";

const API_KEY =
  process.env.NEXT_PUBLIC_DELORA_API_KEY ??
  "";

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

export type QueryValue =
  | string
  | number
  | boolean
  | null
  | undefined;

/* -------------------------------------------------------------------------- */
/*                                  Headers                                   */
/* -------------------------------------------------------------------------- */

const DEFAULT_HEADERS: HeadersInit = {
  Accept: "application/json",
};

if (API_KEY) {
  (
    DEFAULT_HEADERS as Record<
      string,
      string
    >
  )["x-api-key"] = API_KEY;
}

/* -------------------------------------------------------------------------- */
/*                               Query Builder                                */
/* -------------------------------------------------------------------------- */

export function buildQuery(
  params: Record<
    string,
    QueryValue
  >
): string {
  const search =
    new URLSearchParams();

  Object.entries(params).forEach(
    ([key, value]) => {
      if (
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        search.append(
          key,
          String(value)
        );
      }
    }
  );

  return search.toString();
}

/* -------------------------------------------------------------------------- */
/*                                HTTP Client                                 */
/* -------------------------------------------------------------------------- */

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(
    `${BASE_URL}${endpoint}`,
    {
      cache: "no-store",

      ...options,

      headers: {
        ...DEFAULT_HEADERS,

        ...(options.body
          ? {
              "Content-Type":
                "application/json",
            }
          : {}),

        ...options.headers,
      },
    }
  );

  const text =
    await response.text();

  if (!response.ok) {
    console.error(
      "[DELORA ERROR]",
      response.status,
      text
    );

    throw new Error(
      `Delora API Error (${response.status})`
    );
  }

  if (!text) {
    return {} as T;
  }

  try {
    return JSON.parse(text) as T;
  } catch {
    return text as T;
  }
}

/* -------------------------------------------------------------------------- */
/*                                  Methods                                   */
/* -------------------------------------------------------------------------- */

async function get<T>(
  endpoint: string,
  params?: Record<
    string,
    QueryValue
  >
): Promise<T> {
  const qs =
    params &&
    Object.keys(params).length
      ? `?${buildQuery(params)}`
      : "";

  return request<T>(
    `${endpoint}${qs}`
  );
}

async function post<
  TResponse,
  TBody = unknown,
>(
  endpoint: string,
  body?: TBody
): Promise<TResponse> {
  return request<TResponse>(
    endpoint,
    {
      method: "POST",

      body: JSON.stringify(
        body ?? {}
      ),
    }
  );
}

/* -------------------------------------------------------------------------- */
/*                               Delora Client                                */
/* -------------------------------------------------------------------------- */

export const deloraClient = {
  get,
  post,
  request,
};

/* -------------------------------------------------------------------------- */
/*                                  Exports                                   */
/* -------------------------------------------------------------------------- */

export {
  BASE_URL,
  API_KEY,
  request,
  get,
  post,
};