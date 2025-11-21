export interface Investment {
    id: number;
    name: string;
    type : 'Stocks'| 'Bonds'| 'Gold'| 'Mutual Fund'| 'FD';
    amount: number;
    purchaseDate: Date; 
    currentValue: number;  
}