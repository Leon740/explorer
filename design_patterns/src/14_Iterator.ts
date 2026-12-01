const CARS = ["Audi A6", "Audi SQ5"];

// JS

// Symbol.iterator
const iterator = CARS[Symbol.iterator]();
console.log("\n");
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

// for...of
console.log("\n");
for (const car of CARS) {
  console.log(car);
}

// Generator
function* getCars() {
  for (const car of CARS) {
    yield car;
  }
}
const generator = getCars();
console.log("\n");
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());

// Problem
// Accessing elements of a collection directly exposes its internal structure and couples the client to a specific traversal mechanism.
class CarCollection_Problem {
  cars = CARS;
}
const carCollection_Problem = new CarCollection_Problem();
console.log("\n");
for (let i = 0; i < carCollection_Problem.cars.length; i++) {
  console.log(carCollection_Problem.cars[i]);
}

// Solution
// Extract traversal logic and traversal state into a separate iterator object that provides a common interface for accessing elements sequentially.
interface CarCollectionIterator<T> {
  hasNext(): boolean;
  next(): T;
}

class CarIterator implements CarCollectionIterator<string> {
  private index = 0;

  constructor(private cars: readonly string[]) {}

  hasNext(): boolean {
    return this.index < this.cars.length;
  }

  next(): string {
    if (!this.hasNext()) {
      throw new Error("No more elements");
    }

    return this.cars[this.index++];
  }
}

class CarCollection_Solution {
  private cars = CARS;

  createIterator(): CarCollectionIterator<string> {
    return new CarIterator(this.cars);
  }
}

const carCollection_Solution = new CarCollection_Solution();
const carIterator = carCollection_Solution.createIterator();

console.log("\n");
while (carIterator.hasNext()) {
  console.log(carIterator.next());
}
