import { Component, inject, input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { TasksService } from '../../Services/tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.component.html',
  styleUrl: './new-task.component.scss',
})
export class NewTaskComponent {
  public cancelShowPopup = output<boolean>()
  public taskService = inject(TasksService);
  public userId = input.required<string>()
  public fireEventCancel() {
    this.cancelShowPopup.emit(false);
  }

  public addTask(form: NgForm) {  
    if (form.invalid) return;
    this.taskService.addTask(form.value, this.userId());
    this.fireEventCancel()
  }
}
