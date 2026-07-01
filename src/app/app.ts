import { Component, inject, signal } from '@angular/core';
import { HeaderComponent } from "./Components/header/header.component";
import { UserComponent } from "./Components/user/user.component";
import { TasksComponent } from "./Components/tasks/tasks.component";
import { UsersService } from './Services/users.service';
import { UserModel } from './models/user.model';

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, TasksComponent, UserComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private userService = inject(UsersService);
  public users = signal<UserModel[]>(this.userService.getUser());
  public selectedUser: UserModel | null = null;

  public updateSelectedUser(user : UserModel) {
    this.selectedUser = user;
  }
}
