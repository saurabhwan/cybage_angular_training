import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AddProductComponent } from "./add-product/add-product.component";
import { AllProductsComponent } from "./all-products/all-products.component";
import { FindProductComponent } from "./find-product/find-product.component";  

@Component({
  selector: 'app-root',
  standalone: true,  
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [AddProductComponent, AllProductsComponent, FindProductComponent]
})
export class AppComponent {  
  title : string = 'ng-training-12nov';
 

  constructor() {
    this.title = 'ng-training-12nov';
  }
}
