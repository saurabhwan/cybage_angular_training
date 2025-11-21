import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchInvestmentComponent } from './search-investment.component';

describe('SearchInvestmentComponent', () => {
  let component: SearchInvestmentComponent;
  let fixture: ComponentFixture<SearchInvestmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchInvestmentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SearchInvestmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
