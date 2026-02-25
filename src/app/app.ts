import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// Importing child components
import { ListComponent } from './list-component/list-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListComponent],  // Imported standalone components
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  count: number = 0; //Counter value
  hide: boolean = false; //Controls visibility

  // Toggles the hide value on image double click
  onImageDoubleClick() {
    if (this.hide === true) {
      this.hide = false;
    } else {
      this.hide = true;
    }
  }
  // Increments counter when button is clicked
  onButtonClick() {
    this.count++;
  }
}
