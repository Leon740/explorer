// Problem
// Multiple objects communicate directly with each other, creating complex dependencies and tight coupling.

// class Engine {
//   constructor(
//     private dashboard: Dashboard,
//     private transmission: Transmission,
//     private climateControl: ClimateControl,
//   ) {}

//   start(): void {
//     console.log('Engine started');

//     this.dashboard.showEngineStatus();
//     this.transmission.enable();
//     this.climateControl.activate();
//   }
// }
// class Transmission {
//   constructor(
//     private dashboard: Dashboard,
//     private parkingBrake: ParkingBrake,
//   ) {}

//   shiftToDrive(): void {
//     this.parkingBrake.release();
//     this.dashboard.showGear('D');
//   }
// }

// Solution
// Introduce a mediator that encapsulates and coordinates communication between these objects, reducing their direct dependencies.

enum Event {
  "START_ENGINE" = "START_ENGINE",
  "SELECT_DRIVE" = "SELECT_DRIVE",
}

// Mediator Contract
interface CarMediator {
  notify(event: Event): void;
}

// Colleagues
class Engine {
  constructor(private mediator: CarMediator) {}

  start(): void {
    this.mediator.notify(Event.START_ENGINE);
    console.log("Engine started");
  }
}
class Transmission {
  constructor(private mediator: CarMediator) {}

  shiftToDrive(): void {
    this.mediator.notify(Event.SELECT_DRIVE);
    console.log("Transmission: Drive");
  }
}
class Dashboard {
  showEngineStatus(): void {
    console.log("Dashboard: engine running");
  }
  showGear(gear: string): void {
    console.log(`Dashboard: Gear ${gear}`);
  }
}
class ClimateControl {
  activate(): void {
    console.log("Climate control activated");
  }
}

// Concrete Mediator
class CarController implements CarMediator {
  constructor(
    private dashboard: Dashboard,
    private climateControl: ClimateControl,
  ) {}

  notify(event: Event): void {
    switch (event) {
      case Event.START_ENGINE:
        this.dashboard.showEngineStatus();
        this.climateControl.activate();
        break;
      case Event.SELECT_DRIVE:
        this.dashboard.showGear("D");
        break;
    }
  }
}

const dashboard = new Dashboard();
const climateControl = new ClimateControl();

const mediator = new CarController(dashboard, climateControl);

const engine = new Engine(mediator);
const transmission = new Transmission(mediator);
engine.start();
transmission.shiftToDrive();
