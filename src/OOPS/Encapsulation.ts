class TemperatureSensor {
  private readings: number[] = [];

  addReadingValue(value: number): void {
    if (value >= -50 && value <= 150) {
      this.readings.push(value);
      return;
    }
    console.log("Reading is out of range");
  }

  getAverage(): number {
    if (this.readings.length == 0) return 0;
    let avg = 0;
    for (let i = 0; i < this.readings.length; i++) {
      avg += this.readings[i];
    }
    avg = avg / this.readings.length;
    return Number(avg.toFixed(2));
  }

  getReadingsCount(): number {
    return this.readings.length;
  }

  getReadings(): number[] {
    const cpReadings: number[] = [...this.readings];
    return cpReadings;
  }
}

export const tempSensor = (): void => {
  const sensor = new TemperatureSensor();
  sensor.addReadingValue(22.5);
  sensor.addReadingValue(23.1);
  sensor.addReadingValue(200.0); // Should be rejected
  sensor.addReadingValue(-10.0);
  const readings = sensor.getReadings();
  console.log(readings);
  readings.push(20);
  console.log(sensor.getReadings());

  console.log(`Count: ${sensor.getReadingsCount()}`); // 3
  console.log(`Average: ${sensor.getAverage()}`); // 11.87
};

class ShoppingCart {
  private items: Map<string, number> = new Map();
  private isDiscountApplied: boolean = false;
  private isCheckedOut: boolean = false;

  addItem(name: string, price: number): void {
    if (this.isCheckedOut) return;

    const items = this.items;
    items.set(name, (items.get(name) || 0) + price);
  }

  applyDiscount(code: string): boolean {
    if (this.isCheckedOut || this.isDiscountApplied || code != "SAVE10")
      return false;
    this.isDiscountApplied = true;
    return true;
  }

  getTotal(): number {
    const items = this.items;
    let total = 0;
    items.forEach((value, key) => {
      total += value;
    });

    if (this.isDiscountApplied) {
      total = total - total * 0.1;
    }

    return total;
  }

  checkout(): void {
    if (this.items.size == 0 || this.isCheckedOut) return;
    this.isCheckedOut = true;
  }
}

export const ShoppingCartService = (): void => {
  const cart = new ShoppingCart();
  cart.addItem("Laptop", 999.99);
  cart.addItem("Mouse", 29.99);

  console.log(`Total: $${cart.getTotal().toFixed(2)}`); // 1029.98

  console.log(`Discount: ${cart.applyDiscount("SAVE10")}`); // true
  console.log(`Total: $${cart.getTotal().toFixed(2)}`); // 926.98

  console.log(`Discount: ${cart.applyDiscount("SAVE10")}`);
};
