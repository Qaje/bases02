import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: false,
  template: `
    <input type="number" [value]="value" />
    <button (click)="increaseBy()">+1</button>
    <button (click)="decreaseBy()">-1</button>

    <button (click)="increaseByValue(value)">+{{ value }}</button>

    <button (click)="reset()">Reset</button>
  `,
})
export class CounterComponent implements OnInit {
  public value: number = 5;
  constructor() {}

  ngOnInit() {}

  increaseBy(): void {
    this.value += 1;
  }
  decreaseBy(): void {
    this.value -= 1;
  }
  increaseByValue(value: number): void {
    this.value += value;
  }
  reset(): void {
    console.log('Reset');
    this.value = 3;
  }
}
