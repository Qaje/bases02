import { NgModule } from '@angular/core';
import { Hero } from './hero/hero';
import { List } from './list/list';
import { BrowserModule } from '@angular/platform-browser';

@NgModule({
  declarations: [Hero,List],
  imports: [
    BrowserModule,
  ],
  exports: [Hero,List],
})

export class HeroesModule { }
