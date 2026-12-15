import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Investment } from '../model/investments.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InvestmentService {
  private apiUrl = 'http://localhost:3000/investments';

  constructor(private http : HttpClient) { }

  getInvestments() : Observable<Investment[]> {
    return this.http.get<Investment[]>(this.apiUrl);
  } 

  getInvestmentById(id: number) : Observable<Investment> {
    return this.http.get<Investment>(`${this.apiUrl}/${id}`);
  }

  addInvestment(investmentData: Investment) : Observable<Investment> {
    return this.http.post<Investment>(this.apiUrl, investmentData);
  }

  updateInvestment(id: number, investmentData: Investment) : Observable<Investment> {
    return this.http.put<Investment>(`${this.apiUrl}/${id}`, investmentData);
  }

  deleteInvestment(id: number) : Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
