import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { Investment } from '../model/investments.model';
import { CommonModule } from '@angular/common';
import { InvestmentService } from '../services/investment.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-investments',
  standalone: true,
  imports: [HttpClientModule, CommonModule],
  templateUrl: './investments.component.html',
  styleUrl: './investments.component.css'
})
export class InvestmentsComponent {

  allMyInvestments: Investment[] = [];

  selectedInv: Investment | null = null;

  constructor(private investmentService : InvestmentService, private router: Router ) {}

  ngOnInit(): void {
    this.investmentService.getInvestments().subscribe(data => {    
      console.log(data);
      this.allMyInvestments = data;
    });
  }

  showDetails(investmentId : Number): void {   
    console.log("Selected Investment ID: ", investmentId);
    this.router.navigate(['/investment-details'], { queryParams: { id: investmentId } });
  }

  goToCreateForm(): void {
    this.router.navigate(['/create-investment']);
  }
}
