import { Injectable } from '@angular/core';
import { UserModel } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  public users: UserModel[] = [
    { id: 'u1', name: "Mohamed Atya", avatar: "user-1.jpg" },
    { id: 'u2', name: "Ahmed mohamed", avatar: "user-2.jpg" },
    { id: 'u3', name: "Sara Ahmed", avatar: "user-3.jpg" },
    { id: 'u4', name: "Shahd Sayed", avatar: "user-4.jpg" },
    { id: 'u5', name: "Amina Mohamed", avatar: "user-5.jpg" },
    { id: 'u6', name: "Asmaa Ahmed", avatar: "user-6.jpg" }
  ];

  public getUser(): UserModel[] {
    return this.users;
  }
}
