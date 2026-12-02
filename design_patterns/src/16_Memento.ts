// Problem
// An object needs to restore its previous state, but exposing its internal state would violate encapsulation.
// Solution
// Let the object create snapshots of its own state and restore itself from those snapshots, while a separate caretaker manages their storage.

// Memento
type SeatMemento = Readonly<{
  position: number;
  height: number;
  angle: number;
}>;

// Originator
// Creates and restores it's state.
class Seat {
  private position = 50;
  private height = 30;
  private angle = 100;

  log(): void {
    console.log(`p: ${this.position}, h: ${this.height}, a: ${this.angle}`);
  }

  adjust({ position, height, angle }: SeatMemento): void {
    this.position = position;
    this.height = height;
    this.angle = angle;

    console.log(`Adjusted`);
    this.log();
  }

  save(): SeatMemento {
    console.log("Saved");
    return Object.freeze({
      position: this.position,
      height: this.height,
      angle: this.angle,
    });
  }

  restore({ position, height, angle }: SeatMemento): void {
    this.position = position;
    this.height = height;
    this.angle = angle;

    console.log("Restored");
    this.log();
  }
}

// Caretaker
// Saves and controls snapshots.
class SeatMemory {
  private profiles = new Map<number, SeatMemento>();

  save({ profile, memento }: { profile: number; memento: SeatMemento }): void {
    this.profiles.set(profile, memento);
  }

  get(profile: number): SeatMemento | undefined {
    return this.profiles.get(profile);
  }
}

// Client
const seat = new Seat();
const seatMemory = new SeatMemory();

console.log("\n");
seat.adjust({ position: 70, height: 30, angle: 115 });
seatMemory.save({ profile: 1, memento: seat.save() });

console.log("\n");
seat.adjust({ position: 50, height: 30, angle: 100 });
seatMemory.save({ profile: 2, memento: seat.save() });

console.log("\n");
const profile_1 = seatMemory.get(1);
if (profile_1) {
  seat.restore(profile_1);
}
