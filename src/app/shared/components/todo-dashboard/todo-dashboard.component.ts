import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {
  
  editObj !:Itodo

  constructor() { }

  ngOnInit(): void {
  }

  
 todosArr : Itodo[]=[
  {
    todoItem: "Learn Angular",
    todoId: "TD101",
    isComplete: false
  },

  {
    todoItem: "Complete TypeScript Practice",
    todoId: "TD102",
    isComplete: true
  },

  {
    todoItem: "Build Todo App",
    todoId: "TD103",
    isComplete: false
  }
];

  onTodoAdded(todo: Itodo) {
    this.todosArr.push(todo)
  }

  onTodoEdit(edit:Itodo){
    this.editObj=edit
  }

  onTodoUpdate(update:Itodo){
    let getIndex=this.todosArr.findIndex(t=>t.todoId===update.todoId)
    this.todosArr[getIndex]=update
  }

  onTodoRemove(remove:string){
    let getIn=this.todosArr.findIndex(t=>t.todoId===remove)
    this.todosArr.splice(getIn,1)
  }

}
