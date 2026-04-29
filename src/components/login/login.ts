import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  email = '';
  password = '';
  
  constructor(@Inject(Router) private router: Router) {}
  
  onSubmit() {
    console.log(this.email);
    this.router.navigate(['/dashboard'], {
      queryParams: { email: this.email }
    });
  }
}

