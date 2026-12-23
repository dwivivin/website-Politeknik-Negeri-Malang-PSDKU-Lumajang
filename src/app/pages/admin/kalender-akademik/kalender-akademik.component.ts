import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist/legacy/build/pdf.mjs';

import { kalender_akademik } from '../../../models/kalender_akademik.model';
import { kalender_akademikService } from '../../../services/kalender_akademik.service';
import { StatusComponent } from '../../../components/status';
import { ActionComponent } from '../../../components/action';
import { ModalsKalenderAkademikComponent } from '../../../components/modals/kalender-akademik/kalender-akademik.component';

@Component({
  selector: 'app-kalender-akademik',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalsKalenderAkademikComponent, StatusComponent, ActionComponent],
  templateUrl: './kalender-akademik.component.html',
  styleUrl: './kalender-akademik.component.css',
})
export class KalenderAkademikComponent {
  showModal = false;
  data: kalender_akademik[] = [];
  searchTerm = '';
  showPreviewModal = false;
  selectedFileUrl: string | null = null;
  isPreviewLoading = false;
  previewIndex = 0;
  previewImages: string[] = [];
  zoomLevel = 1;
  minZoom = 1;
  maxZoom = 4;
  @ViewChild('previewScroll') previewScroll?: ElementRef<HTMLDivElement>;
  translateX = 0;
  translateY = 0;
  lastTranslateX = 0;
  lastTranslateY = 0;
  isDragging = false;
  dragStartX = 0;
  dragStartY = 0;
  private initialTouchDistance = 0;
  private lastScale = 1;

  constructor(
    private kalenderAkademikService: kalender_akademikService,
    private cdr: ChangeDetectorRef,
  ) {}

  load() {
    this.kalenderAkademikService.getAllApproval().subscribe((data) => {
      this.data = data;
      this.searchTerm = '';
      this.cdr.detectChanges();
    });
  }

  onSearch() {
    this.kalenderAkademikService.search(this.searchTerm).subscribe((data: kalender_akademik[]) => {
      this.data = data;
      this.cdr.detectChanges();
    });
  }

  ngOnInit(): void {
    GlobalWorkerOptions.workerSrc = '/assets/pdf.worker.min.mjs';
    this.load();
  }

  openFile(url?: string) {
    if (!url) return;
    window.open(url, '_blank');
  }

  openPreviewModal(url?: string): void {
    if (!url) return;
    this.selectedFileUrl = url;
    this.showPreviewModal = true;
    this.isPreviewLoading = true;
    this.previewIndex = 0;
    this.zoomLevel = 1;
    this.resetPan();
    document.body.style.overflow = 'hidden';

    this.renderPdfToImages(url)
      .then((images) => {
        this.previewImages = images;
        this.fitToContainer();
      })
      .catch((err) => {
        console.error('Gagal render PDF', err);
        this.previewImages = [];
      })
      .finally(() => {
        this.isPreviewLoading = false;
      });
  }

  closePreviewModal(): void {
    this.showPreviewModal = false;
    this.selectedFileUrl = null;
    this.previewImages = [];
    this.previewIndex = 0;
    this.zoomLevel = 1;
    this.resetPan();
    this.isPreviewLoading = false;
    document.body.style.overflow = 'auto';
  }

  async renderPdfToImages(pdfUrl: string): Promise<string[]> {
    const loadingTask = getDocument({ url: pdfUrl });
    const pdf = await loadingTask.promise;

    const results: string[] = [];
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const viewport = page.getViewport({ scale: 1.5 });

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d') as CanvasRenderingContext2D;
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({ canvasContext: context, canvas, viewport }).promise;
      results.push(canvas.toDataURL('image/jpeg', 0.9));
    }

    loadingTask.destroy();
    return results;
  }

  zoomIn(): void {
    this.zoomLevel = Math.min(this.zoomLevel + 0.25, this.maxZoom);
    if (this.zoomLevel === 1) this.resetPan();
  }

  zoomOut(): void {
    this.zoomLevel = Math.max(this.zoomLevel - 0.25, this.minZoom);
    if (this.zoomLevel === this.minZoom) this.resetPan();
  }

  resetZoom(): void {
    this.zoomLevel = this.minZoom;
    this.resetPan();
  }

  nextPage(): void {
    if (this.previewIndex < this.previewImages.length - 1) {
      this.previewIndex++;
      this.fitToContainer();
    }
  }

  prevPage(): void {
    if (this.previewIndex > 0) {
      this.previewIndex--;
      this.fitToContainer();
    }
  }

  onWheel(event: WheelEvent) {
    // Zoom hanya saat Ctrl + scroll, selain itu biarkan scroll normal
    if (!event.ctrlKey) {
      const container = this.previewScroll?.nativeElement;
      if (container) {
        event.preventDefault();
        container.scrollTop += event.deltaY;
        container.scrollLeft += event.deltaX;
      }
      return;
    }
    event.preventDefault();
    const delta = event.deltaY > 0 ? -0.2 : 0.2;
    const newZoom = this.zoomLevel + delta;
    this.zoomLevel = Math.min(Math.max(newZoom, this.minZoom), this.maxZoom);
    if (this.zoomLevel === this.minZoom) this.resetPan();
  }

  onMouseDown(event: MouseEvent) {
    if (this.zoomLevel > 1) {
      event.preventDefault();
      this.isDragging = true;
      this.dragStartX = event.clientX;
      this.dragStartY = event.clientY;
    }
  }

  onMouseMove(event: MouseEvent) {
    if (this.isDragging && this.zoomLevel > 1) {
      event.preventDefault();
      const deltaX = event.clientX - this.dragStartX;
      const deltaY = event.clientY - this.dragStartY;
      this.translateX = this.lastTranslateX + deltaX;
      this.translateY = this.lastTranslateY + deltaY;
    }
  }

  onMouseUpOrLeave() {
    if (this.isDragging) {
      this.isDragging = false;
      this.lastTranslateX = this.translateX;
      this.lastTranslateY = this.translateY;
    }
  }

  onTouchStart(event: TouchEvent) {
    if (event.touches.length === 2) {
      this.initialTouchDistance = this.getDistance(event.touches);
    } else if (event.touches.length === 1) {
      this.isDragging = true;
      this.dragStartX = event.touches[0].clientX;
      this.dragStartY = event.touches[0].clientY;
    }
  }

  onTouchMove(event: TouchEvent) {
    if (event.touches.length === 2) {
      event.preventDefault();
      const currentDistance = this.getDistance(event.touches);
      if (this.initialTouchDistance > 0) {
        const scaleChange = currentDistance / this.initialTouchDistance;
        this.zoomLevel = Math.min(Math.max(this.lastScale * scaleChange, this.minZoom), this.maxZoom);
        if (this.zoomLevel === 1) this.resetPan();
      }
    } else if (event.touches.length === 1 && this.isDragging) {
      if (this.zoomLevel > 1) {
        event.preventDefault();
        const clientX = event.touches[0].clientX;
        const clientY = event.touches[0].clientY;
        const deltaX = clientX - this.dragStartX;
        const deltaY = clientY - this.dragStartY;
        this.translateX = this.lastTranslateX + deltaX;
        this.translateY = this.lastTranslateY + deltaY;
      }
    }
  }

  onTouchEnd(event: TouchEvent) {
    if (event.touches.length < 2) {
      this.lastScale = this.zoomLevel;
    }
    if (this.isDragging) {
      this.isDragging = false;
      this.lastTranslateX = this.translateX;
      this.lastTranslateY = this.translateY;
    }
  }

  private getDistance(touches: TouchList): number {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  private resetPan() {
    this.translateX = 0;
    this.translateY = 0;
    this.lastTranslateX = 0;
    this.lastTranslateY = 0;
    this.lastScale = 1;
  }

  private async fitToContainer() {
    const container = this.previewScroll?.nativeElement;
    const src = this.previewImages[this.previewIndex];
    if (!container || !src) return;
    const { width, height } = await this.getImageSize(src);
    const padding = 32; // p-4 = 16px each side
    const containerWidth = container.clientWidth - padding * 2;
    const containerHeight = container.clientHeight - padding * 2;
    if (containerWidth <= 0 || containerHeight <= 0) return;

    const fitScale = Math.min(containerWidth / width, containerHeight / height, 1);

    this.minZoom = fitScale;
    this.zoomLevel = fitScale;
    this.resetPan();
  }

  private getImageSize(src: string): Promise<{ width: number; height: number }> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
      img.onerror = (e) => reject(e);
      img.src = src;
    });
  }

  openAddModal(): void {
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
  }

  onDeleted(id: number) {
    this.data = this.data.filter((r) => r.id_approval_request !== id);
    this.load();
  }

  handleNotify(message: string) {
    alert(message); // atau toast
  }
}
