//tree structure

interface Menu {
  display(indent: string): void;
  getItemCount(): number;
}

class MenuItem implements Menu {
  private name: string;
  private price: number;
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  display(indent: string) {
    console.log(`${indent} ${this.name} - ${this.price}`);
  }

  getItemCount(): number {
    return 1;
  }
}

class SubMenu implements Menu {
  private name: string;
  private menus: Menu[];

  constructor(name: string) {
    this.name = name;
    this.menus = [];
  }

  display(indent: string): void {
    console.log(`${indent} ${this.name} :`);

    for (const menu of this.menus) {
      menu.display(indent) + " ";
    }
  }

  getItemCount(): number {
    let count = 0;
    for (const menu of this.menus) {
      count += menu.getItemCount();
    }
    return count;
  }

  addItem(menu: Menu): void {
    this.menus.push(menu);
  }
}

export function menuSystem() {
  const burger = new MenuItem("Burger", 8.99);
  const fries = new MenuItem("Fries", 3.99);
  const cola = new MenuItem("Cola", 1.99);
  const water = new MenuItem("Water", 0.99);

  const drinks = new SubMenu("Drinks");
  drinks.addItem(cola);
  drinks.addItem(water);

  const mainMenu = new SubMenu("Main Menu");
  mainMenu.addItem(burger);
  mainMenu.addItem(fries);
  mainMenu.addItem(drinks);

  mainMenu.display("");
  console.log("\nTotal items: " + mainMenu.getItemCount());
}
