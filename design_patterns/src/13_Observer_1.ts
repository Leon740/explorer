// Observer Contract
interface FuelObserver {
  update(level: number): void;
}

// Subject
class FuelTank {
  private level = 100;
  private observers = new Set<FuelObserver>();

  subscribe(observer: FuelObserver): void {
    this.observers.add(observer);
  }

  unsubscribe(observer: FuelObserver): void {
    this.observers.delete(observer);
  }

  notify(): void {
    for (const observer of this.observers) {
      observer.update(this.level);
    }
  }

  setLevel(level: number): void {
    this.level = level;
    this.notify();
  }
}

// Concrete Observer
class Dashboard implements FuelObserver {
  update(level: number): void {
    console.log(`Fuel level: ${level}`);
  }
}
// Concrete Observer
class WarningSystem implements FuelObserver {
  update(level: number): void {
    if (level <= 15) {
      console.log("Low fuel");
    }
  }
}

// Client
const fuelTank = new FuelTank();

const dashboard = new Dashboard();
const warningSystem = new WarningSystem();

fuelTank.subscribe(dashboard);
fuelTank.subscribe(warningSystem);

fuelTank.setLevel(10);
