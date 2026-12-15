import { Component, computed, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { EmployeeDetails } from '../../models/EmployeeDetails';



@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee implements OnInit {
  emp: WritableSignal<EmployeeDetails> = signal({} as EmployeeDetails);

  randomName: WritableSignal<String> = signal('Hello Saurabh');
  age: WritableSignal<number> = signal(25);

  private readonly randomNames = ['John', 'Jane', 'Alice', 'Bob', 'Charlie', 'David', 'Eva', 'Frank', 'Grace', 'Hannah'];

  ngOnInit() {
    this.emp.set({
      name: 'John Doe',
      email: 'john.doe@example.com',
      designation: 'Software Engineer',
      salary: 50000
    });
  }

  changeName() {
    const randomName = this.randomNames[Math.floor(Math.random() * this.randomNames.length)];

    this.randomName.set(`Hello ${randomName}`);
  }

  incrementAge() {
    this.age.update((currentAge) => currentAge + 1);
  }

  updateSalary(newSalary: number) {
    this.emp.update((currentEmp) => ({
      ...currentEmp,
      salary: newSalary
    }));
  }

  salary_with_bonus : Signal<number> = computed(() => {
    const currentSalary = this.emp().salary;
    const bonus = currentSalary * 0.1;
    return currentSalary + bonus;
  });
}
