import { Component, inject, input } from '@angular/core';
import { TaskModel } from '../../models/task.model';
import { DatePipe } from '@angular/common';
import { TasksService } from '../../Services/tasks.service';

@Component({
  selector: 'app-task',
  imports: [DatePipe],
  templateUrl: './task.component.html',
  styleUrl: './task.component.scss',
})
export class TaskComponent {
  public task = input.required<TaskModel>()
  public taskService = inject(TasksService);

  public completeTask(taskId :string) {
    this.taskService.finishTask(taskId);
  }
}
