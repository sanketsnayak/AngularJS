import { Component, Input } from '@angular/core';
import { todo } from '../../todo';
@Component({
  selector: 'app-todo-item',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.css'
})
export class TodoItem {
  @Input() Todo!: todo;
}
