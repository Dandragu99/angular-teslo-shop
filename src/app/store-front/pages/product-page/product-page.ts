import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductsService } from '../../../products/services/products.service';
import { ActivatedRoute } from '@angular/router';
import { ProductCard } from "../../../products/components/product-card/product-card";
import { ProductCarrusel } from "../../../products/components/product-card/product-carrusel/product-carrusel";


@Component({
  selector: 'app-product-page',
  imports: [ ProductCarrusel],
  templateUrl: './product-page.html',
})
export class ProductPage {

  activatedRoute = inject(ActivatedRoute);
  productService = inject(ProductsService);

  productIdSlug: string = this.activatedRoute.snapshot.params['idSlug'];


  // rxResources

    productResource = rxResource({
    params:() => ({idSlug: this.productIdSlug}),
    stream:({ params }) =>{
      return this.productService.getProductByIdSlug(params.idSlug);
    }
  })


 }
