import { Component } from '@angular/core';

@Component({
  selector: 'app-heroes-hero',
  standalone: false,
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  public name: string = 'Peter Parker';
  public age:  number = 20;

  changeName(): void {
    this.name = 'ironman';
  }

  changeAge(): void {
    this.age = 45;
  }
}
