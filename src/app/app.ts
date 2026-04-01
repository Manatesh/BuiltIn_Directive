import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet,NgFor,NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('BuildIn_Directive');

  student=['Tejas','Omkar','Mantesh','Sam'];

  studentData=[
    {
      name:"Mantesh",
      marks:30
       
    },
    {
      name:'Tejas',
      marks:90
    },
    {
      name:'Omkar',
      marks:70
    },
    {
      name:'Rahul',
      marks:50
    }
  ]

  login = false;
}
