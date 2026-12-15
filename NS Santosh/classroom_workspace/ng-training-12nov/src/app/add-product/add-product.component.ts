import { Component } from '@angular/core';
import { Product } from '../../model/product.model';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [FormsModule, HttpClientModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {
 productElement! : Product;

  constructor(private httpclient : HttpClient) {
    this.productElement = {
      id: 0,
      name: '',
      price: 0,
      inStock: false,
      category: '',
      createdAt: new Date()
    };
  }

  addProduct() {
    const apiUrl = 'http://localhost:3000/products'; 

    this.httpclient.post<Product>(apiUrl, this.productElement)
      .subscribe(
        (response) => {
          console.log('Product added successfully:', response);
        },
        (error) => {
          console.error('Error adding product:', error);
        }
      );
  }

  submitForm() {
    console.log('Form submitted:', this.productElement);
    this.addProduct();
  }
}
