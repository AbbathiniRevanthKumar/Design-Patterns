interface Pizza {
  getCost(): number;
  getDescription(): string;
}

class PlainPizza implements Pizza {
  getCost(): number {
    return 5.0;
  }

  getDescription(): string {
    return "Pizza";
  }
}

abstract class PizzaDecorator implements Pizza {
  protected inner: Pizza;

  constructor(inner: Pizza) {
    this.inner = inner;
  }
  abstract getCost(): number;
  abstract getDescription(): string;
}

class CheeseDecorator extends PizzaDecorator {
  constructor(pizza: Pizza) {
    super(pizza);
  }

  getCost(): number {
    return this.inner.getCost() + 1.5;
  }

  getDescription(): string {
    return "Cheese " + this.inner.getDescription();
  }
}

class PepperoniDecorator extends PizzaDecorator {
  constructor(pizza: Pizza) {
    super(pizza);
  }

  getCost(): number {
    return this.inner.getCost() + 2.0;
  }

  getDescription(): string {
    return "Pepperoni " + this.inner.getDescription();
  }
}

export function pizzaShop() {
  const plainPizza: Pizza = new PlainPizza();
  console.log(`${plainPizza.getDescription()} : Rs. ${plainPizza.getCost()}/-`);

  const pepperoniChessePizza: Pizza = new PepperoniDecorator(
    new CheeseDecorator(plainPizza),
  );
  console.log(
    `${pepperoniChessePizza.getDescription()} : Rs. ${pepperoniChessePizza.getCost()}/-`,
  );
}
