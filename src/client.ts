import { RateLimiter } from './rateLimiter.js';
import type {
  BoatSearchParams,
  CarSearchParams,
  GetAdParams,
  McSearchParams,
  SearchParams,
} from './types.js';

const BASE_URL = 'https://blocket-api.se/v1';
const REQUEST_TIMEOUT_MS = 30_000;

export class BlocketApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly body?: unknown,
  ) {
    super(message);
    this.name = 'BlocketApiError';
  }
}

function appendParam(
  params: URLSearchParams,
  key: string,
  value: string | number | undefined | null,
): void {
  if (value === undefined || value === null || value === '') return;
  params.append(key, String(value));
}

function appendArray(
  params: URLSearchParams,
  key: string,
  values: readonly string[] | undefined,
): void {
  if (!values?.length) return;
  for (const v of values) {
    params.append(key, v);
  }
}

export class BlocketClient {
  private readonly rateLimiter: RateLimiter;

  constructor(requestsPerSecond = 5) {
    this.rateLimiter = new RateLimiter(requestsPerSecond);
  }

  async search(params: SearchParams): Promise<unknown> {
    const qs = new URLSearchParams();
    appendParam(qs, 'query', params.query);
    appendParam(qs, 'page', params.page);
    appendParam(qs, 'sort_order', params.sort_order);
    appendArray(qs, 'locations', params.locations);
    appendParam(qs, 'category', params.category);
    appendParam(qs, 'sub_category', params.sub_category);
    return this.get(`/search?${qs.toString()}`);
  }

  async searchCars(params: CarSearchParams): Promise<unknown> {
    const qs = new URLSearchParams();
    appendParam(qs, 'query', params.query);
    appendParam(qs, 'page', params.page);
    appendParam(qs, 'sort_order', params.sort_order);
    appendArray(qs, 'locations', params.locations);
    appendArray(qs, 'models', params.models);
    appendParam(qs, 'price_from', params.price_from);
    appendParam(qs, 'price_to', params.price_to);
    appendParam(qs, 'year_from', params.year_from);
    appendParam(qs, 'year_to', params.year_to);
    appendParam(qs, 'milage_from', params.milage_from);
    appendParam(qs, 'milage_to', params.milage_to);
    appendArray(qs, 'colors', params.colors);
    appendArray(qs, 'transmissions', params.transmissions);
    appendArray(qs, 'wheel_drive', params.wheel_drive);
    appendParam(qs, 'horsepower_from', params.horsepower_from);
    appendParam(qs, 'horsepower_to', params.horsepower_to);
    appendParam(qs, 'org_id', params.org_id);
    return this.get(`/search/car?${qs.toString()}`);
  }

  async searchBoats(params: BoatSearchParams): Promise<unknown> {
    const qs = new URLSearchParams();
    appendParam(qs, 'query', params.query);
    appendParam(qs, 'page', params.page);
    appendParam(qs, 'sort_order', params.sort_order);
    appendArray(qs, 'types', params.types);
    appendArray(qs, 'locations', params.locations);
    appendParam(qs, 'price_from', params.price_from);
    appendParam(qs, 'price_to', params.price_to);
    appendParam(qs, 'length_from', params.length_from);
    appendParam(qs, 'length_to', params.length_to);
    appendParam(qs, 'org_id', params.org_id);
    return this.get(`/search/boat?${qs.toString()}`);
  }

  async searchMc(params: McSearchParams): Promise<unknown> {
    const qs = new URLSearchParams();
    appendParam(qs, 'query', params.query);
    appendParam(qs, 'page', params.page);
    appendParam(qs, 'sort_order', params.sort_order);
    appendArray(qs, 'models', params.models);
    appendArray(qs, 'types', params.types);
    appendArray(qs, 'locations', params.locations);
    appendParam(qs, 'price_from', params.price_from);
    appendParam(qs, 'price_to', params.price_to);
    appendParam(qs, 'engine_volume_from', params.engine_volume_from);
    appendParam(qs, 'engine_volume_to', params.engine_volume_to);
    appendParam(qs, 'org_id', params.org_id);
    return this.get(`/search/mc?${qs.toString()}`);
  }

  async getAd(params: GetAdParams): Promise<unknown> {
    const qs = new URLSearchParams();
    appendParam(qs, 'id', params.id);
    return this.get(`/ad/${params.type}?${qs.toString()}`);
  }

  private async get(path: string): Promise<unknown> {
    await this.rateLimiter.throttle();

    const url = `${BASE_URL}${path}`;
    console.error(`[BlocketClient] GET ${url}`);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(url, {
        headers: {
          Accept: 'application/json',
          'User-Agent': 'blocket-mcp/0.1.0',
        },
        signal: controller.signal,
      });

      if (response.status === 429) {
        throw new BlocketApiError(
          'Rate limit exceeded (429). BlocketAPI allows 5 requests/second — wait a moment and retry.',
          429,
        );
      }

      if (response.status === 422) {
        const body = await response.json().catch(() => ({}));
        throw new BlocketApiError(
          `Validation error (422): ${JSON.stringify(body)}`,
          422,
          body,
        );
      }

      if (!response.ok) {
        const text = await response.text().catch(() => '');
        throw new BlocketApiError(
          `HTTP ${response.status}: ${response.statusText}${text ? ` — ${text}` : ''}`,
          response.status,
        );
      }

      return await response.json();
    } catch (err) {
      if (err instanceof BlocketApiError) throw err;
      if (err instanceof Error && err.name === 'AbortError') {
        throw new BlocketApiError(`Request timed out after ${REQUEST_TIMEOUT_MS}ms`);
      }
      throw new BlocketApiError(
        err instanceof Error ? err.message : String(err),
      );
    } finally {
      clearTimeout(timeoutId);
    }
  }
}

export const blocketClient = new BlocketClient();
