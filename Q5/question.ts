// Abstract Beverage class
class Beverage {
  getDescription() {
    throw new Error("getDescription() must be implemented");
  }

  getCost() {
    throw new Error("getCost() must be implemented");
  }
}

// Base Beverage: Coffee
class Coffee extends Beverage {
  getDescription() {
    return "Coffee";
  }

  getCost() {
    return 50;
  }
}

// Sugar Decorator
class Sugar extends Beverage {
  constructor(beverage) {
    super();
    this.beverage = beverage;
  }

  getDescription() {
    return this.beverage.getDescription() + " + Sugar";
  }

  getCost() {
    return this.beverage.getCost() + 10;
  }
}

// Honey Decorator
class Honey extends Beverage {
  constructor(beverage) {
    super();
    this.beverage = beverage;
  }

  getDescription() {
    return this.beverage.getDescription() + " + Honey";
  }

  getCost() {
    return this.beverage.getCost() + 20;
  }
}

// WhippedCream Decorator
class WhippedCream extends Beverage {
  constructor(beverage) {
    super();
    this.beverage = beverage;
  }

  getDescription() {
    return this.beverage.getDescription() + " + WhippedCream";
  }

  getCost() {
    return this.beverage.getCost() + 15;
  }
}

// Test
const myDrink = new WhippedCream(new Honey(new Sugar(new Coffee())));

console.log(myDrink.getDescription());

console.log(myDrink.getCost());

