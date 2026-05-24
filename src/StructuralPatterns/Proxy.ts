//rate limiter

interface ApiService {
  request(endPoint: string): string;
}

class RealApiService implements ApiService {
  request(endPoint: string): string {
    const start = Date.now();
    // console.log(start);
    
    while (Date.now() < start + 1000) {}
    return "Response from " + endPoint;
  }
}

class RateLimitingProxy implements ApiService {
  private service: ApiService;
  private timeStamps: number[] = [];
  private max_requests = 2;
  private time_window_ms = 1000;

  constructor(service: ApiService) {
    this.service = service;
  }

  request(endPoint: string): string {
    const now = Date.now();
    this.timeStamps.filter((stamp) => now - stamp <= this.time_window_ms);
    console.log(this.timeStamps);
    
    if (this.timeStamps.length >= this.max_requests) {
      return "Rate limit exceeded. Try again later.";
    }
    this.timeStamps.push(now);
    return this.service.request(endPoint);
  }
}

export const proxy_main = () => {
  const api: ApiService = new RateLimitingProxy(new RealApiService()); // Replace with RateLimitingProxy

  console.log(api.request("/users"));
  console.log(api.request("/orders"));
  console.log(api.request("/products"));
  console.log(api.request("/inventory"));
};
