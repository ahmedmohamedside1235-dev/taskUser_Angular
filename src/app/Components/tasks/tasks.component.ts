import { Component, inject, input, signal } from '@angular/core';
import { TaskComponent } from "../task/task.component";
import { NewTaskComponent } from "../new-task/new-task.component";
import { UserModel } from '../../models/user.model';
import { TaskModel } from '../../models/task.model';
import { TasksService } from '../../Services/tasks.service';
import { Action } from 'rxjs/internal/scheduler/Action';

@Component({
  selector: 'app-tasks',
  imports: [TaskComponent, NewTaskComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss',
})
export class TasksComponent {
  public userTask = input.required<UserModel>();
  private tasksService = inject(TasksService);
  public isActive = signal<boolean>(false); 
  public get getTask() {
    return this.tasksService.getTasks(this.userTask().id);
  }

  public toggleActive() {
    this.isActive.update(val=> val = !val);
  }
  public changeActive() {
    this.isActive.set(true);
  }
}
