import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MediaService } from '../../../core/services/media';
import { MediaResponse } from '../../../core/models/media';

@Component({
  selector: 'app-media-manager',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media-manager.html',
  styleUrl: './media-manager.css',
})
export class MediaManager {
  selectedFile: File | null = null;
  uploading = false;
  error = '';
  uploadedMedia: MediaResponse[] = [];

  constructor(private mediaService: MediaService) {}

  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.error = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.error = 'Invalid file type. Please select an image file (image/*).';
      this.selectedFile = null;
      return;
    }

    if (file.size > this.mediaService.MAX_FILE_SIZE) {
      this.error = 'File exceeds the 2 MB limit.';
      this.selectedFile = null;
      return;
    }

    this.selectedFile = file;
  }

  upload(): void {
    if (!this.selectedFile) return;

    this.uploading = true;
    this.mediaService.uploadImage(this.selectedFile).subscribe({
      next: (res) => {
        this.uploadedMedia.unshift(res);
        this.selectedFile = null;
        this.uploading = false;
      },
      error: (err) => {
        this.error = err.message || 'Media upload rejected.';
        this.uploading = false;
      }
    });
  }
}