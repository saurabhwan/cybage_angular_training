import { Component, OnInit } from '@angular/core';
import { InvestmentService } from '../services/investment.service';
import { Investment } from '../model/investments.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit{
  total_investments : number = 0;
  highest_inv_value : number = 0
  preferred_inv_type? : 'Stocks'| 'Bonds'| 'Gold'| 'Mutual Fund'| 'FD' | null; 

  constructor(private investmentService : InvestmentService){}

  ngOnInit(): void {
    const allInvestments : Investment[] = [];
    this.investmentService.getInvestments().subscribe((investments: Investment[]) => {
      allInvestments.push(...investments);

      this.total_investments = allInvestments.length;
      this.highest_inv_value = Math.max(...allInvestments.map(inv => inv.currentValue));

      const typeCount: {[key: string]: number} = {};

      allInvestments.forEach(inv => {
        typeCount[inv.type] = (typeCount[inv.type] || 0) + 1;
      });

      let maxCount = 0;
      for (const type in typeCount) {
        if (typeCount[type] > maxCount) {
          maxCount = typeCount[type];
          this.preferred_inv_type = type as 'Stocks'| 'Bonds'| 'Gold'| 'Mutual Fund'| 'FD';
        }
      }
    });
  }
}
