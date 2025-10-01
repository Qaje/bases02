import { NgModule } from '@angular/core';
import { Hero } from './hero/hero';
import { List } from './list/list';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [Hero,List],
  imports: [
    // BrowserModule,
    CommonModule


  ],
  exports: [Hero,List],
})

export class HeroesModule { }
