class Counter {
  private count: number = 0;
  private static instance: Counter;

  private constructor() {}
  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }

  getCount(): number {
    return this.count;
  }

  static getInstance(): Counter {
    if (!Counter.instance) {
      Counter.instance = new Counter();
    }
    return Counter.instance;
  }
}

export const countingManager = () => {
  const c1 = Counter.getInstance();
  const c2 = Counter.getInstance();
  console.log("Same instance:", c1 === c2);
  for (let i = 0; i < 5; i++) {
    c1.increment();
    c2.increment();
  }
  console.log("Count after 5 increments:", c1.getCount());
};
