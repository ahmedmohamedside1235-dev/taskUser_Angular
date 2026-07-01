import { Injectable } from '@angular/core';
import { TaskInfoModel, TaskModel } from '../models/task.model';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  public tasks: TaskModel[] = [];

  constructor() {
    let storedDate: string = localStorage.getItem("tasks") ?? JSON.stringify([]);
    this.tasks = JSON.parse(storedDate);
    this.updateLocalStorage()
    }
  public getTasks(userId: string) {
    return this.tasks.filter(task => task.userId == userId);
  }

  public addTask(task:TaskInfoModel,userId:string) {
    let newTask: TaskModel = {
      id: new Date().getTime().toString(),
      userId: userId,
      ...task
    }
    this.tasks.push(newTask);
    this.updateLocalStorage()
  }

  public finishTask(taskId: string) {
    this.tasks = this.tasks.filter(task => task.id != taskId);
    this.updateLocalStorage()
  }

  private updateLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(this.tasks));
  }
}
