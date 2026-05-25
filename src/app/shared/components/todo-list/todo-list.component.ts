import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() getTodo !: Itodo[]

  @Output() emitEditObj : EventEmitter<Itodo>=new EventEmitter()
  @Output() emitRemove : EventEmitter<string>=new EventEmitter()


  constructor() { }

  ngOnInit(): void {
  }

  onEditTodo(todo:Itodo){
    this.emitEditObj.emit(todo)
  }

  onRemoveTodo(id:string){
    this.emitRemove.emit(id)
  }
 


}
