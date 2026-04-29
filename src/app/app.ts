import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule} from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
imports: [
  BrowserModule,
  FormsModule
]

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppModule {
  protected readonly title = signal('Naba@123');
}
