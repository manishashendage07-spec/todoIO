import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {

  isInEditMode: boolean = false

  @ViewChild('todoItem') todoItem !: ElementRef
  @ViewChild('isCompleted') isCompleted !: ElementRef

  @Input() editObj !: Itodo

  @Output() emitTodoObj: EventEmitter<Itodo> = new EventEmitter()
  @Output() emitUpdateObj: EventEmitter<Itodo> = new EventEmitter()




  constructor(private _todoService: TodoService) { }

  ngOnChanges(changes: SimpleChanges): void {
    this.todoItem.nativeElement.value = this.editObj.todoItem,
      this.isCompleted.nativeElement.value = this.editObj.isComplete
    this.isInEditMode = true
  }

  ngOnInit(): void {
  }

  onTodoAdd() {

    let todoItemValue = this.todoItem.nativeElement.value
    let isCompleteValue = this.isCompleted.nativeElement.value

    if (!todoItemValue || !isCompleteValue) {
      return
    }

    let todo: Itodo = {
      todoItem: todoItemValue,
      isComplete: isCompleteValue,
      todoId: this._todoService.uniqueId()
    }
    console.log(todo);
    this.emitTodoObj.emit(todo)
    this.todoItem.nativeElement.value = ''
    this.isCompleted.nativeElement.value = ''
  }

  onTodoUpdate() {
    let UPDATE_OBJ: Itodo = {
      todoItem: this.todoItem.nativeElement.value,
      isComplete: this.editObj.isComplete,
      todoId: this.editObj.todoId,
    }
    console.log(UPDATE_OBJ);
    this.emitUpdateObj.emit(UPDATE_OBJ)
    this.todoItem.nativeElement.value = ''
    this.isCompleted.nativeElement.value = ''
    this.isInEditMode = false

  }
}
