import { Routes } from '@angular/router';
import { InvestmentsComponent } from './investments/investments.component';
import { CreateInvestmentComponent } from './create-investment/create-investment.component';
import { SearchInvestmentComponent } from './search-investment/search-investment.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { InvestmentDetailsComponent } from './investment-details/investment-details.component';
import { UpdateInvestmentComponent } from './update-investment/update-investment.component';

export const routes: Routes = [
    { path: '', component: DashboardComponent, pathMatch: 'full' },
    { path: 'all-investments', component : InvestmentsComponent },  
    { path: 'investment-details', component : InvestmentDetailsComponent },  
    { path: 'find-investment', component : SearchInvestmentComponent},
    { path: 'create-investment', component : CreateInvestmentComponent},
    { path: 'update-investment/:id', component : UpdateInvestmentComponent}
];
