import { Component } from '@angular/core';
import { Investment } from '../model/investments.model';
import { InvestmentService } from '../services/investment.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-search-investment',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './search-investment.component.html',
  styleUrl: './search-investment.component.css'
})
export class SearchInvestmentComponent {
  foundInvestment: Investment | null = null;
  investmentId: number | null = null;

  constructor(
    private investmentService : InvestmentService,
    private router : Router) { }

  onSearch() {

    if (this.investmentId === null) {
      this.foundInvestment = null;
      return;
    }
    const id = this.investmentId;
    this.investmentService.getInvestmentById(id).subscribe({
      next: (data) => {
        this.foundInvestment = data;
        console.log('Investment found:', data);
      },
      error: (err) => {
        this.foundInvestment = null;
        console.error('Error fetching investment:', err);
      }
    });
  }

  updateInvestment(){
    this.router.navigate(['/update-investment', this.foundInvestment?.id]);
  }

  deleteInvestment(){
    if(this.foundInvestment != null){
      console.log("Deleting investment with ID:", this.foundInvestment.id);
      this.investmentService.deleteInvestment(this.foundInvestment.id).subscribe({         
        next: () => {
          console.log('Investment deleted successfully');
          this.foundInvestment = null; // Clear the found investment after deletion
        },
        error: (err) => {
          console.error('Error deleting investment:', err);
        }
      });

   
    }
  }
}
