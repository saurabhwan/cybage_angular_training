import { Component, OnInit} from '@angular/core';
import { Investment } from '../model/investments.model';
import { ActivatedRoute } from '@angular/router';
import { InvestmentService } from '../services/investment.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-investment-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './investment-details.component.html',
  styleUrl: './investment-details.component.css'
})
export class InvestmentDetailsComponent implements OnInit {
  investment! : Investment;

  constructor(private route : ActivatedRoute, private investmentService : InvestmentService) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const investmentId = +params['id'];
      this.investmentService.getInvestmentById(investmentId).subscribe(data => {
        this.investment = data;
      });
    });
  }

  goBack(): void {
    window.history.back();
  }
}
