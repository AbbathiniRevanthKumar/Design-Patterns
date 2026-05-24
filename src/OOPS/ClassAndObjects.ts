class FoodOrder {
  private orderId: string;
  private customerName: string;
  private items: string[];
  private totalAmount: number;
  private isPlaced: boolean;

  constructor(orderId: string, customerName: string) {
    this.orderId = orderId;
    this.customerName = customerName;
    this.items = [];
    this.totalAmount = 0;
    this.isPlaced = false;
  }

  addItem(item: string, price: number): void {
    if (this.isPlaced) {
      console.log("Cannot Modify order after placed!");
      return;
    }
    this.items.push(item);
    this.totalAmount = this.totalAmount + price;
  }

  placeOrder(): void {
    if (this.isPlaced) {
      console.log(`Order already placed with order Id : ${this.orderId}`);
      return;
    }
    console.log(`Placing order : ${this.orderId}`);
    this.isPlaced = true;
  }

  displayOrder(): void {
    const status = this.isPlaced ? "PLACED" : "PENDING";
    console.log(`Order ${this.orderId} (${this.customerName}) - ${status}`);
    for (const item of this.items) {
      console.log(`  - ${item}`);
    }
    console.log(`  Total: $${this.totalAmount.toFixed(2)}`);
  }
}

export const orderService = () => {
  const orderA = new FoodOrder("1", "Revanth");
  const orderB = new FoodOrder("2", "Shiva");

  orderA.addItem("cake", 20.2);
  orderB.addItem("chicken", 60.5);
  orderA.addItem("water", 10);
  orderA.addItem("sprite", 40);
  orderB.addItem("rice", 300);
  orderA.placeOrder();
  orderA.addItem("sweet", 40);
  orderB.displayOrder();
  orderA.displayOrder();
};

class BankAccount {
  private accountOwner: string;
  private accountNumber: string;
  private balance: number;

  constructor(accountNumber: string, accountOwner: string) {
    this.accountNumber = accountNumber;
    this.accountOwner = accountOwner;
    this.balance = 0;
  }

  deposit(amount: number): void {
    if (amount < 0) {
      console.log("Deposit valid amount!");
      return;
    }

    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (amount > this.balance) {
      console.log("Low balance!");
      return;
    }
    console.log(`Withdrawing amount : ${amount}`);
    this.balance -= amount;
  }

  getBalance(): void {
    console.log(
      `Account Details : A/C No -  ${this.accountNumber} - Owner :  ${this.accountOwner}`,
    );
    console.log(`Balance : Rs. ${this.balance}`);
    return;
  }
}

export const BankAccountService = () => {
  const revanthAccount = new BankAccount("A12345", "Revanth");
  const revanthKumarAccount = new BankAccount("A12347", "Kumar");

  revanthAccount.deposit(20);
  revanthAccount.withdraw(30);
  revanthAccount.getBalance();

  revanthKumarAccount.deposit(100);
  revanthKumarAccount.withdraw(20);
  revanthKumarAccount.getBalance();
};
