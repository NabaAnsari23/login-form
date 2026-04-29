import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-binding-example',
  templateUrl: './binding-example.html'
})
export class BindingExampleComponent {

  constructor(private router: Router) {}

  submit() {
    this.router.navigate(['/dashboard']);
  }
}