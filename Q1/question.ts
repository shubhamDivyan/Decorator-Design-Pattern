// Abstract class
class Beverage {
  getDescription() {
    throw new Error("getDescription() must be implemented");
  }

  getCost() {
    throw new Error("getCost() must be implemented");
  }
}

// Subclass
class GreenTea extends Beverage {
  getDescription() {
    return "Green Tea";
  }

  getCost() {
    return 40;
  }
}

// Test
const tea = new GreenTea();
console.log(tea.getDescription()); 
console.log(tea.getCost());       
