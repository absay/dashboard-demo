import { Component } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { TableDirective } from '@coreui/angular';


@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule,
    TableDirective,
  ],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent {
  constructor(private productService: ProductService){}

  productList: Product[] = []

  ngOnInit(): void{
    this.productService.getProducts().subscribe((productList) => {
      this.productList = productList.products;
    })
  }
}
