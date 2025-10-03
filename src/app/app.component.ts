import { Component } from '@angular/core';

import { UsersService } from './services/users.service';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  imgParent = '';
  showImg = true;

  constructor(
    private usersService: UsersService,
    private authService: AuthService
  ) {}

  createUser() {
    this.usersService
      .create({
        avatar: 'somePic.jpg',
        email: 'test@mail.com',
        name: 'TestName',
        password: 'password',
      })
      .subscribe((rta) => console.log(rta));
  }

  login() {
    this.authService
      .login('test@mail.com', 'password')
      .subscribe((rta) => console.log(rta));
  }

  onLoaded(img: string) {}

  toggleImg() {
    this.showImg = !this.showImg;
  }
}
