import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Product } from '../../model/product.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-find-product',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './find-product.component.html',
  styleUrl: './find-product.component.css'
})
export class FindProductComponent {
  foundProduct: Product | null = null;
  productId: number | null = null;

  constructor(private http : HttpClient) {

  }

  findProduct() {
    if (this.productId == null) {
      console.error("Product ID is required");
      return;
    }

    console.log(`Finding product with ID: ${this.productId}`);
    this.getById(this.productId);
  }

  getById(productId: number) {
    this.http.get(`http://localhost:3000/products/${productId}`)
      .subscribe(
        response => {
          console.log('Product details:', response);
          this.foundProduct = response as Product;
        },
        error => {
          console.error('Error fetching product:', error);
        }
      );
  }
}
