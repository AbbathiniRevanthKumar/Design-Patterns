interface OrderCommand {
  execute(): void;
  undo(): void;
}

class Kitchen {
  prepareDish(dish: string): void {
    console.log(`Preparing : ${dish}`);
  }

  cancelDish(dish: string): void {
    console.log(`Cancelling : ${dish}`);
  }
}

class PlaceOrderCommand implements OrderCommand {
  private kitchen: Kitchen;
  private dish: string;

  constructor(kitchen: Kitchen, dish: string) {
    this.kitchen = kitchen;
    this.dish = dish;
  }

  execute(): void {
    this.kitchen.prepareDish(this.dish);
  }

  undo(): void {
    this.kitchen.cancelDish(this.dish);
  }
}

class CancelOrderCommand implements OrderCommand {
  private kitchen: Kitchen;
  private dish: string;

  constructor(kitchen: Kitchen, dish: string) {
    this.kitchen = kitchen;
    this.dish = dish;
  }

  execute(): void {
    this.kitchen.cancelDish(this.dish);
  }

  undo(): void {
    this.kitchen.prepareDish(this.dish);
  }
}

class Waiter {
  private pending: OrderCommand[] = [];
  private history: OrderCommand[] = [];

  takeOrder(command: OrderCommand): void {
    this.pending.push(command);
  }

  submitOrders(): void {
    for (const command of this.pending) {
      command.execute();
      this.history.push(command);
    }
    this.pending = [];
  }

  undoLast(): void {
    // TODO: Pop from history and call undo()
    this.history.pop()?.undo();
  }
}

export function command_main() {
  const kitchen = new Kitchen();
  const waiter = new Waiter();
  waiter.takeOrder(new PlaceOrderCommand(kitchen, "Pasta"));
  waiter.takeOrder(new PlaceOrderCommand(kitchen, "Salad"));
  waiter.submitOrders();
  waiter.takeOrder(new CancelOrderCommand(kitchen, "Salad"));
  waiter.submitOrders();
  waiter.undoLast();
}
