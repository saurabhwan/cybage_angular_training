import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { Product } from '../../model/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-all-products',
  standalone: true,
  imports: [HttpClientModule,CommonModule],
  templateUrl: './all-products.component.html',
  styleUrl: './all-products.component.css'
})
export class AllProductsComponent {
  allProducts: Product[] = [];

  constructor(private httpclient : HttpClient) {    
  }

  showAll() {
    console.log('Fetching all products...');
    this.fetchProducts();   
  }

  fetchProducts(){
    let productsList: Product[] = [];
    this.httpclient.get<Product[]>('http://localhost:3000/products').subscribe(
      (response) => {
        console.log('Response from server:', response);
        this.allProducts = response;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );  
  }
}
