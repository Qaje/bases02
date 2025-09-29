import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  public title:   string = 'Hola Mundo';
  public counter: number = 10;
  public value:   number = 5;

  //protected readonly title = signal('bases');

  increaseBy(): void {
    this.counter += 1;
  }

  decreaseBy(): void {
    this.counter -= 1;
  }

  increaseByValue(value: number): void {
    this.counter += value;
  }

  reset(): void {
    this.counter = 10;
  }
}
