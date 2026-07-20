/**
 * Simple token-bucket rate limiter targeting BlocketAPI's 5 req/sec limit.
 */
export class RateLimiter {
  private tokens: number;
  private lastRefill: number;
  private readonly maxTokens: number;
  private readonly refillPerMs: number;
  private queue: Array<() => void> = [];
  private processing = false;

  constructor(requestsPerSecond = 5) {
    this.maxTokens = requestsPerSecond;
    this.tokens = requestsPerSecond;
    this.refillPerMs = requestsPerSecond / 1000;
    this.lastRefill = Date.now();
  }

  private refill(): void {
    const now = Date.now();
    const elapsed = now - this.lastRefill;
    this.tokens = Math.min(this.maxTokens, this.tokens + elapsed * this.refillPerMs);
    this.lastRefill = now;
  }

  async throttle(): Promise<void> {
    return new Promise((resolve) => {
      this.queue.push(resolve);
      void this.processQueue();
    });
  }

  private async processQueue(): Promise<void> {
    if (this.processing) return;
    this.processing = true;

    while (this.queue.length > 0) {
      this.refill();
      if (this.tokens >= 1) {
        this.tokens -= 1;
        const next = this.queue.shift();
        next?.();
      } else {
        const waitMs = Math.ceil((1 - this.tokens) / this.refillPerMs);
        await new Promise((r) => setTimeout(r, waitMs));
      }
    }

    this.processing = false;
  }
}
