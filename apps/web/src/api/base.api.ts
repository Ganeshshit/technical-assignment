const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:4000/api"
).replace(/\/$/, "");

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export class BaseApi {
  protected getToken() {
    const storage = localStorage.getItem("auth-storage");
    if (storage) {
      const parsed = JSON.parse(storage);
      return parsed.state?.token || null;
    }
    return null;
  }

  protected getHeaders(includeAuth = true): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (includeAuth) {
      const token = this.getToken();
      if (token) headers.Authorization = `Bearer ${token}`;
    }

    return headers;
  }

  protected async request<T>(
    endpoint: string,
    options: RequestInit = {},
    timeoutMs = 15000,
  ): Promise<T> {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
          ...this.getHeaders(!endpoint.startsWith("/auth")),
          ...options.headers,
        },
        signal: controller.signal,
      });

      // 204 No Content
      if (response.status === 204) {
        return undefined as T;
      }

      const isJson = response.headers
        .get("content-type")
        ?.includes("application/json");

      const body = isJson ? await response.json().catch(() => null) : null;

      if (!response.ok) {
        const message =
          body?.error?.message || body?.message || "Request failed";

        throw new ApiError(message, response.status, body?.error?.code);
      }

      return body as T;
    } finally {
      clearTimeout(id);
    }
  }
}
