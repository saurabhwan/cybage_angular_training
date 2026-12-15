import { Component } from '@angular/core';
import { ReactiveFormsModule, AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { InvestmentService } from '../services/investment.service';
import { Investment } from '../model/investments.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-investment',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './create-investment.component.html',
  styleUrl: './create-investment.component.css'
})
export class CreateInvestmentComponent {
  ALLOWED_TYPES = ['Stocks', 'Bonds', 'Gold', 'Mutual Fund', 'FD'];

  investmentForm = this.fb.nonNullable.group({
    id: this.fb.nonNullable.control<number>(0, [Validators.required, Validators.min(1)]),
    name: this.fb.nonNullable.control<string>('', [Validators.required, Validators.minLength(3)]),
    type: this.fb.nonNullable.control<string>('', [Validators.required, this.allowedValues(this.ALLOWED_TYPES)]),
    amount: this.fb.nonNullable.control<number>(0, [Validators.required]),
    purchaseDate: this.fb.nonNullable.control<string>('', [Validators.required, this.validateCurrentDate]),
    currentValue: this.fb.nonNullable.control<number>(0, [Validators.required]),
  });
  

  constructor(
    private fb: FormBuilder, 
    private investmentService: InvestmentService,
    private router : Router) { 
  }


  allowedValues(allowed: any[]) {
    return (control: AbstractControl): ValidationErrors | null => {
      return allowed.includes(control.value) ? null : { notAllowed: true };
    };
  }

  validateCurrentDate(control: any) {
    const today = new Date().toISOString().split('T')[0];
    return control.value === today ? null : { invalidDate: true };
  }

  onSubmit() {
    const formValue = this.investmentForm.getRawValue(); // Ensures all values are non-nullable
  
    const investment: Investment = {
      id: formValue.id,
      name: formValue.name,
      type: formValue.type as 'Stocks' | 'Bonds' | 'Gold' | 'Mutual Fund' | 'FD',
      amount: formValue.amount,
      purchaseDate: formValue.purchaseDate as unknown as Date,
      currentValue: formValue.currentValue,
    };
  
    this.investmentService.addInvestment(investment).subscribe({
      next: (response) => {
        console.log('Investment added successfully', response)
        
        // Provide feedback to the user
        alert('Investment added successfully!'); // Simple feedback using an alert

        // Reset the form
        this.investmentForm.reset({
          id: 0,
          name: '',
          type: '',
          amount: 0,
          purchaseDate: '',
          currentValue: 0,
        });
      },
      error: (err) => console.error('Error adding investment', err),
    });
  }

  backToInvestments(){
    this.router.navigate(['/all-investments']);
  }
}
