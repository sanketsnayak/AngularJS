import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {todo} from '../../todo'
import {TodoItem } from "../todo-item/todo-item"
@Component({
  selector: 'app-todos',
  imports: [CommonModule,TodoItem],
  templateUrl: './todos.html',
  styleUrl: './todos.css'
})
export class Todos {
  todos:todo[];
  constructor(){
    this.todos=[
      {
        sno:1,
        title:"Tabla practice",
        desc:"practice at 20:20",
        active:true
      },
      {
        sno:2,
        title:"Tabla practice",
        desc:"practice at 20:20",
        active:true
      },
      {
        sno:3,
        title:"Tabla practice",
        desc:"practice at 20:20",
        active:true
      }
    ]
  }
}
