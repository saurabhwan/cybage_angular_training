import { Component, OnInit } from '@angular/core';
import { Investment } from '../model/investments.model';
import { InvestmentService } from '../services/investment.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-update-investment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './update-investment.component.html',
  styleUrls: ['./update-investment.component.css'] // Fixed typo in 'styleUrls'
})
export class UpdateInvestmentComponent implements OnInit {
  investmentToBeUpdated!: Investment;

  constructor(
    private investmentService: InvestmentService,
    private route: ActivatedRoute,
    private router: Router // Added Router for navigation after update
  ) {}

  ngOnInit(): void {
    const investmentId = this.route.snapshot.paramMap.get('id');
    if (investmentId) {
      this.investmentService.getInvestmentById(+investmentId).subscribe({
        next: (data) => {
          this.investmentToBeUpdated = data;
          console.log('Investment to be updated:', data);
        },
        error: (err) => {
          console.error('Error fetching investment:', err);
        }
      });
    }
  }

  updateInvestment(): void {
    const investmentId = this.route.snapshot.paramMap.get('id'); // Get the ID from the route
    if (investmentId) {
      this.investmentService.updateInvestment(+investmentId, this.investmentToBeUpdated).subscribe({
        next: () => {
          console.log('Investment updated successfully');
          this.router.navigate(['/all-investments']); // Navigate to the investments list after update
        },
        error: (err) => {
          console.error('Error updating investment:', err);
        }
      });
    }
  }
}
