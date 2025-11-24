// Abstract Beverage class
class Beverage {
  getDescription() {
    throw new Error("getDescription() must be implemented");
  }
  getCost() {
    throw new Error("getCost() must be implemented");
  }
}

// Base Beverage: Espresso
class Espresso extends Beverage {
  getDescription() {
    return "Espresso";
  }
  getCost() {
    return 80;
  }
}

// Base Beverage: LemonTea
class LemonTea extends Beverage {
  getDescription() {
    return "LemonTea";
  }
  getCost() {
    return 40;
  }
}

// Decorator: Sugar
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

// Decorator: Honey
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

// Decorator: WhippedCream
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


const order1 = new Honey(new WhippedCream(new Espresso()));
const order2 = new Sugar(new Sugar(new LemonTea()));


console.log("Order 1:", order1.getDescription());

console.log("Cost 1: ₹", order1.getCost());


console.log("Order 2:", order2.getDescription());

console.log("Cost 2: ₹", order2.getCost());

