import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../../core/services/product';
import { MediaService } from '../../../core/services/media';
import { Product } from '../../../core/models/product';

@Component({
  selector: 'app-seller-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './seller-dashboard.html',
  styleUrl: './seller-dashboard.css',
  template: `
    
  `
})
export class SellerDashboard implements OnInit {
  products: Product[] = [];
  productForm: FormGroup;
  showForm = false;
  editingId: string | null = null;
  attachedImages: string[] = [];
  uploading = false;
  statusMessage = '';

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private mediaService: MediaService
  ) {
    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0.01)]],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(data => this.products = data);
  }

  openForm(): void {
    this.showForm = true;
    this.editingId = null;
    this.attachedImages = [];
    this.productForm.reset({ price: 0 });
  }

  closeForm(): void {
    this.showForm = false;
  }

  uploadImage(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.uploading = true;
    this.mediaService.uploadImage(file).subscribe({
      next: (res) => {
        this.attachedImages.push(res.url);
        this.uploading = false;
      },
      error: (err) => {
        this.statusMessage = err.message || 'Image upload failed';
        this.uploading = false;
      }
    });
  }

  removeImage(index: number): void {
    this.attachedImages.splice(index, 1);
  }

  saveProduct(): void {
    if (this.productForm.invalid) return;

    const payload: Product = {
      ...this.productForm.value,
      imageUrls: this.attachedImages
    };

    if (this.editingId) {
      this.productService.updateProduct(this.editingId, payload).subscribe(() => {
        this.statusMessage = 'Product updated successfully.';
        this.loadProducts();
        this.closeForm();
      });
    } else {
      this.productService.createProduct(payload).subscribe(() => {
        this.statusMessage = 'Product created successfully.';
        this.loadProducts();
        this.closeForm();
      });
    }
  }

  editProduct(product: Product): void {
    this.editingId = product.id!;
    this.attachedImages = [...product.imageUrls];
    this.productForm.patchValue({
      title: product.title,
      price: product.price,
      description: product.description
    });
    this.showForm = true;
  }

  deleteProduct(id: string): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => {
        this.statusMessage = 'Product deleted.';
        this.loadProducts();
      });
    }
  }
}
